// 给每篇 post 正文里的顶层列表项（编号新闻 / 干货）加稳定 id 与 AI 评分。
// id = `${postId}-${index}`，index 从 1 开始，按正文中出现顺序全局递增。
// 评分来自 frontmatter `scores: [..]`，与 index 一一对应。
import path from 'node:path';
const el = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const txt = (value) => ({ type: 'text', value });
// 裸链接显示成「域名/短路径」，避免长 URL 撑满一行
function shortLink(href) {
  try {
    const u = new URL(href); const host = u.hostname.replace(/^www\./, '');
    if (/(^|\.)x\.com$|twitter\.com$/.test(host)) { const m = u.pathname.match(/^\/([^/]+)\/status/); return m ? `X @${m[1]}` : `X ${u.pathname}`; }
    if (host === 'github.com') return `GitHub ${u.pathname.split('/').filter(Boolean).slice(0, 2).join('/')}`;
    const path = u.pathname.replace(/\/$/, '');
    return host + (path.length > 24 ? path.slice(0, 22) + '…' : path);
  } catch { return href; }
}
function walkLinks(node) {
  if (node.type === 'element' && node.tagName === 'a') {
    const href = node.properties?.href; const t = node.children?.length === 1 && node.children[0].type === 'text' ? node.children[0].value : null;
    if (href && t && (t === href || t === href.replace(/^https?:\/\//, '') || (/^https?:\/\//.test(t) && t.length > 30))) { node.children[0].value = shortLink(href); node.properties.title = href; }
    if (href && /^https?:/.test(href)) { node.properties.target = '_blank'; node.properties.rel = ['noopener']; }
  }
  for (const c of node.children || []) walkLinks(c);
}
// ---- 双语条目：紧跟在条目后的 `> ` 引用块 = 另一种语言的译文，渲染成默认折叠的 <details class="itr"> ----
const CJK = /[\u3400-\u4dbf\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g;
const plain = (n) => (n.type === 'text' ? n.value : (n.children || []).map(plain).join(''));
const langOf = (text) => {
  const t = text.replace(/https?:\/\/\S+/g, ' ');
  const cjk = (t.match(CJK) || []).length; const lat = (t.match(/[A-Za-z]{2,}/g) || []).length;
  return cjk >= Math.max(4, lat * 0.6) ? 'zh' : 'en';
};
const MARK = /^\s*[\[［]\s*(en|zh)\s*[\]］]\s*/i;
// 小节标题（markdown 里保持中文）→ 英文显示；中文由站点字典 sec.<原文> 切回
const SEC_EN = { 'AI 热点': 'AI Hot Topics', '有趣用法和干货': 'Tips & Hands-on', '新产品': 'New Products', '开源': 'Open Source', '科技新闻': 'Tech News', '中文社区': 'Chinese Community', '科技速递': 'Tech Digest', '要点': 'Key points', '金句': 'Quotes' };
const LABEL = { zh: ['Show 中文 translation', 'Hide 中文 translation'], en: ['Show English translation', 'Hide English translation'] };
// 地球图标（与 icons.ts 的 GLOBE 相同）
const globe = () => el('svg', { className: ['ic', 'ic-gl'], viewBox: '0 0 24 24', width: 17, height: 17, ariaHidden: 'true' }, [
  el('path', { d: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z' }, []), el('path', { d: 'M3 12h18' }, []),
  el('path', { d: 'M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z' }, []),
]);
function takeTranslation(bq) {
  // 返回 { lang, children }；取 [en]/[zh] 标记，缺省按文字推断
  let lang = null;
  const first = bq.children.find((c) => c.type === 'element');
  const fp = first && first.tagName === 'p' ? first : null;
  const t0 = fp?.children?.[0];
  if (t0 && t0.type === 'text') { const m = t0.value.match(MARK); if (m) { lang = m[1].toLowerCase(); t0.value = t0.value.slice(m[0].length); } }
  const children = bq.children.filter((c) => {
    if (c.type === 'text' && !c.value.trim()) return false;
    if (c === fp && fp.children.every((x) => x.type === 'text' && !x.value.trim())) return false;
    return true;
  });
  if (!lang) lang = langOf(plain(bq));
  return { lang, children };
}
function trNode(tr) {
  const lbl = LABEL[tr.lang];
  return el('details', { className: ['itr'], dataTlang: tr.lang }, [
    el('summary', { className: ['ibtn', 'icob'], title: lbl[0], ariaLabel: lbl[0], dataI18nAttrs: JSON.stringify({ title: `tr.show.${tr.lang}`, 'aria-label': `tr.show.${tr.lang}` }) }, [globe()]),
    el('div', { className: ['itr-body'], lang: tr.lang === 'zh' ? 'zh-CN' : 'en' }, tr.children),
  ]);
}
// 原文 / 译文 标记图标（与 src/lib/bilang.ts 相同）；服务端按英文 UI 预排，tooltip 为英文，客户端按 UI 语言重写
const LT = { o: 'Original', t: 'Translation' }; const LN = { en: 'English', zh: 'Chinese' };
const ICO = {
  o: () => el('svg', { className: ['ic', 'ic-or'], viewBox: '0 0 24 24', width: 13, height: 13, ariaHidden: 'true' }, [el('path', { d: 'M5 6.5h5v5c0 3.2-1.6 5.3-4.6 6' }, []), el('path', { d: 'M14 6.5h5v5c0 3.2-1.6 5.3-4.6 6' }, [])]),
  t: () => el('svg', { className: ['ic', 'ic-tr'], viewBox: '0 0 24 24', width: 13, height: 13, ariaHidden: 'true' }, ['M3 5.5h9M7.5 3.5v2', 'M5 5.5c.6 3.2 2.6 5.8 5.5 7', 'M10 5.5c-.6 3.2-2.6 5.8-5.5 7', 'M12.5 21l4-9.5 4 9.5', 'M14 17.5h5'].map((d) => el('path', { d }, []))),
};
const lic = (k, l) => el('span', { className: ['lic'], dataK: k, dataLl: l, role: 'img', title: `${LT[k]} · ${LN[l]}`, ariaLabel: `${LT[k]} · ${LN[l]}` }, [ICO[k]()]);
// 双语单元：主文槽 pri（children）+ 译文 tr。英文 UI 优先：原文为中文且有英文译文时交换。返回 { priChildren, priLang, tr, cur }
function arrange(orig, olang, tr) {
  if (tr && tr.children.length && olang !== 'en' && tr.lang === 'en') {
    return { pri: [lic('t', 'en'), ...tr.children], priLang: 'en', tr: { lang: olang, children: [lic('o', olang), ...orig] }, cur: 'en' };
  }
  return { pri: [lic('o', olang), ...orig], priLang: olang, tr: tr && tr.children.length ? { lang: tr.lang, children: [lic('t', tr.lang), ...tr.children] } : null, cur: olang };
}
// 文章详情页图标（文档）
const DOC = () => el('svg', { className: ['ic', 'ic-doc'], viewBox: '0 0 24 24', width: 16, height: 16, ariaHidden: 'true' }, [
  el('path', { d: 'M6.5 3h7.5l4.5 4.5V20a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z' }, []), el('path', { d: 'M13.5 3v5h5' }, []),
  el('path', { d: 'M8.5 12.5h7M8.5 16h7' }, []),
]);
// 文章：每个顶层 blockquote = 上一段原文的译文 → 默认折叠的 details.itr
function articleTree(tree) {
  walkLinks(tree);
  const out = [];
  for (const c of tree.children) {
    if (c.type === 'element' && c.tagName === 'blockquote') {
      const tr = takeTranslation(c);
      while (out.length && out[out.length - 1].type === 'text' && !out[out.length - 1].value.trim()) out.pop();
      const prev = out[out.length - 1];
      if (tr.children.length && prev && prev.type === 'element' && prev.tagName !== 'div') {
        out.pop();
        const olang = tr.lang === 'zh' ? 'en' : 'zh';
        if (/^h[1-6]$/.test(prev.tagName)) {
          let trCh = tr.children;
          if (trCh.length === 1 && trCh[0].type === 'element') {
            const inner = trCh[0].children || [];
            if (inner[0] && inner[0].type === 'text') inner[0].value = inner[0].value.replace(/^#{1,6}\s+/, '');
            trCh = [el(prev.tagName, {}, inner)];
          }
          const a = arrange([prev], olang, { lang: tr.lang, children: trCh });
          const d = trNode(a.tr); d.properties.className = ['itr', 'atr'];
          out.push(el('div', { className: ['apara', 'apara-h'], dataOl: olang, dataCur: a.cur }, [el('div', { className: ['atext', 'blp'], lang: a.priLang === 'zh' ? 'zh-CN' : 'en' }, a.pri), d]));
          continue;
        }
        if (['ul', 'ol'].includes(prev.tagName) && tr.children.length === 1 && tr.children[0].type === 'element' && tr.children[0].tagName === prev.tagName) {
          const origLis = (prev.children || []).filter((x) => x.type === 'element' && x.tagName === 'li');
          const trLis = (tr.children[0].children || []).filter((x) => x.type === 'element' && x.tagName === 'li');
          if (origLis.length > 0 && origLis.length === trLis.length) {
            const pairedLis = origLis.map((oli, i) => {
              const a = arrange(oli.children || [], olang, { lang: tr.lang, children: trLis[i].children || [] });
              const d = trNode(a.tr); d.properties.className = ['itr', 'atr'];
              return el('li', { className: ['apara', 'ali'], dataOl: olang, dataCur: a.cur }, [
                el('div', { className: ['atext', 'blp'], lang: a.priLang === 'zh' ? 'zh-CN' : 'en' }, a.pri),
                d,
              ]);
            });
            out.push(el(prev.tagName, { ...prev.properties, className: ['abi-list', prev.tagName === 'ol' ? 'abi-ol' : 'abi-ul'] }, pairedLis));
            continue;
          }
        }
        const a = arrange([prev], olang, tr);
        const d = trNode(a.tr); d.properties.className = ['itr', 'atr'];
        out.push(el('div', { className: ['apara'], dataOl: olang, dataCur: a.cur }, [el('div', { className: ['atext', 'blp'], lang: a.priLang === 'zh' ? 'zh-CN' : 'en' }, a.pri), d]));
        continue;
      }
      if (tr.children.length) { const d = trNode(tr); d.properties.className = ['itr', 'atr']; out.push(d); continue; }
    }
    out.push(c);
  }
  tree.children = out;
}
export default function rehypeItems(opts = {}) {
  const base = (opts.base || '').replace(/\/$/, '');
  return (tree, file) => {
    const fp = file.path || file.history?.[0] || '';
    if (/content[\\/]articles[\\/]/.test(fp)) return articleTree(tree);
    if (!/content[\\/](posts|interviews)[\\/]/.test(fp)) return;
    const pid = path.basename(fp, '.md');
    const scores = file.data?.astro?.frontmatter?.scores || [];
    const prods = {};
    for (const t of file.data?.astro?.frontmatter?.products || []) { const [i, id] = String(t).split(':'); (prods[i] ||= []).push(id); }
    const arts = {};
    for (const t of file.data?.astro?.frontmatter?.articles || []) { const [i, id] = String(t).split(':'); (arts[i] ||= []).push(id); }
    walkLinks(tree);
    let n = 0;
    // 1) 紧跟在列表后（中间没有空行）的 blockquote → 挂到上一条的译文
    const kids = tree.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
    const dropped = new Set(); const trOf = new Map(); let prevList = null;
    for (const c of kids) {
      if (c.type === 'element' && ['ol', 'ul'].includes(c.tagName)) { prevList = c; continue; }
      if (c.type === 'element' && c.tagName === 'blockquote' && prevList) {
        const lastLi = [...prevList.children].reverse().find((x) => x.type === 'element' && x.tagName === 'li');
        const adj = lastLi && c.position && prevList.position && c.position.start.line === prevList.position.end.line + 1;
        if (adj) { trOf.set(lastLi, takeTranslation(c)); dropped.add(c); prevList.__mergeNext = true; continue; }
      }
      if (c.type === 'element' && c.tagName === 'h2') {
        const k = plain(c).trim();
        if (SEC_EN[k]) { c.properties = { ...c.properties, dataI18n: `sec.${k}` }; c.children = [txt(SEC_EN[k])]; }
      }
      prevList = null;
    }
    tree.children = tree.children.filter((c) => !dropped.has(c));
    for (const node of tree.children) {
      if (node.type !== 'element' || !['ol', 'ul'].includes(node.tagName)) continue;
      node.properties.className = ['items'];
      for (const li of node.children) {
        if (li.type !== 'element' || li.tagName !== 'li') continue;
        n++;
        const id = `${pid}-${n}`;
        const s = scores[n - 1];
        li.properties = { ...li.properties, id, className: ['item'], dataId: id, ...(s ? { dataScore: String(s) } : {}) };
        // 缩进写在条目内的 blockquote 同样当作译文
        let tr = trOf.get(li);
        if (!tr) { const bq = li.children.find((c) => c.type === 'element' && c.tagName === 'blockquote'); if (bq) { tr = takeTranslation(bq); li.children = li.children.filter((c) => c !== bq); } }
        // 原文语言：有 [zh]/[en] 译文标记时取其反，否则按文字推断
        const plang = tr && tr.children.length ? (tr.lang === 'zh' ? 'en' : 'zh') : langOf(li.children.map(plain).join(''));
        const a = arrange(li.children, plang, tr); tr = a.tr;
        li.properties.dataLang = plang; li.properties.dataOl = plang; li.properties.dataCur = a.cur;
        const body = el('div', { className: ['itext', 'blp'], lang: a.priLang === 'zh' ? 'zh-CN' : 'en' }, a.pri);
        const meta = el('div', { className: ['imeta'] }, [
          s ? el('span', { className: ['ascore', `s${s}`], title: `AI score ${s}/5`, ariaLabel: `AI score ${s}/5`, dataI18nAttrs: JSON.stringify({ title: 'ai.score', 'aria-label': 'ai.score' }), dataI18nA: JSON.stringify({ n: s }) }, [txt(String(s))]) : txt(''),
          ...(prods[n] || []).map((id) => el('a', { className: ['ibtn', 'plink'], href: `${base}/products/${id}/`, dataI18n: 'plink', dataI18nA: JSON.stringify({ id }) }, [txt(`Product · ${id}`)])),
          ...(arts[n] || []).map((id) => el('a', { className: ['ibtn', 'icob', 'alink'], href: `${base}/article/${id}/`, title: 'Read full article', ariaLabel: 'Read full article', dataI18nAttrs: JSON.stringify({ title: 'art.open', 'aria-label': 'art.open' }) }, [DOC()])),
          // 译文开关（地球图标）放进页脚行；展开后的译文块换行显示在页脚下方
          ...(tr && tr.children.length ? [trNode(tr)] : []),
        ]);
        li.children = [body, meta];
      }
    }
    // 被译文引用块隔开的相邻列表合并回一个列表
    const out = [];
    for (const c of tree.children) {
      const prev = out[out.length - 1];
      if (prev?.__mergeNext && c.type === 'text' && !c.value.trim()) continue;
      if (prev?.__mergeNext && c.type === 'element' && c.tagName === prev.tagName) { prev.children.push(...c.children); prev.__mergeNext = c.__mergeNext; continue; }
      out.push(c);
    }
    tree.children = out;
  };
}