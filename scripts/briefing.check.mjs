import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, loadProducts } from './lib/products.mjs';
import { readPosts } from './lib/read-posts.mjs';
import { itemsOf, sourceKey, eventsOf, dailyBrief, comparisons, isoWeek } from '../src/lib/briefing.mjs';
import { botContext } from '../src/lib/bot-context.mjs';
import { followups } from '../src/lib/followups.mjs';

const posts = readPosts(path.join(ROOT, 'src/content/posts'));
const catalog = loadProducts();
const items = posts.flatMap(itemsOf);
const byDay = Object.groupBy(items, x => x.day);
const index = new Map(items.map(x => [x.id, x]));
assert.equal(index.size, items.length);
assert.equal(byDay['2026-11-04'].length, 38);
for (const day of Object.values(byDay)) {
  const { picks } = dailyBrief(day);
  assert.deepEqual(dailyBrief([...day].reverse()).picks, picks);
  assert(picks.length <= 5 && picks.every(p => p.score >= 4 && p.urls.length));
  assert.equal(new Set(picks.map(x => x.eventId)).size, picks.length);
  for (const type of new Set(eventsOf(day.filter(x => x.urls.length && x.score >= 4)).map(x => x.type)))
    assert(picks.some(x => x.type === type));
}
const v2 = index.get('x-ai-2026-10-29-1315-5'), v21 = index.get('x-ai-2026-10-30-2115-6');
assert.equal(v21.previousId, v2.id);
assert.notEqual(v2.eventId, v21.eventId);
assert.equal(eventsOf(byDay['2026-11-01']).find(x => x.zh.includes('HackerTube')).related.length, 1);
assert.equal(eventsOf(byDay['2026-11-23']).find(x => x.zh.includes('GLM-5.4')).related.length, 1);
assert.equal(sourceKey('https://twitter.com/user/status/123?s=12'), sourceKey('https://x.com/user/status/123/photo/1'));
assert.equal(sourceKey('https://test.example/path?id=1&utm_medium=x'), 'https://test.example/path?id=1');
assert.notEqual(sourceKey('https://test.example/?id=1'), sourceKey('https://test.example/?id=2'));
assert.deepEqual(dailyBrief([]).picks, []);
assert.equal(isoWeek('2021-01-01').id, '2020-W53');
assert.equal(comparisons(items.filter(x => isoWeek(x.day).id === '2026-W50'), catalog).length, 3);
const time = Date.parse('2026-11-04T20:15:00+08:00');
const context = botContext(posts, catalog, time, 7, 10);
assert(context.truncated && context.items.length === 10 && context.items.every(x => index.get(x.id).time < time));
assert(!context.summaries.some(x => x.id.endsWith('2015')));
assert(botContext([], [], time).stale);
const reports = [v21, v2].map(x => ({ ...x, productIds: ['demo'] }));
assert.equal(followups(reports, { id: v2.id, ts: v2.time })[0].id, v21.id);
assert.equal(followups(reports, { id: 'product:demo', ts: v21.time }).length, 0);
assert.equal(followups(reports, { id: 'product:other', ts: 1 }).length, 0);

// Exercise the real CLI against a disposable directory without touching published posts.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dailyai-check-'));
try {
  for (const file of ['scripts/check-digest.mjs', 'scripts/import.mjs', 'scripts/lib', 'src/lib/briefing.mjs',
    'src/content/products/claude-code.json', 'src/content/products/codex.json', 'src/data/product-aliases.json']) {
    fs.mkdirSync(path.dirname(path.join(tmp, file)), { recursive: true });
    fs.cpSync(path.join(ROOT, file), path.join(tmp, file), { recursive: true });
  }
  fs.mkdirSync(path.join(tmp, 'src/content/posts'));
  const sample = fs.readFileSync(path.join(ROOT, 'docs/group-bot.md'), 'utf8').split('```markdown\n')[1].split('```')[0];
  const cli = (body, write = false, filename = '2026-11-04-2015.md') => {
    fs.writeFileSync(path.join(tmp, filename), body);
    return spawnSync(process.execPath, ['scripts/check-digest.mjs', '--type', 'x-ai', ...(write ? ['--write'] : []), filename],
      { cwd: tmp, encoding: 'utf8' });
  };
  const snapshot = () => ['posts', 'products'].flatMap(folder => {
    const dir = path.join(tmp, 'src/content', folder);
    return fs.readdirSync(dir).map(f => fs.readFileSync(path.join(dir, f), 'utf8'));
  });
  const initial = snapshot();
  const valid = cli(sample);
  assert.equal(valid.status, 0, valid.stderr);
  assert.equal(cli(sample.replace('11/04 11:50', '11/03 23:50')).status, 0);
  assert.equal(cli(sample, true, '2026-02-30-2015.md').status, 1);
  for (const bad of [
    sample.replace('[AI:4]', '[AI:6]'), sample.replace('> [zh]', ''), sample.replace('> [en]', '> [en] token=hidden'),
    sample.replace('claude-code]', 'unknown-product]'), sample.replace('11:50', '25:50'),
    sample.replace('https://x.com/addyosmani/status/2117848568535106001', 'https://openai.com/codex/'),
    sample.replace('2117848568535106001', '2116060639533969759'), sample.replace('## AI 热点', '<script>'),
    sample.replace('> [zh]', '\n> [zh]'), sample.replace('[AI:4]', '[AI:4] [AI:4]'),
    sample.split('## AI 热点')[0], sample.replace('[P:claude-code]', '[P:claude-code|办公|cn]'),
  ]) {
    const failure = cli(bad, true);
    assert.equal(failure.status, 1, failure.stdout);
    assert.match(failure.stderr, /\.md:\d+/);
  }
  assert.deepEqual(snapshot(), initial);
  assert.equal(cli(sample, true).status, 0);
  const after = snapshot();
  assert.match(after[0], /scores: \[4,3\]/);
  assert.match(after[0], /2:claude-code/);
  assert.match(cli(sample, true).stdout, /unchanged/);
  assert.equal(cli(sample.replace('[AI:4]', '[AI:5]'), true).status, 1);
  assert.deepEqual(snapshot(), after);
  const legacy = path.join(tmp, '2026-11-05-1100.md');
  fs.writeFileSync(legacy, '# 科技速递\n## 新产品\n1. **Demo** demo https://demo.example/ [P:demo]\n');
  const old = spawnSync(process.execPath, ['scripts/import.mjs', '--type', 'tech', legacy], { cwd: tmp });
  assert.equal(old.status, 0, String(old.stderr));
  assert(fs.existsSync(path.join(tmp, 'src/content/products/demo.json')));
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
console.log('PASS briefing, history, favorites & isolated imports:', posts.length, 'posts,', items.length, 'items');
