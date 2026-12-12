#!/usr/bin/env node
// The stricter contract is opt-in for newly collected X digests only.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { prepareDigest } from './lib/digest.mjs';
import { ROOT, loadAliases, loadProducts, saveProduct, findProduct } from './lib/products.mjs';
import { itemLine, linksOf, sourceKey } from '../src/lib/briefing.mjs';

const privateText = /私密\s*List|关注列表|新关注|抓取失败|限流重试|补跑|list[_ -]?id|\/lists\/\d+|(?:api[_-]?key|secret|token|password|authorization|cookie)\s*[:=]|<!--|<\/?[a-z][^>]*>|\]\(\s*(?!https?:\/\/)/i;
const stamp = (day, hm) => {
  const iso = day + 'T' + hm + ':00+08:00';
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms) || new Date(ms + 28800000).toISOString().slice(0, 16) !== iso.slice(0, 16)) return NaN;
  return ms;
};
function coverageOk(line, day, run) {
  const parts = line.match(/^# AI 热点（覆盖 (\d\d)\/(\d\d) (\d\d:\d\d)\s*[–—-]\s*(\d\d)\/(\d\d) (\d\d:\d\d) 北京时间）$/);
  if (!parts) return false;
  const [, m, d, from, m2, d2, to] = parts;
  const year = +day.slice(0, 4);
  const endYear = year - Number(m2 + d2 > day.slice(5).replace('-', ''));
  const end = stamp([endYear, m2, d2].join('-'), to);
  const start = stamp([endYear - Number(m + d > m2 + d2), m, d].join('-'), from);
  return start < end && end <= run && run - end < 86400000 && end - start <= 3 * 86400000;
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true, options: { type: { type: 'string' }, write: { type: 'boolean' } },
  });
  if (values.type !== 'x-ai' || positionals.length !== 1)
    throw Error('用法: node scripts/check-digest.mjs --type x-ai [--write] YYYY-MM-DD-HHMM.md');
  const file = positionals[0];
  const name = path.basename(file);
  const match = name.match(/^(\d{4}-\d\d-\d\d)-(\d\d)(\d\d)\.md$/);
  if (!match || !Number.isFinite(stamp(match[1], match[2] + ':' + match[3]))) throw Error('文件名需要有效的北京时间 YYYY-MM-DD-HHMM.md');
  const run = stamp(match[1], match[2] + ':' + match[3]);
  const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const lines = src.split('\n');
  const catalog = loadProducts();
  const known = new Set(catalog.map(p => p.id));
  const errors = [];
  const bad = (i, reason) => errors.push(name + ':' + (i + 1) + ' ' + reason);
  if (!coverageOk(lines[0], match[1], run)) bad(0, '请检查北京时间覆盖起止、出刊时间和格式，超过三天请分批补齐');
  let section = false, count = 0, refs = 0;
  const statuses = new Set();
  for (const [i, line] of lines.entries()) {
    if (!line.trim()) continue;
    if (privateText.test(line) || /https?:\/\/[^/\s]+@/i.test(line)) bad(i, '请移除私密内容、内部记录、非公开链接或 HTML');
    if (!i) continue;
    if (/^## (AI 热点|有趣用法和干货)$/.test(line)) { section = true; continue; }
    if (/^(日摘要：|Summary: )\S/.test(line)) {
      if (section || (line.startsWith('日摘要') ? i !== 1 || line.length > 94 : i !== 2 || !lines[1].startsWith('日摘要：'))
          || /https?:|\*\*|\[/.test(line)) bad(i, '摘要请放在标题之后，中文不超过 90 字，英文紧接中文，不含标记或链接');
      continue;
    }
    if (/^> \[(zh|en)\] \S/.test(line)) {
      if (!itemLine.test(lines[i - 1]) || /\[(AI|A|P):|https?:/i.test(line)) bad(i, '译文需紧邻正文，链接和标记只写在正文');
      continue;
    }
    if (!itemLine.test(line)) { bad(i, '请使用约定栏目、顶格条目和相邻译文'); continue; }
    count++;
    if (!section || !/^(\d+\.|[-*])\s+\*\*[^*]+\*\*/.test(line)) bad(i, '条目请放在栏目下并以加粗标题开头');
    if (!/^> \[(zh|en)\] \S/.test(lines[i + 1] || '')) bad(i, '下一行需要 > [zh] 或 > [en] 译文');
    if (!/ \[AI:[1-5]\]$/.test(line) || (line.match(/\[AI:/gi) || []).length !== 1) bad(i, '正文行末仅写一次 [AI:1] 至 [AI:5]');
    const urls = linksOf(line);
    if (!urls.length || urls.some(u => /^(?:www\.)?(?:x|twitter)\.com$/i.test(new URL(u).hostname) && !sourceKey(u).startsWith('x:')))
      bad(i, '需要 X 原帖永久链接或公开首发原文，不能用账号首页');
    const products = [...line.matchAll(/\[P:([a-z0-9-]+)\]/g)].map(m => m[1]);
    const linked = urls.map(url => findProduct(catalog, { url }, {})).filter(Boolean);
    if (products.length && linked.length && !linked.some(x => products.includes(x.id)))
      bad(i, '官网对应的产品和标记不一致，请核对后再交付');
    const first = urls.map(sourceKey).find(k => k.startsWith('x:'));
    if (first && statuses.has(first)) bad(i, '同一原帖重复，请归并或核对主链接');
    if (first) statuses.add(first);
    for (const m of line.matchAll(/\[P:([a-z0-9-]+)\]/g)) {
      refs++;
      if (!known.has(m[1])) bad(i, '未知产品，请核实 ID 或移除该标记');
    }
    const rest = line.replace(/\[P:[a-z0-9-]+\]|\[AI:[1-5]\]$/g, '');
    if (/[［\[]\s*(?:AI|P|A)\s*[:：]/i.test(rest)) bad(i, '仅支持已有产品的 [P:slug] 和行尾评分');
  }
  if (lines[1]?.startsWith('日摘要：') && !lines[2]?.startsWith('Summary: ')) bad(1, '请补充配套英文摘要或同时省略两行摘要');
  if (!count) bad(0, '无可发布条目，跳过空稿');
  if (errors.length) throw Error(errors.join('\n'));
  const result = prepareDigest(src, 'x-ai', name.slice(0, -3), catalog, loadAliases());
  if (!result.coverage || result.scores.length !== count || result.nScored !== count || result.prodRefs.length !== refs
      || result.products.some(p => !known.has(p.id))) throw Error(name + ':1 清理前后数量或产品关联不一致，请检查重复标记及被过滤内容');
  const dest = path.join(ROOT, 'src/content/posts', result.id + '.md');
  if (fs.existsSync(dest)) {
    const old = fs.readFileSync(dest, 'utf8');
    if (old === result.content) { console.log('unchanged ' + result.id); return; }
    const prev = old.split('\n');
    const diff = result.content.split('\n').findIndex((l, i) => l !== prev[i]);
    throw Error(name + ':1 已有同名批次，生成稿第 ' + (diff < 0 ? result.content.split('\n').length + 1 : diff + 1) + ' 行起不同。请另发更正，禁止覆盖');
  }
  if (values.write) {
    fs.writeFileSync(dest, result.content, { flag: 'wx' });
    // Daily X reports can refresh dates and missing scores, never add new aliases.
    for (const p of result.products) {
      const original = catalog.find(o => o.id === p.id);
      saveProduct({ ...original, firstSeen: p.firstSeen, updated: p.updated, score: p.score });
    }
  }
  console.log((values.write ? 'imported ' : 'valid ') + result.id + ' items=' + count + ' products=' + refs);
}
try { main(); } catch (err) { console.error(err.message); process.exitCode = 1; }
