#!/usr/bin/env node
// 把一份源 digest（X AI 汇总或科技速递）转换成 src/content/posts/<type>-<YYYY-MM-DD-HHMM>.md
// 用法：node scripts/import.mjs <file> [<file> ...] [--type x-ai|tech]
// 幂等：同一 id 会被覆盖。
// 可选字段（格式见 docs/digest-format.md）：条目行尾 `[AI:4]` → frontmatter scores；`日摘要：…` 行 → daySummary；
// `## 新产品` 小节的条目与带 `[P:slug]` 标记的条目 → 登记/更新 src/content/products/<slug>.json（去重：规范化域名 + 别名表），frontmatter products。
//会去掉关注/List 相关行、内部去重笔记以及工具失败/限流之类的内部说明。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadProducts, loadAliases, saveProduct } from './lib/products.mjs';
import { prepareDigest } from './lib/digest.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src/content/posts');

function usage(msg) {
  if (msg) console.error(msg);
  console.error('用法：node scripts/import.mjs <digest.md> [...] [--type x-ai|tech]');
  process.exit(1);
}

function detectType(file, forced) {
  if (forced) return forced;
  const p = path.resolve(file);
  if (/x-ai/.test(p)) return 'x-ai';
  if (/tech-digest|tech/.test(p)) return 'tech';
  usage(`无法从路径判断类型：${file}，请加 --type`);
}

function importFile(file, forcedType) {
  const base = path.basename(file, '.md');
  const m = base.match(/^(\d{4})-(\d{2})-(\d{2})-(\d{2})(\d{2})$/);
  if (!m) usage(`文件名需为 YYYY-MM-DD-HHMM.md：${file}`);
  const type = detectType(file, forcedType);
  const src = fs.readFileSync(file, 'utf8');
  const { id, content, scores, tags, nScored, daySummary, daySummaryEn, prodRefs, products } =
    prepareDigest(src, type, base, loadProducts(), loadAliases(), msg => msg.startsWith('!') ? console.warn(msg) : console.log(msg));
  products.forEach(saveProduct);
  fs.mkdirSync(OUT, { recursive: true });
  const dest = path.join(OUT, `${id}.md`);
  fs.writeFileSync(dest, content);
  console.log(`✓ ${id}  [${tags.join(', ')}]  items=${scores.length} scored=${nScored}${daySummary ? ' +daySummary' : ''}${daySummaryEn ? ' +daySummaryEn' : ''}${prodRefs.length ? ` products=${prodRefs.length}` : ''}`);
  return dest;
}

const args = process.argv.slice(2);
let forced;
const files = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--type') { forced = args[++i]; if (!['x-ai', 'tech'].includes(forced)) usage('type 只能是 x-ai 或 tech'); }
  else files.push(args[i]);
}
if (!files.length) usage();
for (const f of files) {
  if (/follows\.md$/.test(f)) { console.error(`跳过（不发布）：${f}`); continue; }
  importFile(f, forced);
}
