import fs from 'node:fs';
import path from 'node:path';

export function parse(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fm = {};
  if (m) for (const line of m[1].split('\n')) {
    const k = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!k) continue;
    let v = k[2].trim();
    try { v = JSON.parse(v); } catch { v = v.replace(/^["']|["']$/g, ''); }
    fm[k[1]] = v;
  }
  return { fm, body: m ? m[2] : raw };
}

export function readPosts(dir) {
  return fs.readdirSync(dir).filter(f => /^(x-ai|tech)-\d{4}-\d\d-\d\d-\d{4}\.md$/.test(f)).map(f => {
    const { fm, body } = parse(path.join(dir, f));
    return { id: f.slice(0, -3), data: fm, body };
  });
}
