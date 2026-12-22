#!/usr/bin/env node
// 把新的多平台重置 / 优惠事件合并进 src/data/resets.json。
// 用法：node scripts/reset-refresh.mjs <events.json> [--dry]
//       node scripts/reset-refresh.mjs --in <events.json> [--dry]
// 输入可以是事件数组，或带 events / platforms / sites / challenge 的对象。
// 安全：按 id（站点按 url）合并；从不删除已有平台、事件或站点；缺字段不覆盖已有正文；
//       输入读失败、JSON 不合法、没有可合并数据时只打印警告并以 0 退出。
//       参数无法识别时退出码为 1。同一份输入再跑一次不会改文件。
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DATA = join(root, 'src/data/resets.json');
const KINDS = new Set(['global', 'banked', 'announce', 'promo', 'denied', 'fix']);
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;

const args = process.argv.slice(2);
const DRY = args.includes('--dry');
let inPath = '';
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--dry') continue;
  if (a === '--help' || a === '-h') {
    console.log('用法：node scripts/reset-refresh.mjs <events.json> [--dry]');
    process.exit(0);
  }
  if (a === '--in' || a === '--file') {
    inPath = args[++i] || '';
    if (!args[i]) { console.warn('! --in 需要文件路径'); process.exit(1); }
    continue;
  }
  if (a.startsWith('-')) { console.warn(`! 未知参数 ${a}`); process.exit(1); }
  if (!inPath) inPath = a;
  else { console.warn(`! 多余参数 ${a}`); process.exit(1); }
}

const soft = (msg) => { console.warn(`! ${msg}（跳过，不影响已有数据）`); process.exit(0); };
if (!inPath) soft('没有输入文件。用法：node scripts/reset-refresh.mjs <events.json> [--dry]');

let incoming;
try { incoming = JSON.parse(readFileSync(inPath, 'utf8')); }
catch (e) { soft(`读入失败：${e.message}`); }

const incomingEvents = Array.isArray(incoming) ? incoming : incoming?.events;
const incomingPlatforms = Array.isArray(incoming) ? null : incoming?.platforms;
const incomingSites = Array.isArray(incoming) ? null : incoming?.sites;
const incomingChallenge = Array.isArray(incoming) ? null : incoming?.challenge;
if (
  !Array.isArray(incomingEvents) &&
  !Array.isArray(incomingPlatforms) &&
  !Array.isArray(incomingSites) &&
  !incomingChallenge
) {
  soft('输入里没有 events、platforms、sites 或 challenge');
}

let data;
try { data = JSON.parse(readFileSync(DATA, 'utf8')); }
catch (e) { soft(`现有数据读不了：${e.message}`); }
if (!Array.isArray(data.platforms)) data.platforms = [];
if (!Array.isArray(data.events)) data.events = [];
if (!Array.isArray(data.sites)) data.sites = [];

const normUrl = (u) => String(u || '').trim().replace(/\/+$/, '');
const validIso = (s) => typeof s === 'string' && !Number.isNaN(Date.parse(s));
let added = 0, updated = 0, skipped = 0;

function changed(prev, next) {
  return JSON.stringify(prev) !== JSON.stringify(next);
}

function mergeBilingual(prev, raw) {
  if (!raw || typeof raw !== 'object') return prev;
  const en = String(raw.en || '').trim();
  const zh = String(raw.zh || '').trim();
  if (!en && !zh) return prev;
  const out = { ...(prev || {}) };
  if (en) out.en = en;
  if (zh) out.zh = zh;
  if (!out.en) out.en = out.zh;
  if (!out.zh) out.zh = out.en;
  return out;
}

function cleanConfirm(c) {
  const out = {};
  if (c.id) out.id = String(c.id);
  if (validIso(c.at)) out.at = c.at;
  out.url = c.url;
  const q = mergeBilingual(null, c.quote);
  if (q?.en) out.quote = q;
  return out;
}

function cleanSource(prev, raw) {
  if (!raw || typeof raw !== 'object') return prev;
  const out = { ...(prev || {}) };
  if (raw.name) out.name = String(raw.name).trim();
  if (raw.handle) out.handle = String(raw.handle).trim().replace(/^@/, '');
  return (out.name || out.handle) ? out : prev;
}

const platformById = new Map(data.platforms.map((p) => [p.id, p]));

if (Array.isArray(incomingPlatforms)) {
  for (const raw of incomingPlatforms) {
    if (!raw || typeof raw !== 'object') { skipped++; console.warn('! 跳过非对象平台'); continue; }
    const id = String(raw.id || '').trim().toLowerCase();
    if (!SLUG_RE.test(id)) { skipped++; console.warn(`! 跳过非法平台 id: ${raw.id}`); continue; }
    const prev = platformById.get(id);
    if (!prev) {
      const name = typeof raw.name === 'string'
        ? { en: raw.name.trim(), zh: raw.name.trim() }
        : mergeBilingual(null, raw.name) || { en: id, zh: id };
      const fresh = { id, name, vendor: String(raw.vendor || '').trim() };
      if (raw.url) fresh.url = String(raw.url).trim();
      if (raw.product) fresh.product = String(raw.product).trim();
      if (Array.isArray(raw.handles) && raw.handles.length) {
        fresh.handles = raw.handles.map((h) => String(h).trim().replace(/^@/, '')).filter(Boolean);
      }
      if (raw.predictable === true) fresh.predictable = true;
      if (raw.challenge && validIso(raw.challenge.start) && Number.isInteger(raw.challenge.days) && raw.challenge.days > 0) {
        fresh.challenge = { start: raw.challenge.start, days: raw.challenge.days };
      }
      data.platforms.push(fresh);
      platformById.set(id, fresh);
      added++;
      continue;
    }
    const next = { ...prev, name: { ...(prev.name || {}) } };
    if (typeof raw.name === 'string' && raw.name.trim()) {
      next.name = { en: raw.name.trim(), zh: raw.name.trim() };
    } else if (raw.name && typeof raw.name === 'object') {
      next.name = mergeBilingual(next.name, raw.name);
    }
    if (raw.vendor) next.vendor = String(raw.vendor).trim();
    if (raw.url) next.url = String(raw.url).trim();
    if (raw.product) next.product = String(raw.product).trim();
    if (Array.isArray(raw.handles) && raw.handles.length) {
      const mergedHandles = [...new Set([
        ...(prev.handles || []),
        ...raw.handles.map((h) => String(h).trim().replace(/^@/, '')).filter(Boolean),
      ])];
      next.handles = mergedHandles;
    }
    if (typeof raw.predictable === 'boolean') next.predictable = raw.predictable;
    if (raw.challenge && typeof raw.challenge === 'object') {
      const ch = { ...(prev.challenge || {}) };
      if (validIso(raw.challenge.start)) ch.start = raw.challenge.start;
      if (Number.isInteger(raw.challenge.days) && raw.challenge.days > 0) ch.days = raw.challenge.days;
      if (ch.start && ch.days) next.challenge = ch;
    }
    if (changed(prev, next)) {
      Object.assign(prev, next);
      updated++;
    }
  }
}

if (Array.isArray(incomingEvents)) {
  const byId = new Map(data.events.map((e) => [e.id, e]));
  for (const raw of incomingEvents) {
    if (!raw || typeof raw !== 'object') { skipped++; console.warn('! 跳过非对象事件'); continue; }
    const id = String(raw.id || '').trim();
    if (!id) { skipped++; console.warn('! 跳过无 id 的事件'); continue; }
    const platform = raw.platform !== undefined ? String(raw.platform).trim().toLowerCase() : undefined;
    if (platform !== undefined && !SLUG_RE.test(platform)) {
      skipped++; console.warn(`! ${id}: 非法 platform ${raw.platform}`); continue;
    }
    if (raw.kind && !KINDS.has(raw.kind)) { skipped++; console.warn(`! ${id}: 未知 kind ${raw.kind}`); continue; }
    if (raw.at && !validIso(raw.at)) { skipped++; console.warn(`! ${id}: at 无法解析`); continue; }
    if (raw.statedAt && !validIso(raw.statedAt)) { skipped++; console.warn(`! ${id}: statedAt 无法解析`); continue; }
    if (raw.startsAt && !validIso(raw.startsAt)) { skipped++; console.warn(`! ${id}: startsAt 无法解析`); continue; }
    if (raw.endsAt && !validIso(raw.endsAt)) { skipped++; console.warn(`! ${id}: endsAt 无法解析`); continue; }

    const prev = byId.get(id);
    if (!prev) {
      const q = mergeBilingual(null, raw.quote);
      if (!platform || !raw.at || !raw.kind || !raw.url || !q?.en) {
        skipped++; console.warn(`! ${id}: 新事件缺少 platform、at、kind、url 或 quote`); continue;
      }
      if (!platformById.has(platform)) {
        const autoPlat = { id: platform, name: { en: platform, zh: platform }, vendor: '' };
        data.platforms.push(autoPlat);
        platformById.set(platform, autoPlat);
        console.log(`+ 自动登记新平台：${platform}（建议补充 name / vendor / url）`);
      }
      const fresh = { id, platform, at: raw.at, kind: raw.kind, url: raw.url, quote: q };
      const src = cleanSource(null, raw.source);
      if (src) fresh.source = src;
      const title = mergeBilingual(null, raw.title);
      if (title) fresh.title = title;
      const scope = mergeBilingual(null, raw.scope);
      if (scope) fresh.scope = scope;
      if (raw.statedAt) fresh.statedAt = raw.statedAt;
      if (raw.startsAt) fresh.startsAt = raw.startsAt;
      if (raw.endsAt) fresh.endsAt = raw.endsAt;
      if (Number.isInteger(raw.day) && raw.day > 0) fresh.day = raw.day;
      if (raw.confirm?.url) fresh.confirm = cleanConfirm(raw.confirm);
      data.events.push(fresh);
      byId.set(id, fresh);
      added++;
      continue;
    }

    const next = { ...prev, quote: { ...(prev.quote || {}) } };
    if (prev.title) next.title = { ...prev.title };
    if (prev.scope) next.scope = { ...prev.scope };
    if (prev.source) next.source = { ...prev.source };
    if (prev.confirm) next.confirm = { ...prev.confirm, quote: prev.confirm.quote ? { ...prev.confirm.quote } : undefined };

    if (platform) {
      next.platform = platform;
      if (!platformById.has(platform)) {
        const autoPlat = { id: platform, name: { en: platform, zh: platform }, vendor: '' };
        data.platforms.push(autoPlat);
        platformById.set(platform, autoPlat);
      }
    }
    if (raw.at) next.at = raw.at;
    if (raw.kind) next.kind = raw.kind;
    if (raw.url) next.url = raw.url;
    if (raw.statedAt) next.statedAt = raw.statedAt;
    if (raw.startsAt) next.startsAt = raw.startsAt;
    if (raw.endsAt) next.endsAt = raw.endsAt;
    if (Number.isInteger(raw.day) && raw.day > 0) next.day = raw.day;
    next.quote = mergeBilingual(next.quote, raw.quote);
    const title = mergeBilingual(next.title, raw.title);
    if (title) next.title = title;
    const scope = mergeBilingual(next.scope, raw.scope);
    if (scope) next.scope = scope;
    const src = cleanSource(next.source, raw.source);
    if (src) next.source = src;
    if (raw.confirm?.url) {
      next.confirm = cleanConfirm({
        ...(prev.confirm || {}),
        ...raw.confirm,
        quote: { ...(prev.confirm?.quote || {}), ...(raw.confirm.quote || {}) },
      });
    }
    if (changed(prev, next)) {
      Object.assign(byId.get(id), next);
      updated++;
    }
  }
}

if (Array.isArray(incomingSites)) {
  const byUrl = new Map(data.sites.map((s) => [normUrl(s.url), s]));
  for (const raw of incomingSites) {
    if (!raw?.url || !raw?.name) { skipped++; console.warn('! 跳过缺少 name 或 url 的站点'); continue; }
    const prev = byUrl.get(normUrl(raw.url));
    if (!prev) {
      const fresh = {
        name: raw.name,
        url: raw.url,
        desc: { en: raw.desc?.en || raw.desc?.zh || '', zh: raw.desc?.zh || raw.desc?.en || '' },
        tags: Array.isArray(raw.tags) ? raw.tags : [],
      };
      if (!fresh.desc.en) { skipped++; console.warn(`! ${raw.url}: 新站点缺少 desc`); continue; }
      data.sites.push(fresh);
      byUrl.set(normUrl(raw.url), fresh);
      added++;
      continue;
    }
    const next = { ...prev, desc: { ...(prev.desc || {}) }, tags: prev.tags };
    next.name = raw.name || next.name;
    next.url = raw.url || next.url;
    if (raw.desc?.en) next.desc.en = raw.desc.en;
    if (raw.desc?.zh) next.desc.zh = raw.desc.zh;
    if (Array.isArray(raw.tags) && raw.tags.length) next.tags = raw.tags;
    if (changed(prev, next)) {
      const i = data.sites.indexOf(prev);
      data.sites[i] = next;
      byUrl.set(normUrl(next.url), next);
      updated++;
    }
  }
}

// 兼容顶层 challenge 字段：更新 codex 平台的 challenge
if (incomingChallenge && typeof incomingChallenge === 'object') {
  const codex = platformById.get('codex');
  if (codex) {
    const prevCh = codex.challenge || {};
    const nextCh = { ...prevCh };
    if (validIso(incomingChallenge.start)) nextCh.start = incomingChallenge.start;
    if (Number.isInteger(incomingChallenge.days) && incomingChallenge.days > 0) nextCh.days = incomingChallenge.days;
    if (changed(prevCh, nextCh)) {
      codex.challenge = nextCh;
      updated++;
    }
  }
}

data.events.sort((a, b) => Date.parse(a.at) - Date.parse(b.at) || String(a.id).localeCompare(String(b.id)));
const text = JSON.stringify(data, null, 2) + '\n';
let prevText = '';
try { prevText = readFileSync(DATA, 'utf8'); } catch { prevText = ''; }
if (text === prevText) { console.log(`无变化。跳过 ${skipped}。`); process.exit(0); }
console.log(`${DRY ? '--dry：将' : '已'}合并：新增 ${added}，更新 ${updated}，跳过 ${skipped}。`);
if (DRY) process.exit(0);
writeFileSync(DATA, text);
