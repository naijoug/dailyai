// Run after export:md and build in a disposable checkout.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { dailyBrief, itemsOf } from '../src/lib/briefing.mjs';
import { readPosts } from './lib/read-posts.mjs';
const read = file => fs.readFileSync(file, 'utf8');
const rss = read('dist/rss.xml');
const items = readPosts('src/content/posts').flatMap(itemsOf);
const byDay = Object.groupBy(items, x => x.day);
let total = 0;
for (const [day, rows] of Object.entries(byDay)) {
  const html = read('dist/day/' + day + '/index.html');
  const md = read('daily/' + day.slice(0, 4) + '/' + day.slice(5, 7) + '/' + day + '.md');
  for (const x of rows) assert(html.includes('id="' + x.id + '"'), 'Missing anchor ' + x.id);
  const { picks } = dailyBrief(rows);
  for (const x of picks) {
    assert(html.includes('href="#' + x.id + '"'), 'Missing HTML pick ' + x.id);
    assert(md.includes('/day/' + day + '/#' + x.id + ')'), 'Missing Markdown pick ' + x.id);
    assert(rss.includes('/day/' + day + '/#' + x.id), 'Missing RSS pick ' + x.id);
    total++;
  }
}
const context = JSON.parse(read('dist/bot-context.json'));
assert(context.schemaVersion === 1 && context.items.length <= 150 && context.products.length);
assert(read('dist/group-bot.md').includes('同一原帖'));
assert(read('dist/llms.txt').includes('/dailyai/bot-context.json'));
const updates = JSON.parse(read('dist/updates.json'));
assert(updates.every((x, i) => x.productIds.length && (!i || x.time <= updates[i - 1].time)));
assert(read('daily/weeks/2026-W50.md').includes('Claude Code'));
assert(read('dist/week/2026-W50/index.html').includes('Claude Code'));
console.log('PASS', items.length, 'anchors,', total, 'picks across HTML/RSS/Markdown, public Bot feeds and weekly comparison');
