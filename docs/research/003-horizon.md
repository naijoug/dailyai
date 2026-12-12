# 003 · Horizon

[Thysrael/Horizon](https://github.com/Thysrael/Horizon) · **15,887 Stars** · 直接 · 2026-12-12

**为新闻、技术文章分别制定筛选和写作规则。** 希望同时跟进新模型和技术教程的开发者，需要知道前者影响谁、后者解决什么问题。一套统一摘要常常遗漏其中一类信息。

## 从材料到读者

1. **输入**　汇集 RSS、Hacker News、Reddit、X、GitHub 发布等，并可带入社区评论。可指定来源使用某套编辑规则，也能让模型选择。
2. **处理**　新闻侧重事件和影响，工程文章侧重背景、解法与收获。每类有自己的评分标准和门槛，还可限制整期长度与单类占比，合并重复故事。
3. **交付**　生成中英文 Markdown，支持 Pages、邮件和微信等出口。仓库提供的每日 Actions 文件后缀是 .disabled，采用模板时需要启用和配置。

## 与 Daily AI 的异同

与 Daily AI 都能交付双语静态简报。Horizon 决定原始材料怎样入选、怎样写，Daily AI 接收已经写好的条目，再连接原文、产品和阅读进度。两套 Markdown 格式仍需映射。

## 可借鉴的做法

**按内容类型决定摘要结构。** 先抽十条产品新闻和十条技巧，分别要求写出“变化与影响”和“前提与步骤”。仍用现有双语条目格式，比较读者能否直接回答这两类问题。

## 核验依据

[项目说明 L82-111](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/README.md#L82-L111) · [项目说明 L307-334](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/README.md#L307-L334) · [定时生成与发布模板](https://github.com/Thysrael/Horizon/blob/95d29a89cb5b988e5df5e39f5a3321dc57c4d290/.github/workflows/daily-summary.yml.disabled#L1-L54)

---

← [NewsNow](002-newsnow.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AIHOT](004-aihot.md) →
