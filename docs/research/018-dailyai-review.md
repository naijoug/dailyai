# Daily AI 纵向评审 · 从日报到产品追踪

[产品清单](README.md) · [竞品架构与选型](017-comparison.md#design) · [官方资料](019-sources.md)

2026-12-12 在本地 main 的 `3efeb3c` 回放。上一版基于 `edf83ee`，可在[原评审](https://github.com/naijoug/dailyai/blob/2b98102bb585fab98b615d5cd944e4515f04db3d/docs/research/018-dailyai-review.md)查看当时的 946 条样本、说明差异与试验建议。此后[功能提交](https://github.com/naijoug/dailyai/commit/16e515a5b62912831b68323c62140f01f881ca64)已加入全天精选、事件关联、工具周报和收藏后续。本页重测这些路径，未调查实际读者，也未检查站外采集器与生产服务。

**建议先解决“这条与我看过的究竟有什么关系”。** 现有索引可以找到同产品的新材料。要称为“这件事的后续”，还需要明确的前后关系。周报同样需要区分“媒体在讨论”和“厂商已交付”。

## 1. 历史数据能回答什么

| 观察对象 | 本地结果 | 统计口径与含义 |
| --- | --- | --- |
| [快讯](../../src/content/posts) | 233 批，2,227 条 | X AI 124 批、科技 109 批，63 个北京时间日期，60 天多批次，最后日期为 12 月 12 日 |
| 语言与评分 | 2,227 条紧邻译文标记，950 条至少四星 | 四星 827、五星 123，高分占 42.7%。标记齐全不代表译文准确，分数为上游值 |
| 来源 | 2,200 条解析到链接 | 27 条未解析到链接，其中 6 条至少四星。无链接的高分条目不会进入精选 |
| 日期与摘要 | 51 天有不同的非空中文批次摘要 | 全日累计选出 302 条。60 天选满五条，10 月 13 日两条，10 月 10、11 日为零。59 天原稿含两栏，这 59 天的精选都覆盖两栏 |
| 事件 | 按日出现 4 组多条记录 | 每组两条，分别是 Genie 4、HackerTube、LoopForge、GLM-5.4。其中两组有人工指定 ID。未建立人工重复集，无法据此估算准确率或召回率 |
| 显式产品引用 | 760 条快讯，含 121 条精选 | 按 itemsOf 返回的 productIds 非空计，占全部快讯约 34.1%，占精选约 40.1%。剩余条目可能与产品无关，不能一概算成漏标 |
| [产品](../../src/content/products)与[排名快照](../../src/data/snapshots) | 495 个产品，34 个 rankings 非空，260 份快照 | 产品按 JSON 文件计数。另有 [124 份访谈和播客](../../src/content/interviews)、[11 篇文章](../../src/content/articles)，均未计入快讯 |

## 2. 一条快讯如何走到各个出口

```mermaid
flowchart TD
    A["站外采集与双语稿"] --> B["预检与导入"]
    B --> C["快讯 Markdown 与产品引用"]
    C --> D["解析条目、规范来源、识别版本"]
    D --> E["事件分组与全天精选"]
    E --> F["日页、RSS、GitHub 日刊"]
    D --> G["ISO 周与工具比较"]
    D --> H["公开更新索引"]
    I["关联产品的访谈"] --> H
    H --> J["浏览器本机匹配"]
    K["个人收藏与收藏时间"] --> J
    D --> L["采集用公开历史"]
```

| 环节 | 当前实现 | 改功能时应保留的行为 |
| --- | --- | --- |
| 回读与导入 | [历史生成器](../../src/lib/bot-context.mjs)默认七个北京时间日期，最近 150 条，包含各栏最后批次、截断和过期标志。[预检](../../scripts/check-digest.mjs)通过后可写入 | 只取指定时点之前的批次。新流程同 ID 同内容返回 unchanged、冲突拒写。[旧导入](../../scripts/import.mjs)仍可覆盖，复核前不要重排历史 |
| 身份与语言 | [解析](../../src/lib/briefing.mjs)和[渲染](../../src/plugins/rehype-items.mjs)用批次 ID 加正文序号。[语言切换](../../src/lib/bilang.ts)决定主文与折叠译文 | 新分组只引用原 ID。切换语言、收起其他来源或更换代表，深链、个人评分和已读仍指向原条 |
| 分组与排序 | [来源与事件](../../src/lib/briefing.mjs)统一 X 状态链接、清理跟踪参数。特定公告按日期、链接、版本组键，其他情况使用主帖、深链接与标题或原 ID。reviewed 可手工指定关系 | 同一产品不能自动合并。排序依次比较评分、直接来源标记、时间和 ID。direct 是规则匹配，不证明账号代表厂商 |
| 组版与发布 | [按日汇总](../../src/lib/days.ts)先取两栏各自达标代表，再补到五条。摘要取前三个标题。[日页](../../src/pages/day/%5Bdate%5D.astro)、[RSS](../../src/pages/rss.xml.js)、[Markdown](../../scripts/export-md.mjs)共用精选逻辑 | 没有精选时日页显示摘要，RSS 使用栏目标题等信息，访谈另有独立订阅项。不要要求空日所有出口文案逐字相同 |
| 周报 | [周汇总](../../src/lib/weeks.ts)按周调用 comparisons，取有链接、显式关联“编程/Agent”类产品的事件，每组归给找到的第一个合格产品，最多三款 | 工具入围按可用事件数等排序。标题分类来自关键词，发布状态仍需查原文。周内条数不等于版本发布次数 |
| 回访与隐私 | [产品页](../../src/lib/products.ts)可按域名和名称补找材料。[更新索引](../../src/pages/updates.json.js)只列显式关联快讯与关联访谈。[收藏页](../../src/pages/favorites.astro)在浏览器调用[匹配函数](../../src/lib/followups.mjs) | 时间必须晚于收藏，排除原事件，按事件去重，默认最多三条。[本机状态](../../src/lib/store.ts)和[可选 Gist 同步](../../src/lib/github-sync.ts)独立于公共索引 |

## 3. 用真实材料验收下一版

### 日页能否解释为什么选中这条

[11 月 4 日整页](../../daily/2026/11/2026-11-04.md)有 38 条快讯。全天精选回放得到上午 X 第 1 条、上午科技第 5 条、晚间 X 第 1 和第 5 条、上午 X 第 2 条。两栏、两个时段都出现。当前规则保证有合格代表的栏目优先获得席位，没有强制时段配额。

**下一步**　在精选旁展示可从现有数据复算的原因，例如“科技栏最高分”“另有一篇关联材料”。参考 [Horizon](003-horizon.md) 和 [AI News Radar](009-ai-news-radar.md)。验收时每项理由都能由原条目或分组结果还原，无外链日期仍能浏览原稿。

### 转述、另一个视角和进展如何区分

[10 月 29 日 v2](../../src/content/posts/x-ai-2026-10-29-1315.md)和[次日 v2.1](../../src/content/posts/x-ai-2026-10-30-2115.md)虽然指向同一个仓库，后者新增评论能力。代码给了两个事件 ID 和一条 previousId。[科技栏目介绍 HackerTube](../../src/content/posts/tech-2026-11-01-0923.md)与 [X 栏目拆解](../../src/content/posts/x-ai-2026-11-01-2115.md)共用事件 ID，后一条标为 perspective。两例都由人工表指定，不能当成自动识别效果。

**下一步**　参考 [AIHOT](004-aihot.md) 将订正记录移到可校验的数据文件。保存成员 ID、关系、前序、依据链接和简短理由。回放以上两组，再留出未写入规则的跨栏目样本做盲评。分别记录错合并、漏合并、遗漏进展。删改分组后所有原始锚点必须可用。

### 收藏和周报能否区分相关材料与实际交付

第 50 周在这份快照中尚未结束。工具比较列出 Claude Code 4 件、Antigravity 3 件、Codex 2 件。[12 月 10 日 X 第 7 条](../../src/content/posts/x-ai-2026-12-10-1100.md)讨论审批策略，[次日 X 第 7 条](../../src/content/posts/x-ai-2026-12-11-1100.md)讲配置。前者入库后、后者入库前收藏第一条，可以把配置说明作为同产品相关阅读。没有明确前后引用时，不能声称又发布了一版。

**下一步**　借鉴 [ClawFeed](007-clawfeed.md) 和 [Agents Radar](012-agents-radar.md)，给收藏结果区分“明确后续”和“同产品阅读”，周报增加发布凭证。对同一条分别在后续材料前、后收藏，后者不得再显示已经存在的内容。仅凭标题出现“发布”不能进入已交付统计。

## 4. 怎样复核

在仓库根目录运行 `npm run check:briefing`。本次通过，覆盖 [历史回放与隔离导入](../../scripts/briefing.check.mjs)。下列只读片段可复算核心分母、覆盖情况和四个分组，不会重新导出日刊。

```sh
node --input-type=module <<'JS'
import { readPosts } from './scripts/lib/read-posts.mjs'
import { itemsOf, eventsOf, dailyBrief } from './src/lib/briefing.mjs'
const posts = readPosts('src/content/posts')
const items = posts.flatMap(itemsOf)
const days = Object.values(Object.groupBy(items, x => x.day))
const picks = days.flatMap(rows => dailyBrief(rows).picks)
const tagged = rows => rows.filter(x => x.productIds.length).length
console.log(posts.length, items.length, days.length, picks.length, tagged(items), tagged(picks))
console.log(days.flatMap(eventsOf).filter(x => x.related.length)
  .map(x => [x.id, ...x.related.map(y => y.id)]))
JS
```
