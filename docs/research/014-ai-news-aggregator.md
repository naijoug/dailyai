# 014 · AI News Aggregator

[SuYxh/ai-news-aggregator](https://github.com/SuYxh/ai-news-aggregator) · **356 Stars** · 直接 · 2026-12-12

**让读者切换原题、译题和双语对照。** 每天扫大量英文标题的人，希望默认看中文，同时能马上核对英文专有名词，也能看到哪一个来源最近停止更新。

## 从材料到读者

1. **输入**　统一采集平台、订阅源与公众号，支持从 OPML 补充来源。Actions 文件给出了每两小时一次的计划。
2. **处理**　按关键词判断 AI 相关性，英文标题翻成中文并缓存。数据层分别保存 24 小时、7 天和 45 天归档，还输出来源状态。
3. **交付**　React 页面支持搜索、过滤和暗色模式。原文、译文、双语三种模式针对标题，JSON 可供其他页面读取。

## 与 Daily AI 的异同

Daily AI 已有正文级双语和单条展开，Aggregator 在大量扫读时可统一选择标题显示方式。两者分别解决译文覆盖深度与切换次数的问题。

## 可借鉴的做法

**把译文显示偏好独立于界面语言。** 为日页增加独立的“默认展开译文”偏好。切换界面语言后验证链接、已读、收藏均指向同一条，未附译文的旧条目自动保留正文。

## 核验依据

[项目说明 L18-44](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/README.md#L18-L44) · [项目说明 L402-414](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/README.md#L402-L414) · [计划、数据提交与前端构建](https://github.com/SuYxh/ai-news-aggregator/blob/ad835a50e35cbbcbb0e11cbe2adbeb4220936ad5/.github/workflows/update-ai-news.yml#L1-L73)

---

← [DailyBrief](013-dailybrief.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [Awesome AI](015-awesome-ai.md) →
