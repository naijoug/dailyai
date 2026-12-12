# 006 · Meridian

[iliane5/meridian](https://github.com/iliane5/meridian) · **2,440 Stars** · 相邻 · 2026-12-12

**把多篇报道综合成有前因后果的简报。** 没有时间通读多家媒体的读者，希望在简报里看到事件背景、可能影响，以及与昨天相比有哪些改变。

## 从材料到读者

1. **输入**　Workers 抓取 RSS 元数据，后续提取文章文本并用 Gemini 分析相关性和内容结构。后端涉及数据库与单独的机器学习服务。
2. **处理**　先将文章转成向量，再降维和聚类，先分析文章、再分析同组材料。简报目标包括延续既有议题，聚类本身不能证明多条材料是同一事实。
3. **交付**　Nuxt 前端承载简报。项目进度明确写着成稿尚需手动运行 Python 笔记本，自动生成和邮件分发应按计划项理解。

## 与 Daily AI 的异同

两者都有日摘要。Meridian 以一组报道为综合分析的输入，Daily AI 在同日批次中选一份已有摘要，原条目更容易逐条回看，但头部不一定代表全日。

## 可借鉴的做法

**按事件写出相对前期的变化。** 用已关联到产品的材料先做人工小样，写一行“上次是什么、这次改了什么”，每个判断带回链。统计同产品不同事项被混写的次数，再决定是否引入聚类服务。

## 核验依据

[项目说明 L25-31](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/README.md#L25-L31) · [项目说明 L59-89](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/README.md#L59-L89) · [后端部署工作流](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/.github/workflows/deploy-services.yaml#L1-L57)

---

← [Daily arXiv AI Enhanced](005-daily-arxiv-ai-enhanced.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [ClawFeed](007-clawfeed.md) →
