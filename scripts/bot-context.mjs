#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { readPosts } from './lib/read-posts.mjs';
import { ROOT, loadProducts } from './lib/products.mjs';
import { botContext } from '../src/lib/bot-context.mjs';

const { values } = parseArgs({ options: {
  at: { type: 'string' }, days: { type: 'string', default: '7' }, limit: { type: 'string', default: '150' },
} });
const at = values.at === undefined ? Date.now() : Date.parse(values.at);
const days = Number(values.days), limit = Number(values.limit);
if (!Number.isFinite(at) || (values.at && !/(Z|[+-]\d\d:\d\d)$/.test(values.at))
    || !Number.isInteger(days) || days < 1 || days > 31 || !Number.isInteger(limit) || limit < 1 || limit > 1000) {
  console.error('Use --at <ISO datetime with timezone> --days 1..31 --limit 1..1000');
  process.exit(1);
}
let resetData = null;
try { resetData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/resets.json'), 'utf8')); } catch {}
console.log(JSON.stringify(botContext(readPosts(path.join(ROOT, 'src/content/posts')), loadProducts(), at, days, limit, resetData)));
