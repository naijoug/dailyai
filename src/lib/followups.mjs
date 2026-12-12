// No favorites are sent to a server. The same public index is used for everyone.
export function followups(rows, favorite, limit = 3) {
  const source = rows.find(x => x.id === favorite.id);
  const ids = favorite.id.startsWith('product:') ? [favorite.id.slice(8)] : source?.productIds;
  if (!ids?.length) return [];
  const seen = new Set([source?.eventId]);
  const found = [];
  for (const row of rows) {
    if (row.time <= favorite.ts || row.id === favorite.id || seen.has(row.eventId)) continue;
    if (!row.productIds.some(id => ids.includes(id))) continue;
    seen.add(row.eventId);
    found.push(row);
    if (found.length === limit) break;
  }
  return found;
}
