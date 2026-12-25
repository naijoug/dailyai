// 站点 UI 多语言（en 默认 / zh）。服务端渲染英文并带 data-i18n 标记，浏览器端按 localStorage `dailyai:lang` 切换。
// 条目正文随 UI 语言显示原文或译文（见 bilang.ts），另一语言在地球图标折叠块里。
export type Lang = 'en' | 'zh';
export const LANG_KEY = 'dailyai:lang';
type Dict = Record<string, string>;
const en: Dict = {
  'site.title': 'Daily AI · Daily AI digest',
  'nav.label': 'Main navigation', 'nav.home': 'Home', 'nav.products': 'Products', 'nav.reset': 'Reset', 'nav.tags': 'Tags', 'nav.search': 'Search', 'nav.favorites': 'Favorites',
  'theme.toggle': 'Toggle theme', 'theme.label': 'Theme', 'theme.light': 'Light', 'theme.dark': 'Dark',
  'set.open': 'Settings', 'set.title': 'Settings', 'set.close': 'Close',
  'gh.account': 'Account', 'gh.signin': 'Sign in with GitHub', 'gh.signout': 'Sign out',
  'gh.sync': 'Read state and favorites sync to a private Gist. Signing out keeps a copy in this browser.',
  'lang.label': 'Language', 'lang.en': 'English', 'lang.zh': '中文',
  'foot.text': 'Content from the daily digests', 'foot.rss': 'Subscribe via RSS',
  // weekly
  'nav.week': 'Weekly', 'week.index': 'Weekly hot topics', 'week.title': 'Week {w}', 'week.crumb': 'Weekly', 'week.all': 'All weeks',
  'week.intro': 'Products and topics that keep coming back across the days of a week, laid out as a timeline. Grouped automatically from the daily digests.',
  'week.range': '{s} – {e}', 'week.stats': '{d} days · {r} runs · {n} items · {t} rated 4+', 'week.live': 'week in progress',
  'week.products': 'Products mentioned on several days', 'week.products.note': 'Products named on at least two different days this week (one line per day). Name-only matches need three days.',
  'week.topics': 'Recurring keywords', 'week.topics.note': 'Items from different days that share the same rare names or terms. The label is just the shared keywords, not an editorial topic.',
  'week.pdays': '{n} days · {m} mentions', 'week.must': 'Must-read this week (AI score 5)', 'week.timeline': 'Top items by day (AI score 4+)', 'week.fresh': 'Added to the product catalog this week',
  // home / gallery
  'home.intro': 'One page per day: AI Hot and Tech digests from X. {n} days.', 'home.daily': '▦ Daily', 'home.search': '⌕ Search',
  'gallery.newTitle': 'Products added to this catalog on this day', 'gallery.new': 'Added to catalog', 'gallery.topTitle': 'Items with AI score ≥ 4', 'gallery.top': '★ {n} top-rated',
  'prog': '{r}/{t} read',
  // day
  'day.crumb': 'Daily', 'day.articles': 'Articles', 'day.title': '{date} · {wd}', 'day.meta': '· {n} runs · {t} items', 'day.meta.one': '· 1 run · {t} items',
  'day.hide': 'Hide read', 'day.pager': 'Pagination', 'day.cov': 'Covers', 'day.allread': '✓ All read · uncheck “Hide read” to show them again',
  'tz.label': 'Time zone', 'tz.btn': 'Time zone: {z}. Click to change', 'tz.auto': 'Auto (browser)', 'tz.auto.cur': 'Auto (browser) · {z}', 'tz.common': 'Common time zones', 'tz.offsets': 'UTC offsets', 'tz.note': 'Digest times are recorded in UTC+8 and converted for display. Days stay grouped by the UTC+8 date.', 'tz.close': 'Close',
  'tz.Asia/Shanghai': 'China · Asia/Shanghai', 'tz.Asia/Tokyo': 'Japan · Asia/Tokyo', 'tz.Asia/Kolkata': 'India · Asia/Kolkata', 'tz.Europe/London': 'UK · Europe/London', 'tz.Europe/Berlin': 'Germany · Europe/Berlin', 'tz.America/New_York': 'US Eastern · America/New_York', 'tz.America/Los_Angeles': 'US Pacific · America/Los_Angeles', 'tz.Australia/Sydney': 'Australia · Australia/Sydney',
  'sec.AI 热点': 'AI Hot Topics', 'sec.有趣用法和干货': 'Tips & Hands-on', 'sec.新产品': 'New Products', 'sec.开源': 'Open Source', 'sec.科技新闻': 'Tech News', 'sec.中文社区': 'Chinese Community', 'sec.科技速递': 'Tech Digest', 'sec.要点': 'Key points', 'sec.金句': 'Quotes',
  'wd.0': 'Sunday', 'wd.1': 'Monday', 'wd.2': 'Tuesday', 'wd.3': 'Wednesday', 'wd.4': 'Thursday', 'wd.5': 'Friday', 'wd.6': 'Saturday',
  // item controls
  'fav': 'Favorite', 'fav.remove': 'Remove favorite', 'read.mark': 'Mark as read', 'read.done': 'Read · click to mark unread',
  'seen.mark': 'Mark as seen', 'seen.done': 'Seen · click to mark unseen',
  'stars.group': 'My rating', 'star.rate': 'Rate {n}/5', 'star.clear': 'Rate {n}/5 · click again to clear', 'mine': 'My rating {n}/5',
  'ai.score': 'AI score {n}/5', 'plink': 'Product · {id}',
  'md.link': 'Markdown', 'md.title': 'Plain Markdown version on GitHub', 'art.open': 'Read full article', 'art.crumb': 'Article', 'art.by': 'by {a}', 'art.source': 'Original source', 'art.banner': 'Original author: {a}. This page reproduces the original text with a translation for reading convenience; all rights belong to the author.', 'art.banner.label': 'Original author / original source', 'art.toggle': 'Show all translations', 'art.toggle.hide': 'Hide all translations', 'art.day': 'From the {d} digest', 'art.published': 'Published',
  'art.lay.sbs': 'Switch to side-by-side view', 'art.lay.inline': 'Switch to inline view',
  'art.tk.title': 'AI key takeaways', 'art.tk.note': 'AI-generated summary; see the original text below for details.', 'art.tk.problem': 'Problem', 'art.tk.viewpoints': 'Key viewpoints', 'art.tk.solutions': 'Approach', 'art.tk.scope': 'Scope & caveats',
  'art.license': 'License', 'art.license.cc': 'Licensed under {l}; reproduced in full with attribution.', 'art.tags': 'Tags',
  'art.banner.orig': 'Original author: {a}. This page reproduces the original text in full; all rights belong to the author.',
  'art.list': 'All articles', 'art.list.title': 'Articles', 'art.list.intro': 'Full-text articles and in-depth engineering practice write-ups.', 'art.kind.eng': 'Engineering', 'art.kind.viral': 'Long read', 'art.mode.summary': 'Notes & excerpts', 'art.banner.summary': 'Original author: {a}. This page offers an AI summary and section-by-section notes with short quotations; all rights belong to the author. Please read the full text at the original source.',
  'art.arch.title': 'Articles Archive', 'art.arch.intro': '{n} engineering write-ups & curated essays — skip the preamble, read each piece’s core thesis first.',
  'art.arch.full': 'Full bilingual', 'art.arch.sum': 'Summary notes', 'art.arch.read': 'Read',
  'art.arch.full.short': 'Full', 'art.arch.sum.short': 'Notes',
  'art.arch.timeline': 'timeline', 'art.arch.hint': 'hover any spine to locate',
  'art.arch.search': 'Filter title / thesis / author…',
  'art.arch.stats': '{v} views · {s} steps', 'art.arch.fulltext': 'Full bilingual text',
  'art.arch.shown': 'Showing {n} / {t}', 'art.arch.empty': 'No articles match this filter.', 'art.arch.reset': 'Reset filters',
  'tag.articles': 'Articles', 'arts.one': '1 article', 'arts': '{n} articles',
  'bl.orig': 'Original', 'bl.tr': 'Translation', 'bl.l.en': 'English', 'bl.l.zh': 'Chinese',
  'tr.show.zh': 'Show 中文 translation', 'tr.hide.zh': 'Hide 中文 translation', 'tr.show.en': 'Show English translation', 'tr.hide.en': 'Hide English translation',
  // tags
  'tags.title': 'Tags', 'tags.heading': 'Topic Signal Matrix',
  'tags.intro': 'Coverage density, 14-day activity pulse, and long-form assets across {n} core topics (click headers to sort).',
  'tags.kpi.days': 'Total Days', 'tags.kpi.days.v': '{n} days', 'tags.kpi.days.v.one': '1 day',
  'tags.kpi.arts': 'Long Reads', 'tags.kpi.arts.v': '{n}',
  'tags.kpi.assets': 'Interviews / Apps',
  'tags.th.topic': 'Topic', 'tags.th.cov': 'Digest Coverage', 'tags.th.pulse': '14d Pulse',
  'tags.th.arts': 'Long Reads', 'tags.th.assets': 'Interviews / Apps', 'tags.th.latest': 'Latest Representative Content',
  'tags.ndays': '{n}d', 'tags.ndays.one': '1d', 'tags.narts': '{n} arts', 'tags.narts.one': '1 art',
  'tags.essayTrack': 'Essay track',
  'tags.pulse.tip': 'Active {c} of last {t} digest days',
  'tags.iv.tip': '{n} tagged interviews & podcasts', 'tags.prod.tip': '{n} tagged AI products',
  'tags.hub.title': 'Complete Long-form Archive ({n} articles)',
  'tags.hub.sub': 'Includes {e} Engineering practice write-ups with structured takeaways + {v} bilingual full-text reads',
  'tags.hub.sub.eng': '{e} Engineering practice write-ups with structured takeaways & full-text notes',
  'tags.hub.cta': 'Browse all articles →',
  'tag.title': 'Tag: {tag}', 'days': '{n} days', 'days.one': '1 day',
  'tag.Models': 'Models', 'tag.Agents': 'Agents', 'tag.Dev Tools': 'Dev Tools', 'tag.Open Source': 'Open Source', 'tag.Products': 'Products', 'tag.Research': 'Research', 'tag.Industry': 'Industry', 'tag.Security': 'Security', 'tag.Chinese Community': 'Chinese Community', 'tag.AI Engineering': 'Engineering', 'tag.Skills': 'Skills',
  // tag timeline
  'ttl.back': 'Topic Signal Matrix',
  'ttl.stat.items': '{n} timeline signals', 'ttl.stat.items.one': '1 timeline signal',
  'ttl.stat.days': '{n} days', 'ttl.stat.days.one': '1 day',
  'ttl.stat.arts': '{n} articles', 'ttl.stat.arts.one': '1 article',
  'ttl.stat.ivs': '{n} interviews', 'ttl.stat.ivs.one': '1 interview',
  'ttl.stat.prods': '{n} products', 'ttl.stat.prods.one': '1 product',
  'ttl.pulse.label': 'Last {t} digest days pulse',
  'ttl.prods.label': 'Related products ({n})', 'ttl.prods.more': '+{n}', 'ttl.prods.less': 'Collapse',
  'ttl.f.all': 'All', 'ttl.f.art': 'Long reads', 'ttl.f.x': 'X Hot', 'ttl.f.tech': 'Tech', 'ttl.f.iv': 'Interviews', 'ttl.f.top': 'Top rated (4+)',
  'ttl.search': 'Filter in #{tag} timeline…',
  'ttl.wd.0': 'Sun', 'ttl.wd.1': 'Mon', 'ttl.wd.2': 'Tue', 'ttl.wd.3': 'Wed', 'ttl.wd.4': 'Thu', 'ttl.wd.5': 'Fri', 'ttl.wd.6': 'Sat',
  'ttl.day.cnt': '{n} items', 'ttl.day.cnt.one': '1 item',
  'ttl.art.sum': 'Long read · Notes', 'ttl.art.full': 'Long read · Full',
  'ttl.art.open.sum': 'Read notes →', 'ttl.art.open.full': 'Read full article →',
  'ttl.iv.open': 'Read summary →',
  'ttl.ref.x': '{md} Digest #{n} ↗', 'ttl.ref.tech': '{md} Tech #{n} ↗',
  'ttl.shown': 'Showing {n} / {t}', 'ttl.more': 'Load more ({r} left)',
  'ttl.empty': 'No timeline items match this filter.', 'ttl.reset': 'Reset filters',
  // search
  'search.title': 'Search', 'search.ph': 'Search all digests…', 'search.zero': 'No results for “[SEARCH_TERM]”', 'search.many': '[COUNT] results for “[SEARCH_TERM]”', 'search.one': '1 result for “[SEARCH_TERM]”',
  // favorites
  'fav.title': 'Favorites', 'fav.desc': 'Favorites, read state and ratings stay in this browser. Sign in with GitHub from Settings to sync them to a private Gist, or export JSON.',
  'fav.s.ts': 'By date favorited', 'fav.s.mine': 'By my rating', 'fav.s.ai': 'By AI score', 'fav.s.day': 'By date', 'sort': 'Sort',
  'fav.export': 'Export JSON', 'fav.import': 'Import JSON', 'fav.empty': 'No favorites yet. Click the bookmark icon under an item on a day page, or on a product page.',
  'fav.stat': '{f} favorites · {r} read · {m} rated', 'fav.product': 'Product page', 'fav.source': '{day} source', 'fav.gp': 'Products · {n}', 'fav.gi': 'Items · {n}',
  'fav.badfmt': 'Invalid format', 'fav.imported': 'Imported and merged with existing data', 'fav.failed': 'Import failed: ',
  // products
  'p.title': 'AI Products', 'p.intro': '{n} products. Ranking data comes from public sources such as a16z, AICPB, OpenRouter, each labeled with source and date; lists use different methodologies and are not merged into one score.',
  'p.tab.all': '▦ Products', 'p.tab.rank': '☰ Rankings', 'p.tab.models': '◆ Models', 'p.search': '⌕ Search',
  'p.fresh': 'Added to catalog this week', 'p.fresh.sub': '· catalog date after {d}', 'all': 'All', 'region.cn': 'Domestic', 'region.global': 'Global',
  'p.s.score': 'By AI score', 'p.s.trend': 'By trend (latest MoM)', 'p.s.new': 'By catalog date', 'p.s.activity': 'By recent activity', 'p.site': 'Website ↗',
  'p.rank.note': 'Product rankings are recorded as published; each table states its source, data period and methodology. AICPB does not disclose its collection method, so treat it as indicative only; Product Hunt / HF are automatic daily snapshots.',
  'p.models.note': 'Model rankings are shown separately from the product library. The three sources measure different things (OpenRouter: token usage, Artificial Analysis: benchmark composite index, LMArena: human blind-vote score), so they are shown side by side and not combined into one score.',
  'p.count': 'Showing {n} / {t}', 'p.seen': 'Seen',
  'p.crumb': 'AI Products', 'p.first': 'Cataloged {d}', 'p.hist': 'Ranking history', 'p.nohist': 'No ranking records yet.',
  'p.th.list': 'List', 'p.th.period': 'Period', 'p.th.value': 'Value', 'p.th.mom': 'MoM',
  'p.hist.note': 'Each row’s methodology is given by the list name (MAU, traffic and token usage differ), so rows are not comparable. AICPB does not disclose its collection method.',
  'iv.sec': 'Interviews & Podcasts', 'iv.crumb': 'Interview', 'iv.kind.article': 'Interview', 'iv.kind.podcast': 'Podcast', 'iv.guests': 'Guests', 'iv.listen': 'Listen to the episode', 'iv.read': 'Read the original', 'iv.banner.label': 'Original source / attribution', 'iv.banner': 'This page is an independent summary of “{s}” with a few short quotes. All rights belong to the original publisher and speakers; please read or listen to the full original at:', 'iv.day': 'From {d}', 'iv.products': 'Products mentioned', 'iv.count': 'Interviews {n}',
  'tl.title': 'Timeline', 'tl.all': 'All', 'tl.interview': 'Interview', 'tl.podcast': 'Podcast', 'tl.news': 'News', 'tl.x': 'X trend', 'tl.discovery': 'Product introduction', 'tl.dateNote': 'Dates refer to digest coverage or interviews, not necessarily product launches.', 'tl.more': 'Load more', 'tl.empty': 'Nothing on the timeline yet.',
  'p.mentions': 'Mentioned on this site', 'p.nomentions': 'No daily digest item mentions it yet.', 'p.all': '← All products', 'p.models': 'Models →',
  'r.period': 'Data period {d}', 'r.published': 'Published {d}', 'r.manual': 'Manual snapshot', 'r.source': 'Source ↗', 'r.name': 'Name', 'r.summary': 'Summary', 'r.value': 'Value', 'r.mom': 'MoM', 'r.earlier': 'Earlier snapshots: {l}',
  'cat.对话助手': 'Assistants', 'cat.编程/Agent': 'Coding / Agents', 'cat.办公': 'Office', 'cat.图像': 'Image', 'cat.视频': 'Video', 'cat.音频': 'Audio', 'cat.搜索': 'Search', 'cat.研究': 'Research', 'cat.开发者平台': 'Dev Platforms', 'cat.其他': 'Other',
  // reset & promos
  'cr.title': 'Resets & promos',
  'cr.intro': 'Public usage-limit resets, banked reset cards, quota boosts, and pricing promos across coding agents and AI platforms.',
  'cr.filter.all': 'All',
  'cr.group.all': 'All types', 'cr.group.reset': 'Resets', 'cr.group.promo': 'Promos & policies', 'cr.group.other': 'Notices & fixes',
  'cr.active': 'Active now & upcoming', 'cr.active.ends': 'Ends {rem}', 'cr.active.starts': 'Starts {rem}',
  'cr.rem.soon': 'in <1m', 'cr.rem.m': 'in {n}m', 'cr.rem.h': 'in {n}h', 'cr.rem.d': 'in {n}d',
  'cr.status.active': 'Active', 'cr.status.upcoming': 'Upcoming', 'cr.status.ended': 'Ended',
  'cr.next': 'Codex · Next predicted global reset', 'cr.units': 'd : h : m : s', 'cr.imminent': 'Any time now',
  'cr.conf.announced': 'Announced', 'cr.conf.medium': 'Medium', 'cr.conf.low': 'Low',
  'cr.basis.announce': 'An announcement named this time, and no global reset has been posted since.',
  'cr.basis.challenge': 'In the 28-day challenge: last global reset plus the median of recent gaps, pulled toward 05:00 UTC.',
  'cr.basis.history': 'Outside the challenge window: the median gap between global resets.',
  'cr.last': 'Last reset {ago}', 'cr.last.none': 'No reset recorded yet',
  'cr.last.act': 'Last event {ago}', 'cr.last.act.none': 'No public reset or promo recorded yet',
  'cr.plat.stats': '{r} resets · {p} promos · {t} total', 'cr.plat.watch': 'Tracked sources:',
  'cr.plat.site': 'Official site ↗', 'cr.plat.product': 'Product page →',
  'cr.ago.now': 'just now', 'cr.ago.m': '{n}m ago', 'cr.ago.h': '{n}h ago', 'cr.ago.d': '{n}d ago',
  'cr.challenge': '28-day challenge', 'cr.day': 'Day {n} / {d}',
  'cr.evidence': 'Timeline & evidence', 'cr.heat': 'Last 30 days', 'cr.heat.sum': '{g} global · {b} banked · {p} promo',
  'cr.legend.global': 'Global reset', 'cr.legend.banked': 'Banked reset', 'cr.legend.promo': 'Promo / policy', 'cr.legend.none': 'No event', 'cr.today': 'Today',
  'cr.wd.0': 'Su', 'cr.wd.1': 'Mo', 'cr.wd.2': 'Tu', 'cr.wd.3': 'We', 'cr.wd.4': 'Th', 'cr.wd.5': 'Fr', 'cr.wd.6': 'Sa',
  'cr.kind.global': 'global', 'cr.kind.banked': 'banked', 'cr.kind.promo': 'promo', 'cr.kind.announce': 'announce', 'cr.kind.denied': 'denied', 'cr.kind.fix': 'fix',
  'cr.post': 'Source ↗', 'cr.propagated': 'Propagated ↗', 'cr.ends': 'Until',
  'cr.empty': 'No public reset or promo recorded for this filter yet.',
  'cr.sites': 'Related sites', 'cr.sites.sub': 'Public reset trackers, local usage meters, and official status pages.',
  'cr.disclaimer': 'Unofficial tracker compiled from public posts and official announcements. Your personal 5-hour or weekly rolling windows are separate — check them inside each tool (e.g. /status or /usage).',
};
const zh: Dict = {
  'site.title': 'Daily AI · 每日 AI 动态',
  'nav.label': '主导航', 'nav.home': '首页', 'nav.products': '产品', 'nav.reset': '重置', 'nav.tags': '标签', 'nav.search': '搜索', 'nav.favorites': '收藏',
  'theme.toggle': '切换深浅色', 'theme.label': '主题', 'theme.light': '浅色', 'theme.dark': '深色',
  'set.open': '设置', 'set.title': '设置', 'set.close': '关闭',
  'gh.account': '账号', 'gh.signin': '使用 GitHub 登录', 'gh.signout': '退出',
  'gh.sync': '已读和收藏会同步到一个私密 Gist。退出后，这台浏览器里的副本还在。',
  'lang.label': '语言', 'lang.en': 'English', 'lang.zh': '中文',
  'foot.text': '内容来自每日汇总', 'foot.rss': '订阅 RSS',
  'nav.week': '本周', 'week.index': '本周热点', 'week.title': '第 {w} 周', 'week.crumb': '每周', 'week.all': '所有周',
  'week.intro': '一周里反复出现的产品和话题，按时间线排开。由每日汇总自动归并。',
  'week.range': '{s} – {e}', 'week.stats': '{d} 天 · {r} 期 · {n} 条 · {t} 条评分 4 以上', 'week.live': '本周进行中',
  'week.products': '多天被提到的产品', 'week.products.note': '本周至少两天出现的产品，每天一行；只靠名称匹配的需要三天。',
  'week.topics': '反复出现的关键词', 'week.topics.note': '不同日期里共享相同少见名称或术语的条目。标签只是共同关键词，不是人工主题。',
  'week.pdays': '{n} 天 · {m} 次提及', 'week.must': '本周必看（AI 评分 5）', 'week.timeline': '每日要点（AI 评分 4 以上）', 'week.fresh': '本周新收录的产品',
  'p.s.activity': '按最近活跃',
  'home.intro': '每天一页：X 上的 AI Hot 与 Tech 速递。共 {n} 天。', 'home.daily': '▦ 每日', 'home.search': '⌕ 搜索',
  'gallery.newTitle': '本站于这一天收录的产品', 'gallery.new': '本站当日收录', 'gallery.topTitle': 'AI 评分 ≥4 的条目', 'gallery.top': '★ {n} 条高分',
  'prog': '{r}/{t} 已读',
  'day.crumb': '每日', 'day.articles': '长文', 'day.title': '{date} · {wd}', 'day.meta': '· {n} 期 · {t} 条', 'day.meta.one': '· 1 期 · {t} 条',
  'day.hide': '隐藏已读', 'day.pager': '翻页', 'day.cov': '覆盖', 'day.allread': '✓ 已全部读完 · 取消勾选「隐藏已读」可重新显示',
  'tz.label': '时区', 'tz.btn': '时区：{z}，点击切换', 'tz.auto': '自动（浏览器）', 'tz.auto.cur': '自动（浏览器）· {z}', 'tz.common': '常用时区', 'tz.offsets': 'UTC 偏移', 'tz.note': '汇总时间按 UTC+8 记录，显示时换算为所选时区；每日页仍按 UTC+8 日期分组。', 'tz.close': '关闭',
  'tz.Asia/Shanghai': '中国 · Asia/Shanghai', 'tz.Asia/Tokyo': '日本 · Asia/Tokyo', 'tz.Asia/Kolkata': '印度 · Asia/Kolkata', 'tz.Europe/London': '英国 · Europe/London', 'tz.Europe/Berlin': '德国 · Europe/Berlin', 'tz.America/New_York': '美东 · America/New_York', 'tz.America/Los_Angeles': '美西 · America/Los_Angeles', 'tz.Australia/Sydney': '澳大利亚 · Australia/Sydney',
  'sec.AI 热点': 'AI 热点', 'sec.有趣用法和干货': '有趣用法和干货', 'sec.新产品': '新产品', 'sec.开源': '开源', 'sec.科技新闻': '科技新闻', 'sec.中文社区': '中文社区', 'sec.科技速递': '科技速递', 'sec.要点': '要点', 'sec.金句': '金句',
  'wd.0': '星期日', 'wd.1': '星期一', 'wd.2': '星期二', 'wd.3': '星期三', 'wd.4': '星期四', 'wd.5': '星期五', 'wd.6': '星期六',
  'fav': '收藏', 'fav.remove': '取消收藏', 'read.mark': '标为已读', 'read.done': '已读 · 点击标为未读',
  'seen.mark': '标为已看', 'seen.done': '已看 · 点击标为未看',
  'stars.group': '我的评分', 'star.rate': '评分 {n}/5', 'star.clear': '评分 {n}/5 · 再点清除', 'mine': '我的评分 {n}/5',
  'ai.score': 'AI 评分 {n}/5', 'plink': '产品 · {id}',
  'md.link': 'Markdown', 'md.title': '在 GitHub 查看纯 Markdown 版本', 'art.open': '阅读全文', 'art.crumb': '文章', 'art.by': '作者 {a}', 'art.source': '查看原文', 'art.banner': '原文作者：{a}。本页转载原文并附翻译，仅为方便阅读，版权归原作者所有。', 'art.banner.label': '原文作者 / 原文出处', 'art.toggle': '展开全部翻译', 'art.toggle.hide': '收起全部翻译', 'art.day': '来自 {d} 日报', 'art.published': '发布于',
  'art.lay.sbs': '切换为左右对照', 'art.lay.inline': '切换为逐段对照',
  'art.tk.title': 'AI 干货总结', 'art.tk.note': '由 AI 根据原文整理，细节以正文为准。', 'art.tk.problem': '遇到什么问题', 'art.tk.viewpoints': '核心观点', 'art.tk.solutions': '给出的方案', 'art.tk.scope': '适用场景与注意点',
  'art.license': '版权协议', 'art.license.cc': '原文以 {l} 许可发布，本页署名转载全文。', 'art.tags': '标签',
  'art.banner.orig': '原文作者：{a}。本页完整转载原文，版权归原作者所有。',
  'art.list': '全部长文', 'art.list.title': '长文', 'art.list.intro': '全文文章与工程实践深度长文。', 'art.kind.eng': '工程实践', 'art.kind.viral': '爆款长文', 'art.mode.summary': '细读要点', 'art.banner.summary': '原文作者：{a}。本页提供 AI 总结与分节细读要点、少量引述，版权归原作者所有，完整内容请阅读原文。',
  'art.arch.title': '长文档案馆', 'art.arch.intro': '{n} 篇深度工程实践与技术文摘 · 不读冗长导语，先看每篇文章最核心的一句论断。',
  'art.arch.full': '全文双语', 'art.arch.sum': '细读要点', 'art.arch.read': '已读',
  'art.arch.full.short': '全文', 'art.arch.sum.short': '要点',
  'art.arch.timeline': '时间轴', 'art.arch.hint': '悬停任意书脊定位',
  'art.arch.search': '筛选标题 / 论断 / 作者…',
  'art.arch.stats': '{v} 观点 · {s} 方案', 'art.arch.fulltext': '全文双语精读',
  'art.arch.shown': '显示 {n} / {t} 篇', 'art.arch.empty': '当前筛选条件下没有匹配的长文。', 'art.arch.reset': '重置筛选',
  'tag.articles': '长文', 'arts.one': '共 1 篇长文', 'arts': '共 {n} 篇长文',
  'bl.orig': '原文', 'bl.tr': '译文', 'bl.l.en': 'English', 'bl.l.zh': '中文',
  'tr.show.zh': '显示中文翻译', 'tr.hide.zh': '收起中文翻译', 'tr.show.en': '显示英文翻译', 'tr.hide.en': '收起英文翻译',
  'tags.title': '标签', 'tags.heading': '话题信号矩阵',
  'tags.intro': '全站 {n} 个核心标签的覆盖密度、近 14 天活跃度与长文资产一屏对比（支持点击表头排序）。',
  'tags.kpi.days': '日报总期数', 'tags.kpi.days.v': '{n} 天', 'tags.kpi.days.v.one': '1 天',
  'tags.kpi.arts': '深度长文', 'tags.kpi.arts.v': '{n} 篇',
  'tags.kpi.assets': '访谈 / 产品',
  'tags.th.topic': '话题标签', 'tags.th.cov': '日报覆盖率', 'tags.th.pulse': '近 14 天脉冲',
  'tags.th.arts': '长文', 'tags.th.assets': '访谈 / 产品', 'tags.th.latest': '最新代表内容',
  'tags.ndays': '{n} 天', 'tags.ndays.one': '1 天', 'tags.narts': '{n} 篇', 'tags.narts.one': '1 篇',
  'tags.essayTrack': '独立长文专栏',
  'tags.pulse.tip': '近 {t} 期日报周期内活跃 {c} 天',
  'tags.iv.tip': '{n} 期关联访谈与播客', 'tags.prod.tip': '{n} 款关联收录产品',
  'tags.hub.title': '全部深度长文总库（共 {n} 篇）',
  'tags.hub.sub': '含 {e} 篇「工程实践」结构化干货拆解 + {v} 篇爆款全文双语对照',
  'tags.hub.sub.eng': '收录 {e} 篇「工程实践」结构化干货拆解与深度精读',
  'tags.hub.cta': '浏览全部长文 →',
  'tag.title': '标签：{tag}', 'days': '共 {n} 天', 'days.one': '共 1 天',
  'tag.Models': '模型', 'tag.Agents': 'Agent', 'tag.Dev Tools': '编程工具', 'tag.Open Source': '开源', 'tag.Products': '产品', 'tag.Research': '研究', 'tag.Industry': '行业', 'tag.Security': '安全', 'tag.Chinese Community': '中文社区', 'tag.AI Engineering': '工程实践', 'tag.Skills': 'Skills',
  // tag timeline
  'ttl.back': '话题信号矩阵',
  'ttl.stat.items': '{n} 条时间线动态', 'ttl.stat.items.one': '1 条时间线动态',
  'ttl.stat.days': '覆盖 {n} 天', 'ttl.stat.days.one': '覆盖 1 天',
  'ttl.stat.arts': '{n} 篇长文', 'ttl.stat.arts.one': '1 篇长文',
  'ttl.stat.ivs': '{n} 期访谈', 'ttl.stat.ivs.one': '1 期访谈',
  'ttl.stat.prods': '{n} 款产品', 'ttl.stat.prods.one': '1 款产品',
  'ttl.pulse.label': '近 {t} 期话题活跃脉冲',
  'ttl.prods.label': '关联产品 ({n})', 'ttl.prods.more': '+{n}', 'ttl.prods.less': '收起',
  'ttl.f.all': '全部', 'ttl.f.art': '深度长文', 'ttl.f.x': 'X 热点', 'ttl.f.tech': '科技速递', 'ttl.f.iv': '访谈播客', 'ttl.f.top': '仅高分 (4+)',
  'ttl.search': '在 #{tag} 时间线中筛选…',
  'ttl.wd.0': '周日', 'ttl.wd.1': '周一', 'ttl.wd.2': '周二', 'ttl.wd.3': '周三', 'ttl.wd.4': '周四', 'ttl.wd.5': '周五', 'ttl.wd.6': '周六',
  'ttl.day.cnt': '{n} 条', 'ttl.day.cnt.one': '1 条',
  'ttl.art.sum': '深度长文 · 细读要点', 'ttl.art.full': '深度长文 · 全文双语',
  'ttl.art.open.sum': '阅读双语细读 →', 'ttl.art.open.full': '阅读全文 →',
  'ttl.iv.open': '查看访谈摘要 →',
  'ttl.ref.x': '{md} 日报 #{n} ↗', 'ttl.ref.tech': '{md} 速递 #{n} ↗',
  'ttl.shown': '显示 {n} / {t} 条', 'ttl.more': '加载更多（剩余 {r} 条）',
  'ttl.empty': '当前筛选条件下没有匹配的时间线动态。', 'ttl.reset': '重置筛选',
  'search.title': '全文搜索', 'search.ph': '搜索全部汇总…', 'search.zero': '没有找到“[SEARCH_TERM]”的结果', 'search.many': '找到 [COUNT] 条“[SEARCH_TERM]”的结果', 'search.one': '找到 1 条“[SEARCH_TERM]”的结果',
  'fav.title': '收藏', 'fav.desc': '收藏、已读和个人评分保存在这台浏览器里。可以在设置里用 GitHub 登录，同步到一个私密 Gist，也可以导出 JSON。',
  'fav.s.ts': '按收藏时间', 'fav.s.mine': '按我的评分', 'fav.s.ai': '按 AI 评分', 'fav.s.day': '按日期', 'sort': '排序',
  'fav.export': '导出 JSON', 'fav.import': '导入 JSON', 'fav.empty': '还没有收藏。在每日页面点条目下方的书签图标，或在产品页点书签图标即可。',
  'fav.stat': '{f} 条收藏 · {r} 条已读 · {m} 条已评分', 'fav.product': '产品页', 'fav.source': '{day} 原文', 'fav.gp': '产品 · {n}', 'fav.gi': '条目 · {n}',
  'fav.badfmt': '格式不对', 'fav.imported': '已导入并与现有数据合并', 'fav.failed': '导入失败：',
  'p.title': 'AI 产品', 'p.intro': '{n} 个产品，榜单数据来自 a16z、AI产品榜 AICPB、OpenRouter 等公开来源，均标注来源与日期；不同榜单口径不同，不合并计分。',
  'p.tab.all': '▦ 产品', 'p.tab.rank': '☰ 榜单', 'p.tab.models': '◆ 模型榜', 'p.search': '⌕ 搜索',
  'p.fresh': '本站本周收录', 'p.fresh.sub': '· 本站收录日期晚于 {d}', 'all': '全部', 'region.cn': '国内', 'region.global': '海外',
  'p.s.score': '按 AI 评分', 'p.s.trend': '按趋势（最近环比）', 'p.s.new': '按本站收录日期', 'p.site': '官网 ↗',
  'p.rank.note': '产品类榜单原样记录，每张表注明来源、数据期与口径。AICPB 未公开采集方法，仅供参考；Product Hunt / HF 为每日自动快照。',
  'p.models.note': '模型榜单独展示，与产品库分开。三个来源的指标完全不同（OpenRouter 是 token 用量、Artificial Analysis 是评测综合指数、LMArena 是人工盲评投票分），只并排展示，不合成一个分数。',
  'p.count': '显示 {n} / {t} 个', 'p.seen': '已看',
  'p.crumb': 'AI 产品', 'p.first': '本站收录于 {d}', 'p.hist': '榜单记录', 'p.nohist': '暂无榜单记录。',
  'p.th.list': '榜单', 'p.th.period': '数据期', 'p.th.value': '数值', 'p.th.mom': '环比',
  'p.hist.note': '每行的口径见榜单名称（MAU、访问量、token 用量各不相同），不可横向比较。AICPB 未公开采集方法。',
  'iv.sec': '访谈与播客', 'iv.crumb': '访谈', 'iv.kind.article': '访谈', 'iv.kind.podcast': '播客', 'iv.guests': '嘉宾', 'iv.listen': '收听原节目', 'iv.read': '阅读原文', 'iv.banner.label': '原文出处 / 版权声明', 'iv.banner': '本页是对「{s}」的独立摘要，仅引用少量原话，版权归原发布方与受访者所有；完整内容请阅读或收听原文：', 'iv.day': '来自 {d}', 'iv.products': '提到的产品', 'iv.count': '访谈 {n}',
  'tl.title': '时间线', 'tl.all': '全部', 'tl.interview': '访谈', 'tl.podcast': '播客', 'tl.news': '新闻', 'tl.x': 'X热点', 'tl.discovery': '产品介绍', 'tl.dateNote': '日期对应本站报道或访谈日期，不一定是产品发布日期。', 'tl.more': '加载更多', 'tl.empty': '时间线上还没有内容。',
  'p.mentions': '本站提到它的条目', 'p.nomentions': '每日速递里还没有提到它的条目。', 'p.all': '← 全部产品', 'p.models': '模型榜 →',
  'r.period': '数据期 {d}', 'r.published': '发布 {d}', 'r.manual': '手动快照', 'r.source': '来源 ↗', 'r.name': '名称', 'r.summary': '简介', 'r.value': '数值', 'r.mom': '环比', 'r.earlier': '历史快照：{l}',
  'cat.对话助手': '对话助手', 'cat.编程/Agent': '编程/Agent', 'cat.办公': '办公', 'cat.图像': '图像', 'cat.视频': '视频', 'cat.音频': '音频', 'cat.搜索': '搜索', 'cat.研究': '研究', 'cat.开发者平台': '开发者平台', 'cat.其他': '其他',
  'cr.title': '额度重置与优惠',
  'cr.intro': '追踪主流编程 Agent 与 AI 平台的公开额度重置、预存重置卡、限额调整与限时优惠政策。',
  'cr.filter.all': '全部',
  'cr.group.all': '全部类型', 'cr.group.reset': '额度重置', 'cr.group.promo': '优惠政策', 'cr.group.other': '预告与补正',
  'cr.active': '当前生效与预告', 'cr.active.ends': '剩余 {rem}', 'cr.active.starts': '{rem}后开始',
  'cr.rem.soon': '不到 1 分钟', 'cr.rem.m': '{n} 分钟', 'cr.rem.h': '{n} 小时', 'cr.rem.d': '{n} 天',
  'cr.status.active': '生效中', 'cr.status.upcoming': '即将开始', 'cr.status.ended': '已结束',
  'cr.next': 'Codex · 预计下次全球重置', 'cr.units': '天 : 时 : 分 : 秒', 'cr.imminent': '随时可能',
  'cr.conf.announced': '已宣布', 'cr.conf.medium': '中等', 'cr.conf.low': '较低',
  'cr.basis.announce': '有预告写了这个时间，而且那之后还没有全球重置的帖子。',
  'cr.basis.challenge': '28 天挑战期内：上次全球重置加上最近几次间隔的中位数，并向 UTC 05:00 靠拢。',
  'cr.basis.history': '不在挑战窗口内：按历次全球重置的间隔中位数估计。',
  'cr.last': '上次重置 {ago}', 'cr.last.none': '还没有记录到重置',
  'cr.last.act': '最近记录 {ago}', 'cr.last.act.none': '暂未收录公开重置或优惠记录',
  'cr.plat.stats': '{r} 次重置 · {p} 条优惠 · 共 {t} 条', 'cr.plat.watch': '追踪来源：',
  'cr.plat.site': '官网 ↗', 'cr.plat.product': '产品页 →',
  'cr.ago.now': '刚刚', 'cr.ago.m': '{n} 分钟前', 'cr.ago.h': '{n} 小时前', 'cr.ago.d': '{n} 天前',
  'cr.challenge': '28 天挑战', 'cr.day': '第 {n} / {d} 天',
  'cr.evidence': '记录与依据', 'cr.heat': '近 30 天', 'cr.heat.sum': '{g} 天全球 · {b} 天预存 · {p} 天优惠',
  'cr.legend.global': '全球重置', 'cr.legend.banked': '预存重置', 'cr.legend.promo': '优惠政策', 'cr.legend.none': '无记录', 'cr.today': '今天',
  'cr.wd.0': '日', 'cr.wd.1': '一', 'cr.wd.2': '二', 'cr.wd.3': '三', 'cr.wd.4': '四', 'cr.wd.5': '五', 'cr.wd.6': '六',
  'cr.kind.global': '全球', 'cr.kind.banked': '预存', 'cr.kind.promo': '优惠', 'cr.kind.announce': '预告', 'cr.kind.denied': '未重置', 'cr.kind.fix': '补正',
  'cr.post': '来源 ↗', 'cr.propagated': '已推送 ↗', 'cr.ends': '截止',
  'cr.empty': '当前筛选条件下暂未收录公开重置或优惠记录。',
  'cr.sites': '相关站点', 'cr.sites.sub': '其他公开追踪站、本地用量监控工具及官方状态页。',
  'cr.disclaimer': '非官方整理，依据公开帖子与官方公告，不代表各厂商时间表。个人的 5 小时或每周滚动窗口另行计算，请在各工具内查看（如 /status 或 /usage）。',
};
export const DICT: Record<Lang, Dict> = { en, zh };
export type Args = Record<string, string | number | string[] | undefined>;
export function t(key: string, args: Args = {}, lang: Lang = 'en'): string {
  let k = key;
  if (args.n === 1 && DICT[lang][key + '.one'] !== undefined) k = key + '.one';
  let s = DICT[lang][k] ?? DICT.en[k] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, a) => {
    if (a === 'wd' && args.wdk !== undefined) return t('wd.' + args.wdk, {}, lang);
    if (a === 'tag' && args.tagk !== undefined) return t(String(args.tagk), {}, lang);
    const v = args[a]; if (v === undefined) return `{${a}}`;
    return Array.isArray(v) ? v.join(lang === 'zh' ? '、' : ', ') : String(v);
  });
}
// 服务端：生成 data-i18n 属性（文本）/ 属性翻译
const ja = (a?: Args) => (a && Object.keys(a).length ? JSON.stringify(a) : undefined);
export const ia = (key: string, args?: Args) => ({ 'data-i18n': key, 'data-i18n-a': ja(args) });
export const iattr = (map: Record<string, string>, args?: Args) => ({
  ...Object.fromEntries(Object.entries(map).map(([a, k]) => [a, t(k, args)])),
  'data-i18n-attrs': JSON.stringify(map), 'data-i18n-a': ja(args),
});
export const tagKey = (tag: string) => `tag.${tag}`;
export const catKey = (c: string) => `cat.${c}`;
// ---- 浏览器端 ----
export const getLang = (): Lang => ((typeof document !== 'undefined' && document.documentElement.dataset.lang) === 'zh' ? 'zh' : 'en');
export const tt = (key: string, args?: Args) => t(key, args, getLang());
export function applyI18n(root: ParentNode = document) {
  const lang = getLang();
  const argsOf = (el: Element): Args => { try { return JSON.parse(el.getAttribute('data-i18n-a') || '{}'); } catch { return {}; } };
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.getAttribute('data-i18n')!, argsOf(el), lang); });
  root.querySelectorAll('[data-i18n-attrs]').forEach((el) => {
    const m = JSON.parse(el.getAttribute('data-i18n-attrs') || '{}') as Record<string, string>; const a = argsOf(el);
    for (const [attr, key] of Object.entries(m)) el.setAttribute(attr, t(key, a, lang));
  });
  const ti = document.querySelector('title[data-tkey]');
  if (ti) document.title = t(ti.getAttribute('data-tkey')!, argsOf(ti), lang) + ' | Daily AI';
  else if (!document.querySelector('title[data-tfixed]')) document.title = t('site.title', {}, lang);
}
export function setLang(l: Lang) {
  try { localStorage.setItem(LANG_KEY, l); } catch {}
  const h = document.documentElement; h.dataset.lang = l; h.lang = l === 'zh' ? 'zh-CN' : 'en';
  applyI18n(); updateSwitcher();
  window.dispatchEvent(new CustomEvent('langchange', { detail: l }));
}
export function updateSwitcher() {
  const l = getLang();
  document.querySelectorAll<HTMLElement>('[data-setlang]').forEach((b) => { const on = b.dataset.setlang === l; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
}
export const onLang = (fn: (l: Lang) => void) => window.addEventListener('langchange', (e) => fn((e as CustomEvent).detail));
