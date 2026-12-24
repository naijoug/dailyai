import { itemsOf, byTime, dayOf } from './briefing.mjs';

export function botContext(posts, catalog, at = Date.now(), days = 7, limit = 150, resetData = null) {
  const today = dayOf(at);
  const since = dayOf(at - (days - 1) * 86400000);
  const prior = posts.map(p => ({ ...p, time: +new Date(p.data.date) })).filter(p => p.time < at).sort(byTime).reverse();
  const recent = prior.filter(p => dayOf(p.time) >= since);
  const items = recent.flatMap(itemsOf);
  const recentIds = new Set(items.flatMap(x => x.productIds));
  const products = catalog.filter(p => p.firstSeen <= today)
    .sort((a, b) => Number(recentIds.has(b.id)) - Number(recentIds.has(a.id)) || a.id.localeCompare(b.id, 'en'))
    .map(p => ({ id: p.id, name: p.name, aliases: p.aliases || [] }));
  const last = prior[0];
  const lastBatch = Object.fromEntries(['x-ai', 'tech'].map(type => {
    const p = prior.find(x => x.data.type === type);
    return [type, p ? { id: p.id, coverage: p.data.coverage || null } : null];
  }));
  const out = {
    schemaVersion: 1, before: new Date(at).toISOString(), timezone: 'Asia/Shanghai', since, lastBatch,
    stale: !last || at - last.time > 36 * 3600000, truncated: items.length > limit, total: items.length,
    summaries: recent.filter(p => dayOf(p.time) === today && p.data.daySummary)
      .map(p => ({ id: p.id, zh: p.data.daySummary, en: p.data.daySummaryEn })),
    items: items.slice(0, limit).map(({ id, zh, en, version, productIds, urls, sourceIds, eventId, previousId }) =>
      ({ id, zh, en, version, productIds, urls, sourceIds, eventId, previousId })),
    products,
  };
  if (resetData && Array.isArray(resetData.events)) {
    const priorResets = resetData.events
      .filter(e => { const t = Date.parse(e.at); return Number.isFinite(t) && t < at; })
      .sort((a, b) => Date.parse(b.at) - Date.parse(a.at) || String(b.id).localeCompare(String(a.id)));
    out.resets = {
      latestAt: priorResets[0]?.at || null,
      platforms: (resetData.platforms || []).map(p => p.id),
      recent: priorResets.slice(0, 20).map(e => ({
        id: e.id,
        platform: e.platform,
        at: e.at,
        kind: e.kind,
        ...(e.statedAt ? { statedAt: e.statedAt } : {}),
        ...(e.endsAt ? { endsAt: e.endsAt } : {}),
      })),
    };
  }
  return out;
}
