# Daily AI 同类产品调研

调研日期为 2026-12-12。共选取 **16 个 GitHub 公开仓库**，其中 7 个直接同类、3 个垂直产品、6 个相邻工具。产品编号从 001 起按 GitHub Stars 降序排列。前两名偏向监测和热榜，最接近本站栏目组合的是第 015 名。

**建议先看三份。** [Awesome AI](015-awesome-ai.md) 与本站同用 Astro，最适合比较双语日报、深读与榜单怎样组织。[AIHOT](004-aihot.md) 给出了合并重复报道却保留后续进展的做法。[AI News Radar](009-ai-news-radar.md) 展示了如何让读者看到一条新闻的入选原因和其他来源。

- [横向对比](017-comparison.md) 将本站和 16 个产品放到同一张表里，按阅读场景对比取舍。
- [Daily AI 纵向评审](018-dailyai-review.md) 从导入到回访，给出本地数据、具体样本、改进顺序与验收方法。
- [官方文档与源码索引](019-sources.md) 收录 16 个主仓库及 2 个迁移关联仓库中的 242 份 Markdown 资料，另列 TrendRadar 22 页中文指南。按产品进入即可找到使用说明、架构、配置、提示词、接口和维护材料。
- 点击产品名可沿一个读者任务追到具体代码、数据、异常路径和回放样例。做功能时可直接从[架构选型与验收](017-comparison.md#design)进入。

## GitHub Stars 排名

| 排名 | 单品分析 | Stars | 关系 | 值得研究的问题 | GitHub 仓库 |
| ---: | --- | ---: | --- | --- | --- |
| 001 | [TrendRadar](001-trendradar.md) | 64,329 | 相邻 | 让关注的话题有新进展时主动找你 | [sansan0/TrendRadar](https://github.com/sansan0/TrendRadar) |
| 002 | [NewsNow](002-newsnow.md) | 22,722 | 相邻 | 在同一屏查看各来源此刻的热榜 | [newsnext/newsnow](https://github.com/newsnext/newsnow) |
| 003 | [Horizon](003-horizon.md) | 15,887 | 直接 | 为新闻、技术文章分别制定筛选和写作规则 | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) |
| 004 | [AIHOT](004-aihot.md) | 12,093 | 直接 | 把多家媒体的报道整理成可追踪的事件 | [KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) |
| 005 | [Daily arXiv AI Enhanced](005-daily-arxiv-ai-enhanced.md) | 3,055 | 垂直 | 从每日论文追踪到研究者与实验室 | [dw-dengwei/daily-arXiv-ai-enhanced](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced) |
| 006 | [Meridian](006-meridian.md) | 2,440 | 相邻 | 把多篇报道综合成有前因后果的简报 | [iliane5/meridian](https://github.com/iliane5/meridian) |
| 007 | [ClawFeed](007-clawfeed.md) | 2,437 | 直接 | 从定时简报进入个人收藏和深入阅读 | [kevinho/clawfeed](https://github.com/kevinho/clawfeed) |
| 008 | [AI Safety HOT](008-aisafetyhot.md) | 2,048 | 垂直 | 按研究方向连读新闻、事件和论文 | [wuyoscar/AISafetyHot](https://github.com/wuyoscar/AISafetyHot) |
| 009 | [AI News Radar](009-ai-news-radar.md) | 1,838 | 直接 | 同一条新闻可速览、查来源和核对入选理由 | [LearnPrompt/ai-news-radar](https://github.com/LearnPrompt/ai-news-radar) |
| 010 | [AI 资讯日报](010-cloudflare-ai-insight-daily.md) | 1,830 | 直接 | 区分内容生成、归档与展示的维护边界 | [justlovemaki/CloudFlare-AI-Insight-Daily](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily) |
| 011 | [AI Daily Digest](011-ai-daily-digest.md) | 1,659 | 相邻 | 将长博客筛成一份有推荐理由的技术阅读清单 | [vigorX777/ai-daily-digest](https://github.com/vigorX777/ai-daily-digest) |
| 012 | [Agents Radar](012-agents-radar.md) | 1,173 | 垂直 | 对照多个开发工具在一天内的实际变化 | [duanyytop/agents-radar](https://github.com/duanyytop/agents-radar) |
| 013 | [DailyBrief](013-dailybrief.md) | 395 | 相邻 | 把跨领域晨报做成一份便携的 HTML | [leiting-eric/DailyBrief](https://github.com/leiting-eric/DailyBrief) |
| 014 | [AI News Aggregator](014-ai-news-aggregator.md) | 356 | 直接 | 在译题缺失时保留可搜索的原题 | [SuYxh/ai-news-aggregator](https://github.com/SuYxh/ai-news-aggregator) |
| 015 | [Awesome AI](015-awesome-ai.md) | 228 | 直接 | 同一站点提供双语短报、周报、专题和模型比较 | [doocs/awesome-ai](https://github.com/doocs/awesome-ai) |
| 016 | [AI Daily](016-ai-daily.md) | 112 | 相邻 | 把需要立即读的消息和可以等到早晚报的内容分开 | [YeeKal/ai-daily](https://github.com/YeeKal/ai-daily) |

## 怎么选样和复核

1. **发现候选。** 通过 GitHub 仓库搜索和网页检索交叉查找。关键词包括 [AI 日报](https://github.com/search?q=AI+%E6%97%A5%E6%8A%A5+stars%3A%3E%3D100+fork%3Afalse+archived%3Afalse&type=repositories)、[AI news aggregator](https://github.com/search?q=AI+news+aggregator+stars%3A%3E%3D100+fork%3Afalse+archived%3Afalse&type=repositories)、[AI digest RSS](https://github.com/search?q=AI+digest+RSS+stars%3A%3E%3D100+fork%3Afalse+archived%3Afalse&type=repositories)、AI 资讯、AI 简报、AI 热榜、tech news RSS，并补查已知项目名。检索范围以 100 星以上、未归档、非 fork 的公开项目为主。
2. **确定边界。** 入选项目需要有可查阅的资讯产品或简报工作流。直接同类覆盖 AI 或科技资讯的筛选和持续阅读，垂直产品集中在论文、安全、开发工具，相邻工具提供通用监测、跨领域简报或其中某个环节。排除纯资源清单、纯采集库、个人工作汇报和无关行业应用。每个产品只选一个代表仓库，迁移项目不叠加 Stars。此表是样本排名，未覆盖 GitHub 全部检索结果。
3. **冻结排名。** 2026-12-12 08:27 UTC（洛杉矶 00:27）通过一次 [GitHub GraphQL](https://docs.github.com/en/graphql/reference/objects#repository) 查询读取全部仓库的 `nameWithOwner`、`stargazerCount`、归档和 fork 状态，以及默认分支的提交号。按整数排序，不使用缩写值。更新时按表内仓库重新查询，统一重排文件名和链接。当前仓库链接会反映实时变化，各单品页的证据链接固定到调研时的提交。
4. **核实功能。** 单品页将官方说明与固定版本的入口、处理函数、数据结构、界面或工作流交叉核对。标为示例、设计、建议的内容不计入已上线能力。未逐一部署竞品、调用付费模型或测试实际投递。AI Safety HOT 的公开仓库只能核验客户端和归档，AI 资讯日报的三个仓库按迁移边界分别列出。官网导航与目录口径见[资料索引](019-sources.md)。

## 开始设计前先看哪些差异

| 问题 | 从哪里开始 | 能避免的误判 |
| --- | --- | --- |
| 日报如何只留一条代表，又能看见后续 | [AIHOT](004-aihot.md)、[AI News Radar](009-ai-news-radar.md)、[Meridian](006-meridian.md) | 同一件事、同一产品和同一主题需要不同的分组规则 |
| 怎样生成简报并判断是否交齐 | [Horizon](003-horizon.md)、[AI Daily Digest](011-ai-daily-digest.md)、[AI 资讯日报](010-cloudflare-ai-insight-daily.md)、[DailyBrief](013-dailybrief.md) | 任务执行、内容生成、成功发布应分别检查 |
| 怎样比较产品与读懂排行 | [Agents Radar](012-agents-radar.md)、[Awesome AI](015-awesome-ai.md)、[Daily arXiv](005-daily-arxiv-ai-enhanced.md) | 活跃度、增长与能力分数不能互换 |
| 怎样做持续关注与通知 | [NewsNow](002-newsnow.md)、[TrendRadar](001-trendradar.md)、[AI Daily](016-ai-daily.md) | 刷新、首次看到和需要立即提醒是三个条件 |
| 读者回来后如何继续 | [ClawFeed](007-clawfeed.md)、[AI Safety HOT](008-aisafetyhot.md)、[AI News Aggregator](014-ai-news-aggregator.md) | 关注对象、单条收藏和语言偏好需要分别保存 |

本站回放使用本地 main 的 `3efeb3c`，与最初评审的 `edf83ee` 分开。现有全天精选、工具周报和收藏后续已经纳入[当前实现](018-dailyai-review.md)，改进建议以该版本为起点。
