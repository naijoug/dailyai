# 003 · Horizon

[Thysrael/Horizon](https://github.com/Thysrael/Horizon) · **15,887 Stars** · 直接 · 2026-12-12

**为新闻、技术文章分别制定筛选和写作规则。** 希望同时跟进新模型和技术教程的开发者，需要知道前者影响谁、后者解决什么问题。一套统一摘要常常遗漏其中一类信息。

## 从材料到读者

1. **输入**　汇集 RSS、Hacker News、Reddit、X、GitHub 发布等，并可带入社区评论。可指定来源使用某套编辑规则，也能让模型选择。
2. **处理**　新闻侧重事件和影响，工程文章侧重背景、解法与收获。每类有自己的评分标准和门槛，还可限制整期长度与单类占比，合并重复故事。
3. **交付**　生成中英文 Markdown，支持 Pages、邮件和微信等出口。仓库提供的每日 Actions 文件后缀是 .disabled，采用模板时需要启用和配置。

## 一条材料怎样拿到合适的版面

[采集说明](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/docs/scrapers.md)和[正文提取](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/docs/extractors.md)解决“取回来什么”。[编辑配置](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/docs/profiles.md)解决“用哪种标准读”。维护者可对照两套实际提示词看差别。

| 操作 | 新模型公告 | 工程实践文章 |
| --- | --- | --- |
| 评价价值 | [新闻评估](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/profiles/tech-news/analysis.md)关注事件的重要程度 | [博客评估](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/profiles/tech-blog/analysis.md)考察技术内容是否有实质收获 |
| 写成简报 | [新闻扩写](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/profiles/tech-news/enrichment.md)补上下文与影响 | [博客扩写](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/profiles/tech-blog/enrichment.md)说明问题与解决办法 |
| 控制篇幅 | 可限制新闻占比 | 可给教程独立配额，仍受整期上限约束 |

### 从配置到成稿

- [配置加载器](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/src/processing/profiles.py#L87-L184)读入各套提示词并校验引用。[编排器](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/src/orchestrator.py#L801-L875)先按评分筛选，再按 profile 分桶做可选的主题去重。两个写作类型各留一篇同主题文章是可能的。
- [门槛与配额](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/src/orchestrator.py#L925-L981)可分别调整。关闭分数门槛仍可排序，类别重复归组时先配置的组优先。[评分说明](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/docs/scoring.md)里的 20 条总量、AI 类 5 条是示例，组上限不保证一定选满。
- [主流程](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/src/orchestrator.py#L304-L354)先选后扩写，扩写全部失败会中止相应流程。分块允许使用的工具受配置约束，按语言生成标题、段落和引用，最后由渲染器组装。这使同批素材可以单独检查评分、引用与译文。另有 [MCP 集成](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/src/mcp/integration.md)和 [Agent 使用说明](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/docs/agent-skill.md)。

**编辑回放。** 同一天出现模型发布、转载、实测教程。先在新闻组去掉转载，再让教程凭复现价值入选。比较“只按总分截断”和“按类型限额”两版，记录读者能否同时找到上线范围和实际用法。

[官方配置站](https://thysrael.github.io/Horizon/configuration)提供部署参数。[HorizonHub 设计稿](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/docs/horizon-hub-design.md)另提出按实际使用数据推荐来源，这项设想不计入本页已实现的简报流程。

## 与 Daily AI 的异同

与 Daily AI 都能交付双语静态简报。Horizon 决定原始材料怎样入选、怎样写，Daily AI 接收已经写好的条目，再连接原文、产品和阅读进度。两套 Markdown 格式仍需映射。

## 可借鉴的做法

**按内容类型决定摘要结构。** 先抽十条产品新闻和十条技巧，分别要求写出“变化与影响”和“前提与步骤”。仍用现有双语条目格式，比较读者能否直接回答这两类问题。

## 核验依据

[官方文档目录](019-sources.md#p003) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/Thysrael/Horizon/tree/95d29a89cb5b988e5df5e39f5a3321dc57c4d290)

[项目说明 L82-111](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/README.md#L82-L111) · [项目说明 L307-334](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/README.md#L307-L334) · [定时生成与发布模板](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/.github/workflows/daily-summary.yml.disabled#L1-L54)

---

← [NewsNow](002-newsnow.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AIHOT](004-aihot.md) →
