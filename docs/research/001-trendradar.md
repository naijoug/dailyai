# 001 · TrendRadar

[sansan0/TrendRadar](https://github.com/sansan0/TrendRadar) · **64,329 Stars** · 相邻 · 2026-12-12

**让关注的话题有新进展时主动找你。** 值班编辑希望知道哪些消息刚登榜、哪些在持续升温，避免每次刷新都从头读榜单。

## 从材料到读者

1. **输入**　把知乎、微博等热榜与订阅源合并监控。主动联网搜索的结果单独展示，可以补充尚未登榜的内容。
2. **处理**　关键词是配置里的默认方式。切换到 AI 后，系统从兴趣描述生成标签，再按相关度筛选。热度侧另记首末出现时间、频次和不同平台名次。
3. **交付**　当日汇总适合交接班，当前榜单回答此刻谁在榜上，增量模式只发新内容。三者对重复出现的处理不同。

## 一条热榜怎样变成一次提醒

| 编辑想知道什么 | 看哪份结果 | 如何读数字 |
| --- | --- | --- |
| 现在还在榜吗 | 当前榜单 | 离榜后仍可能出现在全天汇总 |
| 今天持续了多久 | 全天汇总与排名轨迹 | 首末出现之间可能断档，抓取次数受采样间隔影响 |
| 这轮值得打扰我吗 | 增量与时段配置 | 标题新出现、兴趣命中、允许推送是三次判断 |

### 数据流与运行条件

1. [Python 入口](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/trendradar/__main__.py#L33-L53)定义三种报告策略。[调度器](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/trendradar/core/scheduler.py#L107-L182)按时段合并默认值，分析、搜索和推送可以各自限制为一次。按日期、时段、动作[记录执行](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/trendradar/core/scheduler.py#L298-L326)，所以白天持续采集、晚上只发一次可以共存。
2. [SQLite 写入](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/trendradar/storage/sqlite_mixin.py#L163-L249)用平台与规范化 URL 查找旧记录。重现时追加 rank_history，改标题时另写 title_changes，缺 URL 则直接插入。[新增检测](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/trendradar/storage/sqlite_mixin.py#L627-L684)另按当天同平台更早批次出现过的标题判断。有当天数据但找不到更早批次时返回空集。两处用的键不同，跨平台转述仍需单独归组。
3. [兴趣筛选](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/trendradar/ai/filter_pipeline.py#L174-L305)比较新旧标签，变化达到阈值会全量重分类，小改动走增量更新。编辑改兴趣后结果变多，原因也可能是规则变了。[MCP 问答](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/README-MCP-FAQ.md)与[查询工具](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/mcp_server/tools/data_query.py)提供主动查阅路径，可和定时推送分开使用。

**回放例。** 上午 A 站第 8，下午同一链接同一标题升到第 2，B 站首次转载。A 应有两次观测，B 有独立来源记录。若要统计产品发布次数，还要核对公告与版本，不能把三次观测直接填进周报。

**运行方式也会影响可见历史。** [官网快速开始](https://trendradar.sandev.cc/zh/docs/quick-start/)列出 Docker、Actions 和本地三条路径。[计划任务](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/.github/workflows/crawler.yml#L8-L94)有七天签到周期，历史留存需另看[存储设置](https://trendradar.sandev.cc/zh/docs/storage/)。[热榜配置](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/config/config.yaml#L50-L69)还可以指向自建 NewsNow，这能把[来源看板](002-newsnow.md)直接接到本页的监控流程。

## 与 Daily AI 的异同

两边都处理多时段资讯。TrendRadar 追踪一条新闻在不同平台的传播，Daily AI 把新产品、报道和访谈挂到产品名下。登榜次数不能直接说明产品发生了几次变化。

## 可借鉴的做法

**把“新上榜”和“首次出现”分开。** 给产品时间线加“首次收录 / 再次提及 / 新进展”三个标记。拿同一版本的多次转发和两次不同版本发布做对照，只有后者应多出一条进展。

## 核验依据

[官方文档目录](019-sources.md#p001) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/sansan0/TrendRadar/tree/c4dd6063814018585399bcbc3d1a3d06c02bc7aa)

[项目说明 L1019-1058](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/README.md#L1019-L1058) · [项目说明 L1074-1141](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/README.md#L1074-L1141) · [报告模式与筛选默认值](https://github.com/sansan0/TrendRadar/blob/c4dd6063814018585399bcbc3d1a3d06c02bc7aa/config/config.yaml#L196-L243)

---

[排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [NewsNow](002-newsnow.md) →
