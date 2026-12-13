# 010 · AI 资讯日报

[justlovemaki/CloudFlare-AI-Insight-Daily](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily) · **1,830 Stars** · 直接 · 2026-12-12

**区分内容生成、归档与展示的维护边界。** 运营者希望持续产出一份跨来源 AI 日刊，同时能单独替换生成服务或展示主题。这个项目的迁移记录很适合评估维护成本。

## 从材料到读者

1. **输入**　原仓库介绍的方案用 Cloudflare Workers 汇入行业动态、热门开源、论文及社交账号内容。调研按原仓库计星，同系列后端和前端不重复入榜。
2. **处理**　原流程由 Gemini 生成摘要。维护者说明后端已转向 [PrismFlowAgent](https://github.com/justlovemaki/PrismFlowAgent)，前端转向 [Hextra 站点](https://github.com/justlovemaki/Hextra-AI-Insight-Daily)。旧仓库单独部署能否复现现站，需要另行验证。
3. **交付**　旧构建文件保留手动触发和历史整理步骤，其中的定时配置已注释。不能用 README 对每日出刊的描述推断这条工作流仍按日运行。

## 同一份日报的三个代码边界

| 要改的功能 | 对应代码 | 可以确认的交接 |
| --- | --- | --- |
| 旧版抓取、生成与审稿 | [扩展指南](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily/blob/287cde1f1614e90e6c2f5e39ce6621dd9f7b8d83/docs/EXTENDING.md)、[生成处理器](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily/blob/287cde1f1614e90e6c2f5e39ce6621dd9f7b8d83/src/handlers/genAIContent.js#L135-L297) | Worker 接收表单，等待各来源任务返回，再流式调用模型。可以单独检查原材料和生成结果 |
| 旧版文章与播客归档 | [GitHub 写入](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily/blob/287cde1f1614e90e6c2f5e39ce6621dd9f7b8d83/src/handlers/commitToGitHub.js#L12-L43) | 日报写 daily，播客稿写 podcast，按日期构造路径，先查已有 SHA，再逐文件创建或更新，分别记录成败。播客脚本还需要制作音频 |
| 新版选稿与发布 | [PrismFlowAgent 指南](https://github.com/justlovemaki/PrismFlowAgent/blob/fb65a6be22b19b713343135413c95e2b0ee787f2/README.md)、[插件约定](https://github.com/justlovemaki/PrismFlowAgent/blob/fb65a6be22b19b713343135413c95e2b0ee787f2/PLUGINS.md)、[GitHub 发布器](https://github.com/justlovemaki/PrismFlowAgent/blob/fb65a6be22b19b713343135413c95e2b0ee787f2/src/plugins/builtin/publishers/github/GitHubPublisher.ts) | 可配置仓库、分支与目录，系统另有[发布回执类型](https://github.com/justlovemaki/PrismFlowAgent/blob/fb65a6be22b19b713343135413c95e2b0ee787f2/src/core/publishing/PublicationReceipt.ts)记录目标、条数、截断、摘要值和内容 ID |
| 新版页面 | [站点配置](https://github.com/justlovemaki/Hextra-AI-Insight-Daily/blob/d5334bedfbfb65b15d5063ab96d1fbf3220ad20e/hugo.yaml)、[构建命令](https://github.com/justlovemaki/Hextra-AI-Insight-Daily/blob/d5334bedfbfb65b15d5063ab96d1fbf3220ad20e/netlify.toml#L1-L7) | Hugo 读取内容与主题配置，压缩构建到 public。可从[中文归档入口](https://github.com/justlovemaki/Hextra-AI-Insight-Daily/blob/d5334bedfbfb65b15d5063ab96d1fbf3220ad20e/content/cn/blog/_index.md)追踪内容组织 |

[旧版部署文档](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily/blob/287cde1f1614e90e6c2f5e39ce6621dd9f7b8d83/docs/DEPLOYMENT.md)仍适合研究原 Worker。[前端介绍](https://github.com/justlovemaki/Hextra-AI-Insight-Daily/blob/d5334bedfbfb65b15d5063ab96d1fbf3220ad20e/README.md#L9-L18)仍提旧后端，原项目的迁移公告指向 PrismFlowAgent。本次分仓核对各自能力，无法凭这些文件确定生产环境具体由哪个计划任务向哪个分支写入。

**一次补发怎么验。** 同日修正一条新闻，先核对目标路径和内容摘要值是否变化，再看日报和播客稿各自结果，最后打开成品核对新文字。相同内容重复执行可以标 unchanged。本站可用“批次 ID、输入摘要值、条目数、各出口版本”记录这次交接。

## 与 Daily AI 的异同

两者都有每日内容和静态发布。该项目经历生成端与前端分仓，Daily AI 已有独立的 Markdown 输入规范，同一个仓库还负责产品登记、展示和 GitHub 版导出。

## 可借鉴的做法

**为每天的成品建立交接检查。** 给每次导入记录批次、时段、条目数和双语覆盖数。即使页面构建成功，也单独检查当天预期批次是否交齐，避免把旧内容的重新部署当成今日更新。

## 核验依据

[官方文档目录](019-sources.md#p010) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily/tree/287cde1f1614e90e6c2f5e39ce6621dd9f7b8d83)

[项目说明 L1-16](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily/blob/287cde1f1614e90e6c2f5e39ce6621dd9f7b8d83/README.md#L1-L16) · [原仓库触发方式与归档](https://github.com/justlovemaki/CloudFlare-AI-Insight-Daily/blob/287cde1f1614e90e6c2f5e39ce6621dd9f7b8d83/.github/workflows/build-daily-book.yml#L1-L30)

---

← [AI News Radar](009-ai-news-radar.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AI Daily Digest](011-ai-daily-digest.md) →
