// 标签时间线聚合器：按标签提取文章、访谈、日报条目与关联产品，构建时间倒序的精准信息流
import { TAGS, tagSlug } from '../content.config';
import { allPosts, url } from './posts';
import { allDays, dayKey } from './days';
import { allArticles, artDay, type Article } from './articles';
import { allInterviews, ivDay, ivText } from './interviews';
import { allProducts } from './products';
import { guessLang } from './bilang';
import { itemLine, linksOf, sourceKey } from './briefing.mjs';

export type TagName = (typeof TAGS)[number];
export type TagEntryKind = 'article' | 'interview' | 'x' | 'tech';

export interface TagEntry {
  id: string;
  kind: TagEntryKind;
  day: string;
  wd: number;
  sortKey: number;
  href: string;
  zhTitle: string;
  enTitle: string;
  zhBody: string;
  enBody: string;
  score?: number;
  artNo?: string;
  artMode?: 'summary' | 'full';
  author?: string;
  vpCount?: number;
  solCount?: number;
  ivKind?: 'article' | 'podcast';
  show?: string;
  guests?: string;
  duration?: string;
  host?: string;
  sourceUrl?: string;
  itemNum?: number;
}

export interface TagProdChip {
  id: string;
  name: string;
  href: string;
  score?: number;
}

export interface TagPulseDay {
  date: string;
  on: boolean;
  count: number;
}

export interface TagTimeline {
  tag: TagName;
  slug: string;
  entries: TagEntry[];
  dayCount: number;
  artCount: number;
  xCount: number;
  techCount: number;
  ivCount: number;
  topCount: number;
  pulse30: TagPulseDay[];
  prods: TagProdChip[];
}

// 与 scripts/lib/digest.mjs 保持一致的标签信号规则
const TAG_RULES: Partial<Record<TagName, RegExp>> = {
  Models: /模型|LLM|GPT|Claude|Gemini|Qwen|DeepSeek|Llama|MoE|参数|权重|Opus|Sonnet|Mistral|MiniMax|推理/i,
  Agents: /agent|智能体|harness|子 agent|多 agent/i,
  'Dev Tools': /Codex|Claude Code|Cursor|OpenCode|IDE|编程|编码|代码|coding|CLI|MCP|skill|插件|git/i,
  'Open Source': /开源|GitHub|Apache 2\.0|MIT|Hugging Face|open[- ]?source|开放权重|权重开放/i,
  Products: /发布|上线|推出|App|产品|功能|Product Hunt/i,
  Research: /论文|arXiv|研究|基准|benchmark|评测|实验|技术报告/i,
  Industry: /融资|估值|收购|IPO|收入|营收|亿美元|公司|市场|价格战|裁员/i,
  Security: /安全|漏洞|攻击|泄露|越权|隐私|风险|security|CVE|黑客/i,
  'Chinese Community': /V2EX|LinuxDo|linux\.do|知乎|中文圈|掘金|少数派|IT之家|公众号|宝玉|dotey/i,
};

const SKILLS_STRONG = /SKILL\.md|\bAgent[- ]Skills?\b|\b(?:Claude(?: Code)?|Codex|Cursor|Gemini|Antigravity) skills?\b|\bskills?\.sh\b|\b(?:npx|bunx) skills\b|\b(?:anthropics|openai)\/skills\b|\bagent[- ]skills?\b|技能包|技能集|技能规范|技能库|技能市场|技能生态|开源.{0,6}技能/i;
const SKILLS_GENERAL = /\bSkills?\b|[a-z0-9]+-skills?\b|(?:Agent|智能体|Claude|Codex|Cursor)\s*(?:的)?\s*技能|技能.{0,4}(?:Agent|Claude|Codex)/;

const bySection = (sec: string, tag: TagName): boolean => {
  if (tag === 'Open Source') return /开源|Open Source/i.test(sec);
  if (tag === 'Products') return /新产品|New Products/i.test(sec);
  if (tag === 'Chinese Community') return /中文社区|Chinese Community/i.test(sec);
  return false;
};

const wdOf = (day: string) => new Date(`${day}T12:00:00+08:00`).getUTCDay();

const cleanMd = (s: string) =>
  s
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[*_`~]/g, '')
    .replace(/\s*[|｜]+\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const cut = (s: string, max: number) => (s.length > max ? s.slice(0, max).trimEnd() + '…' : s);

const shortAuthor = (a: string) => a.split(/[（(]/)[0].trim();

const domainOf = (u: string): string => {
  try {
    const parsed = new URL(u);
    const host = parsed.hostname.replace(/^(?:www|mobile)\./, '');
    if (host === 'x.com' || host === 'twitter.com') {
      const m = parsed.pathname.match(/^\/([^/]+)\/status\/\d+/);
      if (m && m[1] !== 'i') return `x.com/@${m[1]}`;
      return 'x.com';
    }
    if (host === 'github.com') {
      const parts = parsed.pathname.split('/').filter(Boolean);
      if (parts.length >= 2) return `github.com/${parts[0]}/${parts[1]}`;
      return 'github.com';
    }
    return host;
  } catch {
    return '';
  }
};

function splitItemText(raw: string): { title: string; body: string } {
  const s = raw.replace(itemLine, '').trim();
  const bold = s.match(/^\*\*(.+?)\*\*/);
  if (bold) {
    const title = cleanMd(bold[1]).replace(/[：:]+$/, '').trim();
    const rest = cleanMd(s.slice(bold[0].length)).replace(/^[：:\s—–-]+/, '').trim();
    return { title: cut(title, 130), body: cut(rest, 220) };
  }
  const plain = cleanMd(s);
  const colonIdx = plain.search(/[：:]\s*/);
  if (colonIdx > 3 && colonIdx < 95) {
    const title = plain.slice(0, colonIdx).trim();
    const rest = plain.slice(colonIdx + 1).trim();
    if (rest.length > 8) return { title: cut(title, 130), body: cut(rest, 220) };
  }
  const sent = plain.match(/^(.{12,110}?[。！？.!?])(?:\s+|$)([\s\S]+)$/);
  if (sent) {
    return { title: cut(sent[1].trim(), 130), body: cut(sent[2].trim(), 220) };
  }
  return { title: cut(plain, 140), body: '' };
}

function bodyThesis(a: Article): { zh: string; en: string } {
  const blocks = (a.body || '')
    .split(/\n\n+/)
    .map((b) => b.trim())
    .filter(Boolean);
  let orig = '';
  let tr = '';
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (/^(#|!\[|>|本文为|---|-\s|\*\s|\d+\.)/.test(b)) continue;
    const text = cleanMd(b);
    if (text.length < 28) continue;
    orig = text;
    const next = blocks[i + 1] || '';
    const tm = next.match(/^>\s*[\[［]\s*(zh|en)\s*[\]］]\s*([\s\S]+)$/i);
    if (tm) tr = cleanMd(tm[2]);
    break;
  }
  return a.data.lang === 'zh'
    ? { zh: orig, en: tr || orig }
    : { en: orig, zh: tr || orig };
}

function thesisOf(a: Article): { zh: string; en: string } {
  const tk = a.data.takeaways;
  const tkEn = a.data.takeaways_en;
  if (tk || tkEn) {
    const rawZh = cleanMd((tk?.viewpoints && tk.viewpoints[0]) || tk?.problem || '');
    const rawEn = cleanMd((tkEn?.viewpoints && tkEn.viewpoints[0]) || tkEn?.problem || rawZh);
    if (rawZh || rawEn) {
      return {
        zh: rawZh ? `「${cut(rawZh, 108)}」` : `“${cut(rawEn, 145)}”`,
        en: rawEn ? `“${cut(rawEn, 145)}”` : `「${cut(rawZh, 108)}」`,
      };
    }
  }
  const bt = bodyThesis(a);
  const zh = bt.zh ? `「${cut(bt.zh, 108)}」` : '';
  const en = bt.en ? `“${cut(bt.en, 145)}”` : '';
  return { zh: zh || en, en: en || zh };
}

interface ParsedDigestItem {
  id: string;
  postId: string;
  postType: 'x-ai' | 'tech';
  postTags: Set<TagName>;
  day: string;
  wd: number;
  sortKey: number;
  itemNum: number;
  sec: string;
  score: number;
  bothRaw: string;
  zhTitle: string;
  enTitle: string;
  zhBody: string;
  enBody: string;
  sourceUrl: string;
  host: string;
  skey: string;
  linkedArts: string[];
  linkedProds: string[];
}

const KIND_PRIO: Record<TagEntryKind, number> = {
  article: 4,
  interview: 3,
  x: 2,
  tech: 1,
};

let memo: Promise<Map<TagName, TagTimeline>> | undefined;

export function allTagTimelines(): Promise<Map<TagName, TagTimeline>> {
  return (memo ||= buildAllTagTimelines());
}

async function buildAllTagTimelines(): Promise<Map<TagName, TagTimeline>> {
  const [posts, days, arts, ivs, prods] = await Promise.all([
    allPosts(),
    allDays(),
    allArticles(),
    allInterviews(),
    allProducts(),
  ]);

  const artTotal = arts.length;
  const artNoMap = new Map<string, string>();
  const artTagMap = new Map<string, Set<TagName>>();
  arts.forEach((a, idx) => {
    artNoMap.set(a.id, String(artTotal - idx).padStart(3, '0'));
    artTagMap.set(a.id, new Set((a.data.tags || []) as TagName[]));
  });

  const prodTagMap = new Map<string, Set<TagName>>();
  for (const p of prods) {
    prodTagMap.set(p.id, new Set((p.tags || []) as TagName[]));
  }

  // 解析所有日报条目一次，供全部 11 个标签复用
  const parsedItems: ParsedDigestItem[] = [];
  for (const post of posts) {
    const postDay = dayKey(post.data.date);
    const postWd = wdOf(postDay);
    const sortKey = post.data.date.getTime();
    const postTags = new Set((post.data.tags || []) as TagName[]);

    const artByIdx = new Map<number, string[]>();
    for (const ref of post.data.articles || []) {
      const c = ref.indexOf(':');
      if (c > 0) {
        const idx = Number(ref.slice(0, c));
        const aid = ref.slice(c + 1);
        if (!artByIdx.has(idx)) artByIdx.set(idx, []);
        artByIdx.get(idx)!.push(aid);
      }
    }
    const prodByIdx = new Map<number, string[]>();
    for (const ref of post.data.products || []) {
      const c = ref.indexOf(':');
      if (c > 0) {
        const idx = Number(ref.slice(0, c));
        const pid = ref.slice(c + 1);
        if (!prodByIdx.has(idx)) prodByIdx.set(idx, []);
        prodByIdx.get(idx)!.push(pid);
      }
    }

    const lines = (post.body || '').split('\n');
    let sec = '';
    let n = 0;
    for (let li = 0; li < lines.length; li++) {
      const line = lines[li];
      if (/^#{1,4}\s/.test(line)) {
        sec = line.replace(/^#+\s*/, '').trim();
        continue;
      }
      if (!itemLine.test(line)) continue;
      n++;

      // 收集紧跟其后的译文 blockquote
      let trLang: 'en' | 'zh' | '' = '';
      const trParts: string[] = [];
      let j = li + 1;
      while (j < lines.length && /^\s*>/.test(lines[j])) {
        const q = lines[j];
        if (trParts.length === 0) {
          const m = q.match(/^\s*>\s*[\[［]\s*(en|zh)\s*[\]］]\s*(.*)$/i);
          if (m) {
            trLang = m[1].toLowerCase() as 'en' | 'zh';
            if (m[2].trim()) trParts.push(m[2].trim());
          } else {
            const plain = q.replace(/^\s*>\s*/, '').trim();
            if (plain) trParts.push(plain);
          }
        } else {
          const plain = q.replace(/^\s*>\s*/, '').trim();
          if (plain) trParts.push(plain);
        }
        j++;
      }

      const rawOrig = line;
      const rawTr = trParts.join(' ');
      const origSplit = splitItemText(rawOrig);
      const trSplit = rawTr ? splitItemText(rawTr) : null;
      const origLang = guessLang(rawOrig);

      let zhTitle = origSplit.title;
      let zhBody = origSplit.body;
      let enTitle = origSplit.title;
      let enBody = origSplit.body;
      if (trSplit && trSplit.title) {
        const inferredTrLang = trLang || (origLang === 'zh' ? 'en' : 'zh');
        if (inferredTrLang === 'en') {
          enTitle = trSplit.title;
          enBody = trSplit.body;
        } else {
          zhTitle = trSplit.title;
          zhBody = trSplit.body;
        }
      }

      const urls = linksOf(rawOrig);
      const primaryUrl = urls[0] || '';
      const skey = primaryUrl ? sourceKey(primaryUrl) : '';

      parsedItems.push({
        id: `${post.id}-${n}`,
        postId: post.id,
        postType: post.data.type,
        postTags,
        day: postDay,
        wd: postWd,
        sortKey,
        itemNum: n,
        sec,
        score: post.data.scores?.[n - 1] || 0,
        bothRaw: `${rawOrig}\n${rawTr}`,
        zhTitle,
        enTitle,
        zhBody,
        enBody,
        sourceUrl: primaryUrl,
        host: primaryUrl ? domainOf(primaryUrl) : '',
        skey,
        linkedArts: artByIdx.get(n) || [],
        linkedProds: prodByIdx.get(n) || [],
      });
    }
  }

  const digestDays = days.filter((d) => d.posts.length > 0);
  const recent30 = (digestDays.length ? digestDays : days).slice(0, 30).reverse();

  const out = new Map<TagName, TagTimeline>();

  for (const tag of TAGS) {
    const tagArts = arts.filter((a) => ((a.data.tags || []) as TagName[]).includes(tag));
    const tagArtIds = new Set(tagArts.map((a) => a.id));
    const tagIvs = ivs.filter((iv) => ((iv.data.tags || []) as TagName[]).includes(tag));
    const tagProds = prods
      .filter((p) => ((p.tags || []) as TagName[]).includes(tag))
      .sort((a, b) => (b.score || 0) - (a.score || 0) || b.updated.localeCompare(a.updated) || a.name.localeCompare(b.name, 'en'))
      .map((p) => ({
        id: p.id,
        name: p.name,
        href: url(`/products/${p.id}/`),
        score: p.score,
      }));

    const entries: TagEntry[] = [];

    // 1. 深度长文
    for (const a of tagArts) {
      const d = a.data;
      const day = artDay(a);
      const zhTitle = d.lang === 'zh' ? d.title : d.title_tr || d.title;
      const enTitle = d.lang === 'en' ? d.title : d.title_tr || d.title;
      const thesis = thesisOf(a);
      const tk = d.takeaways;
      entries.push({
        id: `art:${a.id}`,
        kind: 'article',
        day,
        wd: wdOf(day),
        sortKey: d.published.getTime(),
        href: url(`/article/${a.id}/`),
        zhTitle,
        enTitle,
        zhBody: thesis.zh,
        enBody: thesis.en,
        artNo: artNoMap.get(a.id),
        artMode: d.mode === 'summary' ? 'summary' : 'full',
        author: shortAuthor(d.author),
        vpCount: tk?.viewpoints?.length || 0,
        solCount: tk?.solutions?.length || 0,
        host: domainOf(d.source_url),
        sourceUrl: d.source_url,
      });
    }

    // 2. 访谈与播客
    for (const iv of tagIvs) {
      const d = iv.data;
      const day = ivDay(iv);
      const ti = ivText(iv, 'title');
      const su = ivText(iv, 'summary');
      entries.push({
        id: `iv:${iv.id}`,
        kind: 'interview',
        day,
        wd: wdOf(day),
        sortKey: d.date.getTime(),
        href: url(`/interview/${iv.id}/`),
        zhTitle: ti.zh || ti.en || d.title,
        enTitle: ti.en || ti.zh || d.title,
        zhBody: cut(cleanMd(su.zh || su.en || d.summary), 200),
        enBody: cut(cleanMd(su.en || su.zh || d.summary), 220),
        score: d.score,
        ivKind: d.kind,
        show: d.show,
        guests: d.guests.slice(0, 3).join(' · '),
        duration: d.duration,
        host: domainOf(d.url),
        sourceUrl: d.url,
      });
    }

    // 3. 日报条目（精准匹配 + 去除已有深度长文存根 + 同日同源去重）
    const dedup = new Map<string, ParsedDigestItem>();
    const keptDigest: ParsedDigestItem[] = [];

    if (tag !== 'AI Engineering') {
      const rule = TAG_RULES[tag];
      for (const it of parsedItems) {
        if (it.linkedArts.some((aid) => tagArtIds.has(aid))) continue;

        const hasTaggedArt = it.linkedArts.some((aid) => artTagMap.get(aid)?.has(tag));
        const hasTaggedProd = it.linkedProds.some((pid) => prodTagMap.get(pid)?.has(tag));

        let matched = false;
        if (tag === 'Skills') {
          matched =
            hasTaggedArt ||
            hasTaggedProd ||
            SKILLS_STRONG.test(it.bothRaw) ||
            (it.postTags.has('Skills') && SKILLS_GENERAL.test(it.bothRaw));
        } else {
          matched =
            hasTaggedArt ||
            hasTaggedProd ||
            (it.postTags.has(tag) && (bySection(it.sec, tag) || (rule ? rule.test(it.bothRaw) : false)));
        }
        if (!matched) continue;

        if (it.skey) {
          const dk = `${it.day}|${it.skey}`;
          const prev = dedup.get(dk);
          if (!prev) {
            dedup.set(dk, it);
          } else if (it.score > prev.score || (it.score === prev.score && it.sortKey > prev.sortKey)) {
            dedup.set(dk, it);
          }
        } else {
          keptDigest.push(it);
        }
      }
      for (const it of dedup.values()) keptDigest.push(it);
    }

    for (const it of keptDigest) {
      entries.push({
        id: `it:${it.id}`,
        kind: it.postType === 'x-ai' ? 'x' : 'tech',
        day: it.day,
        wd: it.wd,
        sortKey: it.sortKey,
        href: url(`/day/${it.day}/#${it.id}`),
        zhTitle: it.zhTitle,
        enTitle: it.enTitle,
        zhBody: it.zhBody,
        enBody: it.enBody,
        score: it.score || undefined,
        host: it.host || undefined,
        sourceUrl: it.sourceUrl || undefined,
        itemNum: it.itemNum,
      });
    }

    // 逆序时间排序：按日期倒序；同日按 类型权重（长文 > 访谈 > X > 科技速递）> AI评分 > 时间戳
    entries.sort(
      (a, b) =>
        b.day.localeCompare(a.day) ||
        KIND_PRIO[b.kind] - KIND_PRIO[a.kind] ||
        (b.score || 0) - (a.score || 0) ||
        b.sortKey - a.sortKey ||
        a.id.localeCompare(b.id, 'en'),
    );

    const byDayCount = new Map<string, number>();
    let artCount = 0;
    let xCount = 0;
    let techCount = 0;
    let ivCount = 0;
    let topCount = 0;
    for (const e of entries) {
      byDayCount.set(e.day, (byDayCount.get(e.day) || 0) + 1);
      if (e.kind === 'article') artCount++;
      else if (e.kind === 'x') xCount++;
      else if (e.kind === 'tech') techCount++;
      else if (e.kind === 'interview') ivCount++;
      if ((e.score || 0) >= 4) topCount++;
    }

    const pulse30: TagPulseDay[] = recent30.map((d) => {
      const c = byDayCount.get(d.date) || 0;
      return { date: d.date, on: c > 0, count: c };
    });

    out.set(tag, {
      tag,
      slug: tagSlug(tag),
      entries,
      dayCount: byDayCount.size,
      artCount,
      xCount,
      techCount,
      ivCount,
      topCount,
      pulse30,
      prods: tagProds,
    });
  }

  return out;
}
