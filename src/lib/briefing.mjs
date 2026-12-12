// Used by Astro, the Markdown exporter and the collection CLI. Never renumber source items.
export const itemLine = /^(\d+\.|[-*])\s/;
export const dayOf = (ms) => new Date(ms + 8 * 3600_000).toISOString().slice(0, 10);
export const byTime = (a, b) => a.time - b.time || a.id.localeCompare(b.id, 'en');
const strip = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/https?:\/\/\S+/g, '').replace(/[*`]/g, '').replace(/\s*[|｜]+\s*$/, '').trim();
const headline = (s) => {
  const title = strip(s.match(/^\*\*(.+?)\*\*/)?.[1] || s);
  if (title.length <= 125) return title;
  const short = title.slice(0, 124).replace(/\s+\S{0,18}$/, '').trimEnd();
  return short.replace(/[,，:：]+$/, '') + '…';
};

export function sourceKey(link) {
  try {
    const u = new URL(link);
    if (!/^https?:$/.test(u.protocol) || u.username || u.password) return '';
    const post = /^(?:(?:www|mobile)\.)?(?:twitter|x)\.com$/.test(u.hostname)
      && u.pathname.match(/^\/(?:[\w]+|i\/web)\/status\/(\d+)(?:\/|$)/);
    if (post) return 'x:' + post[1];
    for (const key of [...u.searchParams.keys()]) {
      if (/^(utm_.*|fbclid|gclid|mc_cid|mc_eid)$/i.test(key)) u.searchParams.delete(key);
    }
    return u.href;
  } catch { return ''; }
}

export const linksOf = (s) => [...new Set((s.match(/https?:\/\/[^\s)）\]<>，。；|｜]+/g) || [])
  .map((s) => s.replace(/[.,;]+$/, '')).filter(sourceKey))];

// Examples reviewed against the original posts. A correction can also force an
// individual entry to stay separate by assigning it its own eventId.
const reviewed = {
  'tech-2026-11-06-1105-6': { eventId: 'loopforge-2026-11-06' },
  'tech-2026-11-06-1105-12': { eventId: 'loopforge-2026-11-06', relation: 'perspective' },
  'tech-2026-11-01-0923-10': { eventId: 'hackertube-2026-11-01' },
  'x-ai-2026-11-01-2115-5': { eventId: 'hackertube-2026-11-01', relation: 'perspective' },
  'x-ai-2026-10-29-1315-5': { eventId: 'x:2115667965328977920' },
  'x-ai-2026-10-30-2115-6': { eventId: 'x:2116060639533969759', relation: 'update', previousId: 'x-ai-2026-10-29-1315-5' },
};

export const kinds = {
  release: ['Release', '发布动态'], update: ['Change', '变更'], test: ['Hands-on', '实测'],
  opinion: ['Opinion', '观点'], report: ['Report', '报道'],
};
function classify(title) {
  if (/实测|亲测|测评|上手|hands.on|reviewed|tested\b/i.test(title)) return 'test';
  if (/认为|观点|谈谈|解读|评论称|预测|opinion|argues|predicts/i.test(title)) return 'opinion';
  if (/即将|计划|有望|据传|传闻|拟推出|将发布|将推出|rumou?r|plans? to|coming soon/i.test(title)) return 'report';
  if (/更新|调整|变更|新增|涨价|降价|下线|更正|修复|\b(updates?|fixes|adds|changes)\b/i.test(title)) return 'update';
  if (/发布|正式上线|开源了|\b(launches|releases|ships)\b/i.test(title)) return 'release';
  return 'report';
}

export function itemsOf({ id, data, body = '' }) {
  const lines = body.split('\n'), items = [];
  const time = +new Date(data.date);
  for (const [i, line] of lines.entries()) {
    if (!itemLine.test(line)) continue;
    const n = items.length + 1;
    const key = id + '-' + n;
    const raw = line.replace(itemLine, '').trim();
    const tr = lines[i + 1]?.match(/^>\s*\[(zh|en)\]\s*(.+)/);
    const original = headline(raw);
    const zh = tr?.[1] === 'zh' ? headline(tr[2]) : original;
    const en = tr?.[1] === 'en' ? headline(tr[2]) : original;
    const urls = linksOf(raw);
    const sourceIds = [...new Set(urls.map(sourceKey))];
    const productIds = (data.products || []).filter(p => p.startsWith(n + ':')).map(p => p.slice(p.indexOf(':') + 1));
    const version = (zh + ' ' + en).match(/\bv?\d+\.\d+(?:\.\d+)*\b/i)?.[0] || '';
    const kind = classify(zh + ' ' + en);
    // Link shared release announcements, not ordinary project pages or secondary X mentions.
    const primary = sourceIds[0];
    const announcement = sourceIds.slice(0, 2).find(s =>
      /^https?:\/\/[^/]+\/(?:blog|index|news|announcements)\/[^/?#]{5,}\/?(?:\?.*)?$/.test(s)
      && !/^(?:test|opinion|update)$/.test(kind));
    const direct = primary?.startsWith('x:') || Boolean(announcement);
    const eventId = announcement ? dayOf(time) + ':' + announcement + ':' + version
      : primary?.startsWith('x:') ? primary
      : primary && new URL(primary).pathname.split('/').filter(Boolean).length >= 2
        ? primary + '|' + original : key;
    items.push({ id: key, type: data.type, time, day: dayOf(time), score: data.scores?.[n - 1] || 0,
      zh, en, version, kind, productIds, urls, sourceIds, eventId, direct, ...reviewed[key] });
  }
  return items;
}

// Keep the tie break identical across node versions and input order.
const rank = (a, b) => b.score - a.score || Number(b.direct) - Number(a.direct) || b.time - a.time || a.id.localeCompare(b.id, 'en');
export function eventsOf(items) {
  const groups = new Map();
  for (const x of [...items].sort(rank)) {
    const group = groups.get(x.eventId);
    if (group) group.related.push(x);
    else groups.set(x.eventId, { ...x, related: [] });
  }
  return [...groups.values()];
}

export function dailyBrief(items) {
  const events = eventsOf(items.filter(x => x.urls.length && x.zh && x.en));
  const pool = events.filter(x => x.score >= 4);
  const chosen = new Set();
  for (const type of ['x-ai', 'tech']) {
    const first = pool.find(x => x.type === type);
    if (first) chosen.add(first);
  }
  for (const x of pool) {
    if (chosen.size >= 5) break;
    chosen.add(x);
  }
  const picks = [...chosen].sort(rank);
  const connections = events.filter(x => !chosen.has(x) && (x.related.length || x.previousId));
  return { picks, connections };
}

export function summaryOf(picks, lang) {
  return picks.slice(0, 3).map(x => x[lang]).join(lang === 'zh' ? '；' : ' · ');
}

export function comparisons(items, products) {
  const tools = new Map(products.filter(p => p.category === '编程/Agent').map(p => [p.id, p.name]));
  const groups = new Map();
  for (const x of eventsOf(items)) {
    const id = [x, ...x.related].flatMap(r => r.productIds).find(id => tools.has(id));
    if (!id || !x.urls.length) continue;
    if (!groups.has(id)) groups.set(id, { id, name: tools.get(id), items: [] });
    groups.get(id).items.push(x);
  }
  return [...groups.values()].sort((a, b) => b.items.length - a.items.length || rank(a.items[0], b.items[0]))
    .slice(0, 3).map(g => ({ ...g, items: g.items.sort(byTime) }));
}

export function isoWeek(day) {
  const d = new Date(day + 'T00:00:00Z');
  const start = d.getTime() - (d.getUTCDay() + 6) % 7 * 864e5;
  const year = new Date(start + 3 * 864e5).getUTCFullYear();
  const week = Math.floor((start + 3 * 864e5 - Date.UTC(year, 0, 1)) / (7 * 864e5)) + 1;
  const fmt = ms => new Date(ms).toISOString().slice(0, 10);
  return { id: year + '-W' + String(week).padStart(2, '0'), start: fmt(start), end: fmt(start + 6 * 864e5) };
}
