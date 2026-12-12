# 009 · AI News Radar

[LearnPrompt/ai-news-radar](https://github.com/LearnPrompt/ai-news-radar) · **1,838 Stars** · 直接 · 2026-12-12

**同一条新闻可速览、查来源和核对入选理由。** 抢时间的读者想先知道今天值得看什么，编辑还需要确认一条消息来自官方、独家报道还是多家转载。

## 从材料到读者

1. **输入**　接入官方更新日志、媒体 RSS、OPML、GitHub 等。“今天值得做”单列开源和 Product Hunt 项目，并区分近期更新与首次发布。
2. **处理**　在广义 AI 相关池和精选故事之间切换，同一事件的来源可展开。结构化结果另存合并日志和来源健康数据。界面的全量仍有相关性筛选，原始未过滤数据只供开发使用。
3. **交付**　Actions 分时更新静态数据，网页按日浏览、按栏目或来源检索。基础流程无需模型密钥，英文标题、摘要和推荐理由整组字段有额外配置条件。

## 与 Daily AI 的异同

两边都按日看 AI 资讯、发现产品。Radar 让人判断一则消息为什么入选，Daily AI 则连接产品长期排名、历史提及与访谈。来源数量与站内 AI 分值表达的是两种信息。

## 可借鉴的做法

**把多源证据放回同一张卡。** 在四分以上条目下试加一行入选原因，附官方来源和其他报道。两篇转引同一份新闻稿时，只记一个独立出处，保留两个链接。

## 核验依据

[项目说明 L130-167](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/README.md#L130-L167) · [项目说明 L213-228](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/README.md#L213-L228) · [分时刷新规则](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/.github/workflows/update-news.yml#L1-L32)

---

← [AI Safety HOT](008-aisafetyhot.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AI 资讯日报](010-cloudflare-ai-insight-daily.md) →
