# 009 · AI News Radar

[LearnPrompt/ai-news-radar](https://github.com/LearnPrompt/ai-news-radar) · **1,838 Stars** · 直接 · 2026-12-12

**同一条新闻可速览、查来源和核对入选理由。** 抢时间的读者想先知道今天值得看什么，编辑还需要确认一条消息来自官方、独家报道还是多家转载。

## 从材料到读者

1. **输入**　接入官方更新日志、媒体 RSS、OPML、GitHub 等。“今天值得做”单列开源和 Product Hunt 项目，并区分近期更新与首次发布。
2. **处理**　在广义 AI 相关池和精选故事之间切换，同一事件的来源可展开。结构化结果另存合并日志和来源健康数据。界面的全量仍有相关性筛选，原始未过滤数据只供开发使用。
3. **交付**　Actions 分时更新静态数据，网页按日浏览、按栏目或来源检索。基础流程无需模型密钥，英文标题、摘要和推荐理由整组字段有额外配置条件。

## 一张卡怎样证明“值得看”

读者先看精选，展开其他来源，仍不确定时切去全量并按站点搜索。维护者可以从同一张卡回查归并原因，检查遗漏究竟来自来源失效、相关性过滤、归并，还是版面限额。[信源覆盖](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/docs/SOURCE_COVERAGE.md)和[参数手册](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/docs/CONFIG_REFERENCE.md)分别用于排查输入与选择规则。

### 跟着 Python 任务走一遍

1. [AI 相关性判断](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/ai_relevance.py)后，任务将候选交给[事件归并](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/update_news.py#L6951-L7038)。先比较规范化 URL。同站共用一个主页而标题差异大时可分开。标题匹配的默认窗口为 6 小时、相似度门槛为 0.86，时间双方可用时才比较间隔。[实体检查](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/update_news.py#L6691-L6699)会拒绝双方已识别厂商或模型互不相交的标题匹配。
2. [代表报道](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/update_news.py#L6837-L6889)先比较来源等级，再看重要度、时间和标题。[简报门槛](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/update_news.py#L7039-L7079)允许来源数至少为 2 或得分至少为 0.72 的故事进入下一轮，再控制相似项。单一权威来源有机会入选，站点数仍无法证明独立采访。
3. [静态输出](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/update_news.py#L7199-L7244)把轻量首页、全量候选、合并故事、merge-log、来源状态和项目清单拆开，[浏览器](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/assets/app.js)按视图取用。维护者能用[评分回测](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/backtest_scoring.py)和[来源审计](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/audit_source_quality.py)分别检查两类问题。

**回放例。** 同一个模型页上午更新价格、下午更新上下文长度。先看 merge-log 是否因 URL 相同合并，再看两个动作能否各自被找到。本站若采用相似度，只把它用于找候选，并给编辑保留拆分入口。

**一次可查的出刊快照。** 2026-12-12 07:04 UTC 的[故事池](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/data/stories-merged.json)在 24 小时窗口记录 202 个故事，[合并日志](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/data/merge-log.json)有 26 次归并，其中规范化链接 19 次、标题相似 7 次，[简报](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/data/daily-brief.json)留下 20 项。归并次数和多源故事数是两个口径，一个故事可以归入多篇报道。

**推荐理由和观点分开。** [角色评分脚本](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/scripts/persona_score.py)从多套偏好生成点评，[版本说明](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/README.md#L96-L108)和[网页开关](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/assets/app.js#L1259-L1265)都表明这版网页暂时隐藏点评。编辑可用同一份事实比较不同视角，读者端不能据此宣称已有三种点评切换。

## 与 Daily AI 的异同

两边都按日看 AI 资讯、发现产品。Radar 让人判断一则消息为什么入选，Daily AI 则连接产品长期排名、历史提及与访谈。来源数量与站内 AI 分值表达的是两种信息。

## 可借鉴的做法

**把多源证据放回同一张卡。** 在四分以上条目下试加一行入选原因，有官方来源时与其他报道一并列出。两篇转引同一份新闻稿时，只记一个独立出处，保留两个链接。

## 核验依据

[官方文档目录](019-sources.md#p009) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/LearnPrompt/ai-news-radar/tree/cec28e45ec6d7cd52536e6d507a27cb0fb09549a)

[项目说明 L130-167](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/README.md#L130-L167) · [项目说明 L213-228](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/README.md#L213-L228) · [分时刷新规则](https://github.com/LearnPrompt/ai-news-radar/blob/cec28e45ec6d7cd52536e6d507a27cb0fb09549a/.github/workflows/update-news.yml#L1-L32)

---

← [AI Safety HOT](008-aisafetyhot.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AI 资讯日报](010-cloudflare-ai-insight-daily.md) →
