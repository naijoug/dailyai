import { allPosts, url } from './posts';
import { dayKey } from './days';
import { allProducts, mentionsIndex } from './products';
import { guessLang } from './bilang';

import { itemsOf, eventsOf, comparisons, isoWeek } from './briefing.mjs';
export { isoWeek };

export type WItem = { id: string; day: string; sec: string; score: number; en?: string; zh?: string; orig: 'en' | 'zh'; host?: string; type: 'x-ai' | 'tech'; t: number; tokens: Set<string> };
const strip = (l: string) => l.replace(/^(\d+\.|[-*])\s+/, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[(?:AI|P|A):[^\]]*\]/g, '').replace(/https?:\/\/\S+/g, '').replace(/[|｜]\s*$/g, '').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
const cut = (s: string, n = 170) => (s.length > n ? s.slice(0, n).trimEnd() + '…' : s);
const STOP = new Set(['this', 'that', 'with', 'from', 'about', 'have', 'been', 'show', 'launch', 'what', 'when', 'will', 'more', 'than', 'into', 'their', 'after', 'over', 'new', 'open', 'source', 'model', 'models', 'agent', 'agents', 'claude', 'openai', 'google', 'github', 'twitter', 'hacker', 'news',
  'january', 'february', 'march', 'april', 'june', 'july', 'august', 'september', 'october', 'november', 'december', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
  'france', 'germany', 'japan', 'india', 'indian', 'china', 'chinese', 'europe', 'american', 'korea', 'canada', 'british', 'beijing', 'business', 'design', 'project', 'projects', 'center', 'centre', 'series', 'beta', 'plus', 'context', 'document', 'documents', 'skills', 'skill', 'banana', 'nano', 'paul', 'andrew', 'simon', 'tibo', 'rohan', 'huang', 'preview', 'team', 'teams', 'enterprise', 'pro', 'max', 'lite', 'large', 'small', 'update', 'release', 'launch', 'version', 'code', 'coding', 'codex', 'gemini', 'chatgpt', 'anthropic', 'deepmind', 'microsoft', 'amazon', 'apple', 'meta', 'nvidia', 'tencent', 'bytedance', 'alibaba', 'youtube', 'linuxdo', 'v2ex', 'techcrunch', 'verge', 'techmeme']);

// 条目解析：与产品页提及索引同样的规则（顶格 `1. ` 条目 + 紧邻的 `> [zh|en]` 译文行）
export async function weekItems() {
  const posts = await allPosts(); const out: WItem[] = [];
  for (const post of posts) {
    let n = 0; let sec = ''; const lines = (post.body || '').split('\n');
    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      if (/^#{1,4}\s/.test(raw)) { sec = raw.replace(/^#+\s*/, '').trim(); continue; }
      if (!/^(\d+\.|[-*])\s/.test(raw)) continue;
      n++;
      const trm = (lines[i + 1] || '').match(/^\s*>\s*\[(en|zh)\]\s*(.*)$/);
      const text = cut(strip(raw)); const tr = trm ? cut(strip(trm[2])) : '';
      const ol = guessLang(text); const pair: { en?: string; zh?: string } = { [ol]: text };
      if (tr && trm![1] !== ol) pair[trm![1] as 'en' | 'zh'] = tr;
      const link = raw.match(/https?:\/\/[^\s)\]|]+/)?.[0];
      let host: string | undefined; try { host = link ? new URL(link).hostname.replace(/^www\./, '') : undefined; } catch {}
      const tokens = new Set<string>();
      for (const m of `${raw} ${trm?.[2] || ''}`.replace(/https?:\/\/\S+/g, ' ').matchAll(/[A-Za-z][A-Za-z0-9.+-]{3,}/g)) {
        const w = m[0].replace(/[.+-]+$/, '');
        if (w.length < 4 || STOP.has(w.toLowerCase())) continue;
        if (/^[A-Z]/.test(w) || /\d/.test(w)) tokens.add(w);
      }
      out.push({ id: `${post.id}-${n}`, day: dayKey(post.data.date), sec, score: post.data.scores[n - 1] ?? 0, ...pair, orig: ol, host, type: post.data.type, t: post.data.date.getTime(), tokens });
    }
  }
  return out;
}

export type WProduct = { id: string; name: string; category: string; score?: number; days: number; total: number; heat: number; pulse: boolean[]; line: { day: string; id: string; en?: string; zh?: string; orig: 'en' | 'zh'; sc: number }[] };
export type WCluster = { label: string; days: number; items: WItem[] };
export type WDayStat = { day: string; short: string; wd: number; total: number; top: number; top5: number; hasDigest: boolean };
export type WLead = { id: string; day: string; score: number; kind: 'release' | 'update' | 'test' | 'opinion' | 'report'; en: string; zh: string; product?: { id: string; name: string } };
export type Week = { comparison: ReturnType<typeof comparisons>; id: string; start: string; end: string; days: string[]; dayStats: WDayStat[]; leads: WLead[]; partial: boolean; runs: number; items: number; top: number; products: WProduct[]; clusters: WCluster[]; must: WItem[]; byDay: { day: string; items: WItem[] }[]; fresh: { id: string; name: string; firstSeen: string }[] };

let memo: Promise<Week[]> | undefined;
export const allWeeks = () => (memo ||= build());

async function build(): Promise<Week[]> {
  const posts = await allPosts(); const products = await allProducts(); const idx = await mentionsIndex(products); const items = await weekItems();
  const allItems = posts.flatMap(itemsOf);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const byWeek = new Map<string, { w: ReturnType<typeof isoWeek>; days: Set<string>; runs: number }>();
  for (const p of posts) { const d = dayKey(p.data.date); const w = isoWeek(d); const e = byWeek.get(w.id) || { w, days: new Set<string>(), runs: 0 }; e.days.add(d); e.runs++; byWeek.set(w.id, e); }
  const pmap = new Map(products.map((p) => [p.id, p]));
  const weeks: Week[] = [];
  for (const [id, e] of byWeek) {
    const days = [...e.days].sort(); const set = new Set(days);
    const startMs = Date.parse(e.w.start + 'T00:00:00Z');
    const weekDates = Array.from({ length: 7 }, (_, i) => new Date(startMs + i * 864e5).toISOString().slice(0, 10));
    const current = allItems.filter(x => set.has(x.day));
    const comparison = comparisons(current, products);
    const events = eventsOf(current);
    const primary = new Set(events.map(x => x.id));
    const its = items.filter((x) => primary.has(x.id));
    const dayStats: WDayStat[] = weekDates.map((d) => {
      const dayItems = current.filter((x) => x.day === d);
      return {
        day: d,
        short: d.slice(5),
        wd: new Date(`${d}T12:00:00+08:00`).getUTCDay(),
        total: dayItems.length,
        top: dayItems.filter((x) => x.score >= 4).length,
        top5: dayItems.filter((x) => x.score >= 5).length,
        hasDigest: set.has(d),
      };
    });
    const leads: WLead[] = events
      .filter((x) => x.score >= 4 && x.zh && x.en)
      .sort((a, b) => b.score - a.score || b.time - a.time || a.id.localeCompare(b.id, 'en'))
      .slice(0, 4)
      .map((x) => {
        const pid = [x, ...x.related].flatMap((r) => r.productIds).find((k) => pmap.has(k));
        const prod = pid ? { id: pid, name: pmap.get(pid)!.name } : undefined;
        return { id: x.id, day: x.day, score: x.score, kind: x.kind as WLead['kind'], en: x.en, zh: x.zh, product: prod };
      });
    // 一周内至少两天有焦点提及的产品
    const wp: WProduct[] = [];
    const scoreOf = new Map(its.map((x) => [x.id, x.score]));
    for (const [pid, ms] of idx) {
      const p = pmap.get(pid); if (!p) continue;
      // 只算「焦点提及」：显式 [P:] 标记，或产品名出现在条目标题段（冒号前、前 80 字）。正文里顺带提到的不算，避免 Claude、Gemini 这类每天都出现的名字霸榜
      const names = (p.matchNames || [p.name, ...p.aliases]).filter((n) => n.length >= 3 || /[^\x00-\x7f]/.test(n));
      const res = names.map((n) => new RegExp(/^[\x00-\x7f]+$/.test(n) ? `(?<![A-Za-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z0-9])` : n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), /^[\x00-\x7f]+$/.test(n) ? '' : 'i'));
      const inW = ms.filter((m) => primary.has(m.id) && (m.explicit || res.some((r) => r.test(m.text.split(/[：:]/)[0].slice(0, 80)))));
      const dset = new Set(inW.map((m) => m.day));
      if (dset.size < 2) continue;
      const perDay = new Map<string, (typeof inW)[number]>();
      for (const m of [...inW].sort((a, b) => (scoreOf.get(b.id) ?? 0) - (scoreOf.get(a.id) ?? 0) || a.date.getTime() - b.date.getTime())) if (!perDay.has(m.day)) perDay.set(m.day, m);
      const line = [...perDay.values()].sort((a, b) => (a.day < b.day ? -1 : 1)).map((m) => { const ol = guessLang(m.text); const pair: { en?: string; zh?: string } = { [ol]: m.text }; if (m.tr && m.trLang && m.trLang !== ol) pair[m.trLang] = m.tr; return { day: m.day, id: m.id, ...pair, orig: ol, sc: scoreOf.get(m.id) ?? 0 }; });
      const pulse = weekDates.map((d) => dset.has(d));
      wp.push({ id: pid, name: p.name, category: p.category, score: p.score, days: dset.size, total: inW.length, heat: line.reduce((a, l) => a + l.sc, 0), pulse, line });
    }
    wp.sort((a, b) => b.days - a.days || b.heat - a.heat || a.name.localeCompare(b.name));
    // (c) 保守聚类：评分 ≥3 的条目之间共享 ≥2 个「本周少见」专有词，且跨至少两天，才算同一话题；标签直接用这些词，不另起主题名
    const pool = its.filter((x) => x.score >= 3);
    const df = new Map<string, number>();
    for (const x of pool) for (const w of x.tokens) df.set(w.toLowerCase(), (df.get(w.toLowerCase()) || 0) + 1);
    const rare = (w: string) => { const c = df.get(w.toLowerCase()) || 0; return c >= 2 && c <= 5; };
    const par = pool.map((_, i) => i); const find = (i: number): number => (par[i] === i ? i : (par[i] = find(par[i])));
    const shared: Map<string, string[]> = new Map();
    for (let i = 0; i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) {
      const sh = [...pool[i].tokens].filter((w) => rare(w) && [...pool[j].tokens].some((v) => v.toLowerCase() === w.toLowerCase()));
      if (sh.length >= 2) { par[find(i)] = find(j); shared.set(`${i}-${j}`, sh); }
    }
    const comps = new Map<number, number[]>();
    pool.forEach((_, i) => { const r = find(i); if (!comps.has(r)) comps.set(r, []); comps.get(r)!.push(i); });
    const clusters: WCluster[] = [];
    for (const members of comps.values()) {
      if (members.length < 2 || members.length > 8) continue;
      const its2 = members.map((i) => pool[i]); const ds = new Set(its2.map((x) => x.day)); if (ds.size < 2) continue;
      const cnt = new Map<string, { n: number; w: string }>();
      for (const x of its2) for (const w of x.tokens) if (rare(w)) { const k = w.toLowerCase(); const c = cnt.get(k) || { n: 0, w }; c.n++; cnt.set(k, c); }
      const label = [...cnt.values()].filter((c) => c.n >= 2).sort((a, b) => b.n - a.n || a.w.localeCompare(b.w)).slice(0, 3).map((c) => c.w).join(' · ');
      if (!label) continue;
      clusters.push({ label, days: ds.size, items: its2.sort((a, b) => a.t - b.t) });
    }
    clusters.sort((a, b) => b.days - a.days || b.items.length - a.items.length);
    const must = its.filter((x) => x.score >= 5).sort((a, b) => b.t - a.t).slice(0, 12);
    const byDay = days.map((d) => ({ day: d, items: its.filter((x) => x.day === d && x.score >= 4).sort((a, b) => b.score - a.score || b.t - a.t).slice(0, 6) })).filter((x) => x.items.length);
    const fresh = products.filter((p) => set.has(p.firstSeen)).sort((a, b) => (b.score || 0) - (a.score || 0)).map((p) => ({ id: p.id, name: p.name, firstSeen: p.firstSeen }));
    weeks.push({ comparison, id, start: e.w.start, end: e.w.end, days, dayStats, leads, partial: e.w.end >= today, runs: e.runs, items: current.length, top: current.filter((x) => x.score >= 4).length, products: wp.slice(0, 12), clusters: clusters.slice(0, 8), must, byDay, fresh });
  }
  return weeks.sort((a, b) => (a.id < b.id ? 1 : -1));
}
export const weekUrl = (id: string) => url(`/week/${id}/`);
