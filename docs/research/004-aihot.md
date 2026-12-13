# 004 · AIHOT

[KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) · **12,093 Stars** · 直接 · 2026-12-12

**把多家媒体的报道整理成可追踪的事件。** 读者看到十条同款模型报道时，最需要知道首发来源、其他证据，以及今天是否真的发生了新变化。

## 从材料到读者

1. **输入**　默认附带示例信源，可接 RSS、网页、JSON、X 和外部工具。线上完整信源、运营数据、模型榜及 Codex 重置监控等不随这个引擎发布。
2. **处理**　先做内容去重和预筛，再独立评分两次，用信源级别决定门槛。将同次发生的报道合在一起，将后续进展接到同一事件。热度按独立参与者计数并随时间衰减。
3. **交付**　网页能展开其他报道。订阅和 API 选出代表报道，日报只在有进展时跟进，周报和月报从日报汇编。还有本机收藏与人工校正入口。

## 跟着一条发布走过四个页面

假设周一厂商发公告，两家媒体转述，周三正式开放使用，周末一篇盘点同时提及三款工具。按[关系定义](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/grouping.md#L1-L18)，可以这样验收。

| 输入 | 后台应保留的关系 | 读者应能看到 |
| --- | --- | --- |
| 公告与两篇转述 | SAME_OCCURRENCE，共用一次事实 | 精选用一个代表入口，详情可核对不同出处 |
| 周三开放 | SAME_STORY，同一事件新增事实 | [后续组件](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/apps/web/app/features/item/StoryFollowups.tsx)可沿事件继续阅读 |
| 同厂商另一款产品改价 | UNRELATED，另起事项 | 同一主体下仍可独立出现 |
| 周末盘点 | ROUNDUP，多主题材料 | 不用这篇盘点把三款工具的发布串成同一件事 |

### 技术架构与关键取舍

1. [架构说明](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/architecture.md#L1-L29)将 Fastify API、React Router 服务端渲染和后台任务分开。[Worker 入口](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/apps/worker/src/main.ts)注册采集、内容、事件、发布和通知任务。模型工作在后台完成，访问页面读取已有结果。自建前要区分[可定制行业配置](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/customize.md)和[部署依赖](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/deploy.md)。
2. [选文规则](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/selection.md)把缺证据、相关性不足、分数不足和归组重复分开处理。普通文章仅有标题时先等正文或摘要。[门槛计算](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/packages/backend/src/editorial/analyze.ts#L74-L93)取来源层级和类别下限中的较高值。假设门槛 80，两次 78、82 恰好达线，仍要判断有没有重复信息。[归组实现](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/packages/backend/src/events/group.ts#L925-L956)还会检查与核心事实的兼容性，冲突时可在原事件中另建事实。
3. [代表选择](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/packages/backend/src/publication/representative.ts)优先 T1，再区分与主体吻合的机构、个人等，再比较全文、分数、较早时间和 ID。官方公告并非无条件置顶。[热榜](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/packages/backend/src/events/hot.ts)用原始时间划定 48 小时窗口，同一参与者在窗口内只算一次，半衰期 24 小时。上期数据落后时支持 unknown，避免凭空显示涨幅。

**上线前最值得复用的测试。** 对照[关系标注](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/industry/relation-gold.example.jsonl)检查错合并与漏合并，再按[综述评测说明](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/story-digest-evaluation.md)对同一组材料比较两版文字。前一步出错时，先修事实归属，重写摘要无法找回被吞掉的进展。

[公开范围判断](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/packages/backend/src/publication/scope.ts#L14-L45)区分列表、浏览和事件证据。浏览全部动态仍受分数下限影响，搜索可以找到更多具备列出资格的内容，读者能搜到的材料未必能在默认信息流中看到。

[公开接口定义](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/site/public/openapi-v1.json)可以用来对照机器读取的字段。[信源规则](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/sources.md)解释原文日期与补抓时间，补入旧文时要同时检查热门榜与日报是否误把它当成今天发生的事。

## 与 Daily AI 的异同

两边都有 AI 快讯、检索、收藏和订阅。AIHOT 能回答“这次发布有几份证据”，Daily AI 的产品时间线能回答“这个产品历次发生过什么”。同一产品可能同时有定价和版本两件事。

## 可借鉴的做法

**折叠重复报道，独立保留进展。** 在已有事件分组上标清同次报道与后续变化。能核实发布主体时优先链接公告，保留每个来源的独立链接与收藏。用同日两次无关发布测试误合并，用跨日转载测试漏合并。

## 核验依据

[官方文档目录](019-sources.md#p004) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/KKKKhazix/AIHOT/tree/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9)

[项目说明 L51-76](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/README.md#L51-L76) · [项目说明 L85-98](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/README.md#L85-L98) · [评分、事件归组与代表报道](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/selection.md#L3-L12)

---

← [Horizon](003-horizon.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [Daily arXiv AI Enhanced](005-daily-arxiv-ai-enhanced.md) →
