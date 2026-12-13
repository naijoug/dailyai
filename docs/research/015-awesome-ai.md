# 015 · Awesome AI

[doocs/awesome-ai](https://github.com/doocs/awesome-ai) · **228 Stars** · 直接 · 2026-12-12

**同一站点提供双语短报、周报、专题和模型比较。** 这是本样本中与 Daily AI 栏目组合最接近的项目。读者既要快速了解 AI 新闻，也要按任务挑工具、看模型表现。

## 从材料到读者

1. **输入**　Astro 把日报、周报、英文内容、专题、工具和模型拆成独立集合。公开结构可以验证出版物怎样组织，无法仅凭它还原采集和打分流程。
2. **处理**　项目说明把每期日报限制在三至五条，并规划定期周报。工具按使用领域分类，模型再分综合、代码、推理、多模态。模型集合记录来源、基准与更新日期。
3. **交付**　首页分别读取最新一期日报、周报和专题，并列出近期内容。读者错过几天后可以直接补读周报，再按需求进入专题。

## 周末补读怎样连接到选型

读者从首页进入最新周报，用搜索找某项发布的日报或专题，再进入能力榜核对基准。以[第 23 周](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/content/weekly/2026-w23.md)、[6 月 2 日中文日报](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/content/daily/2026-06-02.md)和[同日英文稿](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/content/en/daily/2026-06-02.md)为例，三份稿件各有标题、日期和正文。核对双语可以按日期找成对文件，直接按正文序号互跳还需要额外的逐条关系。

### Astro 构建时做了哪些选择

- **入口与语言。** [编辑约定](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/AGENTS.md#L7-L59)要求双语同步。[英文首页](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/pages/en/index.astro#L9-L33)从 en 集合按 daily、weekly、topics 路径拆分并按日期字符串倒序。[中文首页](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/pages/index.astro#L9-L50)读各自集合。新增一种刊期要同时考虑目录、日期格式和导航。
- **卡片和搜索。** [内容辅助函数](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/lib/content.ts#L1-L48)从正文提要、按关键词匹配最多四个标签，未命中回退 AI。[中文搜索](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/pages/search.astro#L6-L42)构建时读取日报、周报和专题，去掉部分 Markdown 语法，保留标题、日期、标签与跳转地址。工具和模型应另看[榜单入口](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/pages/ai/index.astro)。
- **榜单。** [代码能力样本](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/content/models/coding.md#L1-L11)写明 SWE-bench Bash-Only、来源和 2026-05-23 更新日期。[模型路由](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/pages/ai/models/%5Bslug%5D.astro)负责独立展示。auto_updated 是内容字段，仅凭它不能确认上次成功刷新时间或抓分方法。

**验收例。** 当周新闻提到新模型，代码榜仍停留在旧日期。周报里应该保留新闻和旧榜的各自时间，缺测时标“暂无该版本结果”。本站可用产品 ID 连接周报、访谈和榜单快照，避免从一篇长文自动推断版本排名。

## 与 Daily AI 的异同

两边都采用 Astro，覆盖双语资讯、工具与模型。Awesome AI 把阅读周期和能力榜作为主要入口，Daily AI 逐条附译文，产品详情则串联快讯、排名与访谈。两者可以互补。

## 可借鉴的做法

**让高频读者与周末补读者各有入口。** 在日期列表上方试放“本周三件变化”，每件都指向产品、原始条目和一条可选深读。只引用有日期的榜单，避免把不同时间的名次当作同日横评。

## 核验依据

[官方文档目录](019-sources.md#p015) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/doocs/awesome-ai/tree/be1eee2e99dbafdf584339c1563ebfbb29007342)

[项目说明 L7-16](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/README.md#L7-L16) · [项目说明 L34-43](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/README.md#L34-L43) · [六类内容集合](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/content/config.ts#L1-L70) · [首页的最新与近期内容](https://github.com/doocs/awesome-ai/blob/be1eee2e99dbafdf584339c1563ebfbb29007342/src/pages/index.astro#L9-L50)

---

← [AI News Aggregator](014-ai-news-aggregator.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AI Daily](016-ai-daily.md) →
