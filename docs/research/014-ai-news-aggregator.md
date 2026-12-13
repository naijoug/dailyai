# 014 · AI News Aggregator

[SuYxh/ai-news-aggregator](https://github.com/SuYxh/ai-news-aggregator) · **356 Stars** · 直接 · 2026-12-12

**优先显示中文标题，同时保留原题供检索。** 每天扫大量英文标题的人，希望默认看中文，同时能马上核对英文专有名词，也能看到哪一个来源最近停止更新。

## 从材料到读者

1. **输入**　统一采集平台、订阅源与公众号，支持从 OPML 补充来源。Actions 文件给出了每两小时一次的计划。
2. **处理**　按关键词判断 AI 相关性，英文标题翻成中文并缓存。数据层输出 24 小时与 7 天视图、可配置的滚动归档和来源状态。
3. **交付**　React 页面支持搜索、过滤和暗色模式。卡片优先显示中文标题，JSON 可供其他页面读取。

## 从来源状态到读者卡片

| 操作 | 实现 | 容易误读的地方 |
| --- | --- | --- |
| 查某个源有没有更新 | [采集与状态](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/src/index.ts#L119-L177)并行取源，另合入 OPML。[状态输出](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/src/index.ts#L364-L383)分别列失败源和零条目源 | 成功却没有新条目与请求失败需要不同提示 |
| 在 24 小时和七天间切换 | [查询钩子](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/web/src/hooks/useNewsData.ts#L50-L116)取对应 JSON，并预加载七天数据 | 切换窗口不会触发上游重抓 |
| 搜索、读过、收藏 | [搜索](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/web/src/hooks/useNewsData.ts#L147-L188)匹配标题与译题等字段，[卡片](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/web/src/components/NewsCard.tsx#L15-L32)用 URL 和显示标题传递点击及收藏，[收藏](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/web/src/hooks/useFavorites.ts)存于本机 | 译题缺失仍需能够打开原文，修改展示文字时应保留原链接 |

### 两个需要按源码理解的细节

- **展示。** [README](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/README.md#L30-L31)介绍三种标题方式。[数据类型](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/web/src/types/index.ts#L1-L17)确有多套标题字段，当前 React 卡片依次取 title_zh、title_en、title_bilingual、title，未见用户切换三种模式的控件。可借用字段设计，三态切换属于本站可试的交互。
- **留存。** [说明表](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/README.md#L390-L414)写 45 天，[CLI](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/src/index.ts#L92-L106)默认 20 天，[工作流](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/.github/workflows/update-ai-news.yml#L48-L60)调用的[脚本](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/package.json#L6-L11)没有改写该参数。[归档更新](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/src/index.ts#L180-L221)优先按最后出现时间清理，因此持续被抓到的旧文仍可能保留。[显示去重](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/src/filters/dedupe.ts#L15-L28)通常比较标题与规范化 URL，个别来源只比 URL。

**身份与收藏。** [归档 ID](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/src/utils/hash.ts#L4-L13)由站点、来源、标题和规范化 URL 共同哈希生成，改原题可能产生新记录。收藏以 URL 为键，写入本机时保留最近 500 个。归档、显示去重和个人收藏各有自己的判断依据。

**验收例。** 同一英文链接先无译题，下一轮补齐中文。检查中英文都能搜到、只保留一份收藏、阅读状态不变。同时给出“本轮来源请求失败”和“本轮没有新增”两种提示。

## 与 Daily AI 的异同

Daily AI 已有正文级双语和单条展开，Aggregator 将多种题名保存在数据层，适合参考缺译时的展示与检索。

## 可借鉴的做法

**把译文显示偏好独立于界面语言。** 为日页增加独立的“默认展开译文”偏好。切换界面语言后验证链接、已读、收藏均指向同一条，未附译文的旧条目自动保留正文。

## 核验依据

[官方文档目录](019-sources.md#p014) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/SuYxh/ai-news-aggregator/tree/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5)

[项目说明 L18-44](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/README.md#L18-L44) · [项目说明 L402-414](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/README.md#L402-L414) · [计划、数据提交与前端构建](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/.github/workflows/update-ai-news.yml#L1-L73)

---

← [DailyBrief](013-dailybrief.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [Awesome AI](015-awesome-ai.md) →
