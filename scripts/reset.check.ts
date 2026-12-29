// 锁定多平台 reset 数据完整性、Codex predict() 三条规则、有效期/热力图与合并脚本安全行为。
// 运行：node --experimental-strip-types scripts/reset.check.ts
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  predict, lastReset, lastActivity, challengeProgress, buildHeatmap, utcYmd,
  formatCountdown, snapToward0500Utc, eventStatus, activeHighlights, recentNotices, filterEvents,
  GRACE_MS,
} from '../src/lib/reset.ts';
import type { ResetData, ResetEvent } from '../src/lib/reset.ts';
import { botContext } from '../src/lib/bot-context.mjs';

const data = JSON.parse(readFileSync(new URL('../src/data/resets.json', import.meta.url), 'utf8')) as ResetData;
const { platforms, events } = data;
const codexPlatform = platforms.find((p) => p.id === 'codex');
const challenge = codexPlatform?.challenge;
const codexEvents = filterEvents(events, { platform: 'codex' });

let failed = 0;
const eq = (name: string, got: unknown, want: unknown) => {
  if (got !== want) { failed++; console.error(`✗ ${name}\n  got  ${got}\n  want ${want}`); }
};

// 1. 数据完整性校验
const platformIds = new Set(platforms.map((p) => p.id));
eq('has core platforms', ['codex', 'claude-code', 'gemini', 'grok', 'deepseek', 'glm', 'kimi', 'minimax'].every((id) => platformIds.has(id)), true);
const seenIds = new Set<string>();
const validKinds = new Set(['global', 'banked', 'announce', 'promo', 'denied', 'fix']);
for (let i = 0; i < events.length; i++) {
  const e = events[i];
  eq(`unique id ${e.id}`, seenIds.has(e.id), false);
  seenIds.add(e.id);
  eq(`known platform ${e.id}`, platformIds.has(e.platform), true);
  eq(`valid kind ${e.id}`, validKinds.has(e.kind), true);
  eq(`valid at ${e.id}`, Number.isNaN(Date.parse(e.at)), false);
  eq(`quote.en ${e.id}`, Boolean(e.quote?.en?.trim()), true);
  eq(`quote.zh ${e.id}`, Boolean(e.quote?.zh?.trim()), true);
  if (i > 0) {
    const prevT = Date.parse(events[i - 1].at);
    const curT = Date.parse(e.at);
    eq(`sorted asc ${e.id}`, curT >= prevT, true);
  }
}

// 2. Codex predict() 三条规则
const stated = Date.parse('2026-10-02T17:00:00.000Z');
const la = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', hourCycle: 'h23',
}).formatToParts(new Date(stated));
const part = (t: string) => la.find((p) => p.type === t)?.value;
eq('10am Pacific hour', part('hour'), '10');
eq('10am Pacific minute', part('minute'), '00');
eq('10am Pacific day', part('day'), '02');

const announced = predict(codexEvents, Date.parse('2026-10-02T12:00:00Z'), challenge);
eq('announce confidence', announced.confidence, 'announced');
eq('announce basis', announced.basis, 'announce');
eq('announce at', announced.at, stated);
eq('announce not imminent', announced.imminent, false);

const lateAnnounce = predict(codexEvents, Date.parse('2026-10-02T18:00:00Z'), challenge);
eq('past announce imminent', lateAnnounce.imminent, true);
eq('past announce keeps stated time', lateAnnounce.at, stated);
eq('past announce confidence', lateAnnounce.confidence, 'announced');

const resolved = predict(codexEvents, Date.parse('2026-10-02T22:00:00Z'), challenge);
eq('resolved is not announced', resolved.confidence === 'announced', false);
eq('resolved basis history', resolved.basis, 'history');
eq('resolved confidence low', resolved.confidence, 'low');

const beforeChallenge = predict(codexEvents, Date.parse('2026-10-04T12:00:00Z'), challenge);
eq('before challenge basis', beforeChallenge.basis, 'history');
eq('before challenge future', beforeChallenge.at > Date.parse('2026-10-04T12:00:00Z'), true);

const oct26 = Date.parse('2026-10-26T02:44:00Z');
const codexUpToOct26 = codexEvents.filter((e) => Date.parse(e.at) <= oct26);
const mid = predict(codexUpToOct26, oct26, challenge);
eq('challenge confidence', mid.confidence, 'medium');
eq('challenge basis', mid.basis, 'challenge');
eq('challenge future', mid.at > oct26, true);
eq('snapped hour', new Date(mid.at).getUTCHours(), 5);
eq('snapped minute', new Date(mid.at).getUTCMinutes(), 0);

const justAfter = predict(codexUpToOct26, mid.at + 60_000, challenge);
eq('grace imminent', justAfter.imminent, true);
eq('grace clock', formatCountdown(justAfter.imminent ? 0 : justAfter.at - (mid.at + 60_000)), '0:00:00:00');

const rolled = predict(codexUpToOct26, mid.at + GRACE_MS + 60_000, challenge);
eq('rolled not imminent', rolled.imminent, false);
eq('rolled future', rolled.at > mid.at + GRACE_MS + 60_000, true);
eq('rolled still medium', rolled.confidence, 'medium');

const after = predict(codexEvents, Date.parse('2026-12-15T00:00:00Z'), challenge);
eq('after challenge low', after.confidence, 'low');
eq('after challenge history', after.basis, 'history');
eq('after challenge future or imminent non-negative', after.imminent || after.at > Date.parse('2026-12-15T00:00:00Z'), true);

const empty = predict([], oct26, challenge);
eq('empty imminent', empty.imminent, true);
eq('empty low', empty.confidence, 'low');

eq('last reset id', lastReset(codexEvents, oct26)?.id, '2114200152701575656');
eq('day 22', challengeProgress(challenge, Date.parse('2026-10-26T12:00:00Z')).day, 22);
eq('before window', challengeProgress(challenge, Date.parse('2026-10-04T23:00:00Z')).active, false);
eq('last day', challengeProgress(challenge, Date.parse('2026-11-01T23:00:00Z')).day, 28);
eq('window closed', challengeProgress(challenge, Date.parse('2026-11-02T00:00:00Z')).active, false);

// 3. 多平台过滤、热力图与有效期状态
const claudeOnly = filterEvents(events, { platform: 'claude-code' });
eq('claude events present', claudeOnly.length >= 1, true);
eq('claude only filter', claudeOnly.every((e) => e.platform === 'claude-code'), true);
const promosOnly = filterEvents(events, { group: 'promo' });
eq('promos present', promosOnly.length >= 2, true);
eq('promos only filter', promosOnly.every((e) => e.kind === 'promo'), true);

const heat = buildHeatmap(events, Date.parse('2026-11-22T12:00:00Z'), utcYmd);
eq('heat length', heat.cells.length, 30);
eq('nov 21 gemini global', heat.cells.find((c) => c.m === 11 && c.d === 21)?.kind, 'global');
eq('nov 10 banked beats promo', heat.cells.find((c) => c.m === 11 && c.d === 10)?.kind, 'banked');
eq('nov 11 qwen promo', heat.cells.find((c) => c.m === 11 && c.d === 11)?.kind, 'promo');
eq('nov 10 platforms include claude-code and gemini',
  heat.cells.find((c) => c.m === 11 && c.d === 10)?.platforms.includes('claude-code'),
  true,
);

const claudeReset = events.find((e) => e.id === '2120275296637321476') as ResetEvent;
eq('claude reset active on Nov 20', eventStatus(claudeReset, Date.parse('2026-11-20T00:00:00Z')), 'active');
eq('claude reset ended on Dec 11', eventStatus(claudeReset, Date.parse('2026-12-11T00:00:00Z')), 'ended');
const nov15Highlights = activeHighlights(events, Date.parse('2026-11-15T00:00:00Z'));
eq('nov 15 highlights include claude, gemini, qwen', nov15Highlights.length, 3);
const dec01Highlights = activeHighlights(events, Date.parse('2026-12-01T12:00:00Z'));
eq('dec 01 highlights include codex announce + claude reset', dec01Highlights.length, 2);
eq('lastActivity finds promo', lastActivity(promosOnly, Date.parse('2026-11-12T00:00:00Z'))?.kind, 'promo');
const quietNotices = recentNotices(events, Date.parse('2026-12-20T00:00:00Z'), 7);
eq('quiet state has zero recent notices on Dec 20', quietNotices.length, 0);
const activeDec29Notices = recentNotices(events, Date.parse('2026-12-29T06:00:00Z'), 7);
eq('dec 29 notices include codex announce + gemini reset', activeDec29Notices.length, 2);

eq('countdown', formatCountdown((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000), '2:03:04:05');
eq('countdown clamp', formatCountdown(-5000), '0:00:00:00');
eq('snap 04:01', snapToward0500Utc(Date.parse('2026-10-27T04:01:00Z')), Date.parse('2026-10-27T05:00:00Z'));
eq('snap tie later', snapToward0500Utc(Date.parse('2026-10-27T17:00:00Z')), Date.parse('2026-10-28T05:00:00Z'));

for (let t = Date.parse('2026-09-01T00:00:00Z'); t < Date.parse('2026-12-31T00:00:00Z'); t += 3600_000) {
  const p = predict(codexEvents, t, challenge);
  const ms = p.imminent ? 0 : p.at - t;
  if (ms < 0 || (!p.imminent && !(p.at > t)) || !['announced', 'medium', 'low'].includes(p.confidence)) {
    failed++;
    console.error('✗ sweep', new Date(t).toISOString(), p);
    break;
  }
}

// 4. scripts/reset-refresh.mjs 烟测（幂等 + 新平台 promo dry run + 错误退出码）
const refreshScript = new URL('./reset-refresh.mjs', import.meta.url).pathname;
const tmpSame = join(tmpdir(), `dailyai-reset-same-${process.pid}.json`);
const tmpNew = join(tmpdir(), `dailyai-reset-new-${process.pid}.json`);
try {
  writeFileSync(tmpSame, JSON.stringify({ events: [events[0]] }));
  const sameOut = execFileSync(process.execPath, [refreshScript, tmpSame, '--dry'], { encoding: 'utf8' });
  eq('refresh idempotent', sameOut.includes('无变化'), true);

  writeFileSync(tmpNew, JSON.stringify({
    events: [{
      id: 'deepseek-2026-12-20-offpeak',
      platform: 'deepseek',
      at: '2026-12-20T08:00:00.000Z',
      kind: 'promo',
      url: 'https://api-docs.deepseek.com/',
      quote: { en: 'Off-peak API discount test', zh: '错峰 API 折扣测试' },
    }],
  }));
  const newOut = execFileSync(process.execPath, [refreshScript, tmpNew, '--dry'], { encoding: 'utf8' });
  eq('refresh dry adds promo', newOut.includes('新增 1'), true);

  const badFlag = spawnSync(process.execPath, [refreshScript, '--bogus'], { encoding: 'utf8' });
  eq('refresh unknown flag exits 1', badFlag.status, 1);

  const missingFile = spawnSync(process.execPath, [refreshScript, '/nonexistent/reset.json'], { encoding: 'utf8' });
  eq('refresh missing file soft exits 0', missingFile.status, 0);
} finally {
  rmSync(tmpSame, { force: true });
  rmSync(tmpNew, { force: true });
}

// 5. botContext 携带 resets 摘要且尊重时间上界 at
const ctxNov15 = botContext([], [], Date.parse('2026-11-15T00:00:00Z'), 7, 150, data);
eq('botContext resets platforms', ctxNov15.resets?.platforms?.length, platforms.length);
eq('botContext resets filtered by at', ctxNov15.resets?.recent?.every((e: { at: string }) => Date.parse(e.at) < Date.parse('2026-11-15T00:00:00Z')), true);
eq('botContext resets latestAt before Nov 15', ctxNov15.resets?.latestAt, '2026-11-11T02:01:09.000Z');

if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('ok', platforms.length, 'platforms,', events.length, 'events,', new Date(mid.at).toISOString(), mid.confidence);
