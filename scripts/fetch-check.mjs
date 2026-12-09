#!/usr/bin/env node
// 抓取检查：下载 feeds.txt 里的每个源，判断是否真是可用内容（订阅有条目 / 网页可读），记录每个源的连续失败次数。
// 状态与清单都在仓库之外（默认 /workspace/sources），不进 git。
//
// 用法：
//   node scripts/fetch-check.mjs --dir /workspace/tech-digest/run-XXXX   抓取并保存可用的 <name>.xml，更新状态，打印失败；连续失败达 N 次自动降级
//   node scripts/fetch-check.mjs --report                                打印中文周报段落（失败、已降级、建议转正）
//   node scripts/fetch-check.mjs --suggest-promote [--apply]             「观察中」里被 ≥2 期汇总引用的源；--apply 时把它移到「新增源」（有订阅则加入 feeds.txt）
//   node scripts/fetch-check.mjs --cleanup [--keep N]                    删除 tech-digest 下的 run-* 原始抓取目录（保留各期 .md 汇总）
// 其他：--no-degrade 不自动降级；--threshold N（默认 6）；--only a,b 只抓指定源。
// 分档（省额度）：--tier daily|weekly|all。feeds.txt 里没有 tier= 标记的源算 daily，tier=weekly 的是每周档；
//   --tier daily 只抓每日档，--tier weekly 只抓每周档，不加或 --tier all 抓全部（和以前一样）。停读的源在 feeds.txt 里是 `#stop` 注释，不会被抓。
// 环境变量（测试用）：FC_SOURCES_DIR（默认 /workspace/sources）、FC_DIGEST_DIR（默认 /workspace/tech-digest）。
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';

const SRC = process.env.FC_SOURCES_DIR || '/workspace/sources';
const DIGEST = process.env.FC_DIGEST_DIR || '/workspace/tech-digest';
const FEEDS = path.join(SRC, 'feeds.txt');
const STATUS = path.join(SRC, 'fetch-status.json');
const SITES = path.join(SRC, 'sites.md');
const BANNED = ['36kr.com', 'jiqizhixin.com'];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f, d) => { const i = args.indexOf(f); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : d; };
const N = Number(val('--threshold', 6));
const bjDate = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const banned = (u) => BANNED.some((h) => { try { const x = new URL(u).hostname; return x === h || x.endsWith('.' + h); } catch { return false; } });

// ---------- feeds.txt ----------
function loadFeeds() {
  const out = [];
  for (const raw of fs.readFileSync(FEEDS, 'utf8').split('\n')) {
    const l = raw.trim(); if (!l || l.startsWith('#')) continue;
    const [name, url, flags = ''] = l.split(/\s+/);
    if (!name || !/^https?:\/\//.test(url || '')) { console.warn(`! 跳过无法解析的行：${l}`); continue; }
    if (banned(url)) { console.warn(`! ${name} 在禁止名单（36氪/机器之心），已忽略`); continue; }
    const f = flags.split(',').filter(Boolean);
    out.push({ name, url, fixed: f.includes('fixed'), html: f.includes('html'), tier: (f.find((x) => x.startsWith('tier=')) || 'tier=daily').slice(5) });
  }
  return out;
}
const loadStatus = () => { try { return JSON.parse(fs.readFileSync(STATUS, 'utf8')); } catch { return { threshold: N, sources: {} }; } };
const saveStatus = (s) => fs.writeFileSync(STATUS, JSON.stringify(s, null, 2) + '\n');

// ---------- 分类 ----------
const CHALLENGE = /just a moment|cf-browser-verification|challenge-platform|attention required|captcha|安全验证|访问验证|验证码|数据服务|are you a robot|access denied/i;
export function classify({ status, body, html }) {
  if (status >= 500) return { kind: `http_${status}` };
  if (status >= 400) return { kind: CHALLENGE.test(body.slice(0, 8000)) ? 'challenge' : `http_${status}` };
  const t = body.trim();
  if (t.length < 50) return { kind: 'empty' };
  const head = t.slice(0, 8000);
  const isFeed = /<(rss|feed|rdf:rdf)[\s>]/i.test(head);
  if (html) return CHALLENGE.test(head) && t.length < 20000 ? { kind: 'challenge' } : t.length < 1500 ? { kind: 'empty' } : { kind: 'ok', items: 0 };
  if (isFeed) {
    const items = (t.match(/<(item|entry)[\s>]/gi) || []).length;
    return items > 0 ? { kind: 'ok', items } : { kind: 'empty_feed' };
  }
  return { kind: CHALLENGE.test(head) ? 'challenge' : /^<(!doctype html|html)/i.test(t) ? 'html' : 'not_feed' };
}

// 用 curl 下载：Node 自带 fetch 的 TLS 指纹会被部分站点（如 linux.do 的 Cloudflare）误判为机器人，curl 与之前的手动流程一致
function fetchOne(src) {
  return new Promise((resolve) => {
    execFile('curl', ['-sL', '-m', '40', '--retry', '2', '--retry-all-errors', '--retry-delay', '1', '--compressed', '-A', UA, '-w', '\n%{http_code}', src.url], { maxBuffer: 64 * 1024 * 1024, encoding: 'utf8' }, (err, out) => {
      if (err && !out) return resolve({ http: 0, body: '', kind: err.code === 28 || /timed out/i.test(String(err.message)) ? 'timeout' : 'network' });
      const i = out.lastIndexOf('\n'); const http = Number(out.slice(i + 1)) || 0; const body = out.slice(0, i);
      if (http === 0) return resolve({ http: 0, body: '', kind: 'network' });
      resolve({ http, body, ...classify({ status: http, body, html: src.html }) });
    });
  });
}

// ---------- sites.md 操作 ----------
function sections(md) {
  const lines = md.split('\n'); const idx = {};
  lines.forEach((l, i) => { const m = l.match(/^## (固定源|科技站汇总|新增源|观察中|已移除)/); if (m) idx[m[1]] = i; });
  return { lines, idx };
}
const secRange = (lines, idx, key) => { const s = idx[key]; if (s == null) return null; let e = lines.length; for (let i = s + 1; i < lines.length; i++) if (/^## /.test(lines[i])) { e = i; break; } return [s, e]; };
function findEntry(lines, range, src) {
  if (!range) return -1;
  const host = (() => { try { return new URL(src.url).hostname.replace(/^www\./, ''); } catch { return ''; } })();
  const cand = [];
  for (let i = range[0] + 1; i < range[1]; i++) {
    if (!lines[i].startsWith('- ')) continue;
    const f = lines[i].split(' | ');
    if (f.length < 3) continue;
    if (f[2].includes(src.url)) return i;
    if (host && f[2].includes(host)) cand.push(i);
  }
  return cand.length === 1 ? cand[0] : -1; // 只按域名匹配时，必须唯一，避免误移同域的其他来源
}
function moveEntry(md, from, to, src, transform) {
  const { lines, idx } = sections(md);
  const fr = secRange(lines, idx, from); const i = findEntry(lines, fr, src);
  if (i < 0 || !idx[to]) return { md, moved: false };
  const line = transform(lines[i]);
  lines.splice(i, 1);
  const { idx: idx2, lines: l2 } = sections(lines.join('\n'));
  const tr = secRange(l2, idx2, to);
  let at = tr[1]; while (at > tr[0] + 1 && l2[at - 1].trim() === '') at--;
  l2.splice(at, 0, line);
  return { md: l2.join('\n'), moved: true };
}

// ---------- 主流程：抓取 ----------
async function runFetch() {
  const dir = val('--dir', null);
  if (dir) fs.mkdirSync(dir, { recursive: true });
  const only = val('--only', null)?.split(',');
  const tier = val('--tier', 'all');
  if (!['all', 'daily', 'weekly'].includes(tier)) { console.error(`! --tier 只能是 daily、weekly 或 all，收到：${tier}`); process.exit(2); }
  const feeds = loadFeeds().filter((f) => (!only || only.includes(f.name)) && (tier === 'all' || f.tier === tier));
  const st = loadStatus(); st.threshold = N;
  const now = new Date().toISOString();
  const results = []; let next = 0;
  await Promise.all(Array.from({ length: 12 }, async () => {
    while (next < feeds.length) {
      const src = feeds[next++]; const r = await fetchOne(src);
      results.push([src, r]);
      if (dir && r.kind === 'ok') fs.writeFileSync(path.join(dir, `${src.name}.xml`), r.body);
    }
  }));
  results.sort((a, b) => a[0].name.localeCompare(b[0].name));
  const failed = [], degraded = [], flagged = [];
  for (const [src, r] of results) {
    const s = st.sources[src.name] ||= { url: src.url, consecutiveFails: 0, history: [] };
    s.url = src.url; s.fixed = src.fixed; s.lastRun = now; s.lastHttp = r.http; s.lastItems = r.items ?? null;
    s.history = [...(s.history || []), r.kind === 'ok' ? 'ok' : r.kind].slice(-20);
    if (r.kind === 'ok') { s.lastOk = now; s.consecutiveFails = 0; s.lastErrorKind = null; s.flagged = false; continue; }
    s.consecutiveFails += 1; s.lastErrorKind = r.kind; failed.push([src, s]);
    if (s.consecutiveFails >= N) {
      if (src.fixed) { s.flagged = true; flagged.push(src.name); }
      else if (!has('--no-degrade')) degraded.push(src);
    }
  }
  for (const src of degraded) applyDegrade(src, st.sources[src.name]);
  saveStatus(st);
  const ok = results.length - failed.length;
  console.log(`${tier === 'all' ? '' : `[${tier} 档] `}抓取 ${results.length} 个源：成功 ${ok}，失败 ${failed.length}${dir ? `，已保存到 ${dir}` : '（仅检查，未保存）'}`);
  for (const [src, s] of failed) console.log(`  ✗ ${src.name}${src.fixed ? '（固定源）' : ''}  ${s.lastErrorKind}  连续失败 ${s.consecutiveFails}/${N}`);
  if (flagged.length) console.log(`  ⚑ 固定源达到阈值，只标记不移除：${flagged.join('、')}`);
  if (degraded.length) console.log(`  ↓ 已降级到「已移除」：${degraded.map((d) => d.name).join('、')}`);
}

function applyDegrade(src, s) {
  const day = bjDate();
  // feeds.txt：整行改成注释
  const txt = fs.readFileSync(FEEDS, 'utf8').split('\n').map((l) => (l.trim().startsWith(src.name + ' ') ? `#removed ${day} ${s.lastErrorKind}  ${l}` : l)).join('\n');
  fs.writeFileSync(FEEDS, txt);
  // sites.md：移到「已移除」
  if (!fs.existsSync(SITES)) return;
  const reason = `连续抓不到：连续 ${s.consecutiveFails} 次抓取失败（${s.lastErrorKind}），自动降级。如找到可用入口可再恢复`;
  let md = fs.readFileSync(SITES, 'utf8');
  let res = null;
  for (const from of ['新增源', '观察中']) {
    res = moveEntry(md, from, '已移除', src, (l) => { const f = l.slice(2).split(' | '); return `- ${day} | ${f[1] || src.name} | ${f[2] || src.url} | 原${from} | ${reason} |`; });
    if (res.moved) break;
  }
  if (res?.moved) fs.writeFileSync(SITES, res.md);
}

// ---------- 建议转正 ----------
const GENERIC = ['github.com', 'x.com', 'twitter.com', 'news.ycombinator.com', 'youtube.com', 'arxiv.org', 'huggingface.co', 'reddit.com'];
function digestFiles() {
  const fs1 = fs.existsSync(DIGEST) ? fs.readdirSync(DIGEST).filter((f) => /^\d{4}-\d{2}-\d{2}-\d{4}\.md$/.test(f)).map((f) => path.join(DIGEST, f)) : [];
  return fs1.sort();
}
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
export function parseWatch(md) {
  const { lines, idx } = sections(md); const r = secRange(lines, idx, '观察中'); const out = [];
  if (!r) return out;
  for (let i = r[0] + 1; i < r[1]; i++) {
    if (!lines[i].startsWith('- ')) continue;
    const f = lines[i].slice(2).split(' | ');
    if (f.length < 5) continue;
    const m = (f[2] || '').match(/https?:\/\/[^\s）)（(]+/);
    if (!m) continue;
    out.push({ date: f[0].trim(), name: f[1].trim(), url: m[0], host: hostOf(m[0]), line: lines[i] });
  }
  return out;
}
const looksLikeFeed = (u) => /(\.xml|\.rss|\.atom|\/feed\/?|\/rss\/?|\/atom\/?|feed\.atom)(\?|$)/i.test(u);
async function suggest() {
  const md = fs.readFileSync(SITES, 'utf8'); const watch = parseWatch(md);
  const files = digestFiles(); const texts = files.map((f) => [f, fs.readFileSync(f, 'utf8')]);
  const hits = [];
  for (const w of watch) {
    if (!w.host || GENERIC.includes(w.host)) continue;
    const inFiles = texts.filter(([, t]) => (t.match(/https?:\/\/[^\s)\]>|]+/g) || []).some((u) => hostOf(u) === w.host || hostOf(u).endsWith('.' + w.host)));
    if (inFiles.length >= 2) hits.push({ ...w, count: inFiles.length, last: path.basename(inFiles.at(-1)[0]) });
  }
  return hits;
}
async function runSuggest() {
  const hits = await suggest();
  if (!hits.length) { console.log('没有建议转正的「观察中」来源。'); return hits; }
  for (const h of hits) console.log(`  ↑ ${h.name}  （${h.host}，被 ${h.count} 期汇总引用，最近 ${h.last}）${looksLikeFeed(h.url) ? ' 有订阅：' + h.url : ''}`);
  if (has('--apply')) {
    const day = bjDate(); let md = fs.readFileSync(SITES, 'utf8');
    for (const h of hits) {
      const r = moveEntry(md, '观察中', '新增源', { url: h.url }, (l) => { const f = l.slice(2).split(' | '); f[0] = day; f[4] = `第二次出现，从「观察中」升级（被 ${h.count} 期汇总引用）：` + f[4]; return '- ' + f.join(' | '); });
      if (r.moved) { md = r.md; console.log(`    已移到「新增源」：${h.name}`); }
      if (r.moved && looksLikeFeed(h.url)) {
        const probe = await fetchOne({ url: h.url, html: false });
        const id = h.host.replace(/\.[a-z]+$/, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
        if (probe.kind === 'ok' && !fs.readFileSync(FEEDS, 'utf8').includes(h.url)) { fs.appendFileSync(FEEDS, `${id} ${h.url} tier=weekly\n`); console.log(`    订阅可用，已加入 feeds.txt：${id}`); }
      }
    }
    fs.writeFileSync(SITES, md);
  }
  return hits;
}

// ---------- 报告 ----------
async function runReport() {
  const st = loadStatus(); const rows = Object.entries(st.sources);
  const bad = rows.filter(([, s]) => s.consecutiveFails > 0).sort((a, b) => b[1].consecutiveFails - a[1].consecutiveFails);
  console.log(`## 抓取源健康（共 ${rows.length} 个）`);
  if (!bad.length) console.log('- 本周所有源抓取正常。');
  for (const [n, s] of bad) console.log(`- ${n}${s.fixed ? '（固定源）' : ''}：连续失败 ${s.consecutiveFails} 次（${s.lastErrorKind}）${s.consecutiveFails >= N ? (s.fixed ? '，已标记待人工处理' : '，已自动降级') : ''}`);
  const md = fs.existsSync(SITES) ? fs.readFileSync(SITES, 'utf8') : '';
  const { lines, idx } = sections(md); const rr = secRange(lines, idx, '已移除');
  const wk = bjDate(new Date(Date.now() - 7 * 864e5));
  const recent = rr ? lines.slice(rr[0] + 1, rr[1]).filter((l) => l.startsWith('- ') && l.slice(2, 12) >= wk) : [];
  console.log(`## 本周移到「已移除」的源：${recent.length ? '' : '无'}`);
  for (const l of recent) console.log(`- ${l.split(' | ')[1]}`);
  const hits = await suggest();
  console.log(`## 建议转正（仍在「观察中」但已被 ≥2 期引用）：${hits.length ? '' : '无'}`);
  for (const h of hits) console.log(`- ${h.name}（${h.host}，${h.count} 期）`);
}

// ---------- 清理 ----------
function runCleanup() {
  const keep = Number(val('--keep', 0));
  if (!fs.existsSync(DIGEST)) return console.log('没有 tech-digest 目录。');
  const real = fs.realpathSync(DIGEST);
  const dirs = fs.readdirSync(real, { withFileTypes: true }).filter((d) => d.isDirectory() && /^run-[\w-]+$/.test(d.name))
    .map((d) => ({ n: d.name, t: fs.statSync(path.join(real, d.name)).mtimeMs })).sort((a, b) => b.t - a.t);
  const del = dirs.slice(keep);
  const du = (p) => { let s = 0; for (const e of fs.readdirSync(p, { withFileTypes: true })) { const f = path.join(p, e.name); s += e.isDirectory() ? du(f) : fs.statSync(f).size; } return s; };
  let freed = 0;
  for (const d of del) { const p = path.join(real, d.n); if (path.dirname(p) !== real) continue; freed += du(p); fs.rmSync(p, { recursive: true, force: true }); }
  console.log(`已删除 ${del.length} 个 run-* 目录${keep ? `（保留最新 ${keep} 个）` : ''}，释放 ${(freed / 1048576).toFixed(0)} MB；各期 .md 汇总未动。`);
}

const main = async () => {
  if (has('--cleanup')) return runCleanup();
  if (has('--report')) return runReport();
  if (has('--suggest-promote')) return void (await runSuggest());
  return runFetch();
};
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) main();
