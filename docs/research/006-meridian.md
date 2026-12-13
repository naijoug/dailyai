# 006 · Meridian

[iliane5/meridian](https://github.com/iliane5/meridian) · **2,440 Stars** · 相邻 · 2026-12-12

**把多篇报道综合成有前因后果的简报。** 没有时间通读多家媒体的读者，希望在简报里看到事件背景、可能影响，以及与昨天相比有哪些改变。

## 从材料到读者

1. **输入**　Workers 抓取 RSS 元数据，后续提取文章文本并用 Gemini 生成标准化文章描述。后端涉及数据库与单独的机器学习服务。
2. **处理**　先将文章转成向量，再降维和聚类，先分析文章、再分析同组材料。简报目标包括延续既有议题，聚类本身不能证明多条材料是同一事实。
3. **交付**　Nuxt 前端承载简报。项目进度明确写着成稿尚需手动运行 Python 笔记本，自动生成和邮件分发应按计划项理解。

## 从几十篇原文到一篇简报

读者可以在 [Nuxt 历史页](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/frontend/src/pages/briefs/index.vue)选一期，也能从[最新入口](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/frontend/src/pages/briefs/latest.vue)进入[按 slug 定位的正文](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/frontend/src/pages/briefs/%5Bslug%5D.vue)。维护者要分别回答“原文是否入库”“是否可参与分析”“简报是否已经成稿”。

### 哪些步骤能自动走完

| 边界 | 源码中的交接 | 失败或限制 |
| --- | --- | --- |
| 每个信源 → 候选 | [Durable Object](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/backend/src/durable_objects/dataSourceIngestorDO.ts#L315-L532)先排下一次 alarm，抓 RSS，原始条目写 R2，新入库的 ID 送队列 | [PostgreSQL 表](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/packages/database/src/schema.ts#L60-L119)约束原文 URL 和源内条目标识，重复抓取与语义聚类分开 |
| 队列 → 正文 | [Worker](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/backend/src/index.ts#L37-L93)按 96 个 ID 切块触发 Workflow，创建失败整批延迟重试 | [处理器](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/backend/src/workflows/processIngestedItem.workflow.ts#L72-L145)只选 48 小时内、未处理且无失败原因的候选，PDF 有跳过状态 |
| 正文 → 可比较的文章 | [Gemini 生成文章表述](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/backend/src/workflows/processIngestedItem.workflow.ts#L213-L262)，调用独立的 [Python 向量服务](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/services/meridian-ml-service/src/meridian_ml_service/main.py#L21-L53) | 数据表保留向量文本和 384 维向量。相近文章仍需核对时间、主体与动作 |
| 文章组 → 出版物 | [项目设计](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/README.md#L33-L89)描述 UMAP 降维、HDBSCAN 聚类、分组分析与综合，[报告路由](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/backend/src/routers/reports.router.ts)处理成稿 | 最后一段依赖手动笔记本。向量接口成功不能当成今天已经出刊 |

[后端说明](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/backend/README.MD)中的 SourceScraperDO 和 ProcessArticles 在这版入口实际导出为 DataSourceIngestorDO 与 ProcessIngestedItemWorkflow，排查任务时应按后两者查找。说明中还写了 generateObject 和结构化分析结果，[当前工作流](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/backend/src/workflows/processIngestedItem.workflow.ts#L222-L259)使用 generateText，按[提示词](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/apps/backend/src/prompts/articleRepresentation.prompt.ts#L1-L14)生成主题、地域、实体等文本，再保存 embedding_text 与向量。下游若想按实体做精确筛选，不能假定已有逐字段校验的对象。

**适用判断。** 若只有两条显式相关的公告，直接并排写出版本变化更便于核查。多家媒体持续跟进同一议题时，再比较聚类节省的人工时间和纠正误分组的时间。

## 与 Daily AI 的异同

两者都有日摘要。Meridian 以一组报道为综合分析的输入，Daily AI 用全天精选的前三条标题组装摘要，没有精选时才回退到批次摘要等材料。后者能逐条回看，前者更适合解释因果和背景。

## 可借鉴的做法

**按事件写出相对前期的变化。** 用已关联到产品的材料先做人工小样，写一行“上次是什么、这次改了什么”，每个判断带回链。统计同产品不同事项被混写的次数，再决定是否引入聚类服务。

## 核验依据

[官方文档目录](019-sources.md#p006) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/iliane5/meridian/tree/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306)

[项目说明 L25-31](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/README.md#L25-L31) · [项目说明 L59-89](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/README.md#L59-L89) · [后端部署工作流](https://github.com/iliane5/meridian/blob/efdaa7c1d1f1bfc93d6e6ff386085719d21ff306/.github/workflows/deploy-services.yaml#L1-L57)

---

← [Daily arXiv AI Enhanced](005-daily-arxiv-ai-enhanced.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [ClawFeed](007-clawfeed.md) →
