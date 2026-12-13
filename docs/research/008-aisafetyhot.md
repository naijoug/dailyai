# 008 · AI Safety HOT

[wuyoscar/AISafetyHot](https://github.com/wuyoscar/AISafetyHot) · **2,048 Stars** · 垂直 · 2026-12-12

**按研究方向连读新闻、事件和论文。** 研究者从一次安全事件进入，既要浏览报道与讨论，也想沿着同一研究方向查找论文和历史材料。

## 从材料到读者

1. **输入**　网站按实时新闻、热点事件、实时和会议论文划分入口。公开仓库提供日刊与论文归档，不能据此推定它包含生产站的整套采集服务。
2. **处理**　热点入口呈现多篇报道及讨论。论文可按研究方向、类型等筛选。每日选文跨天去重，保留原始发表日期，避免把重新推荐误读成新发表。
3. **交付**　当日新进展补入同一期。论文可导出 Markdown、JSON 与 BibTeX。匿名 Agent 接口和公开归档的范围不同，完整历史查询受限。

## 跟踪一次事件，怎样找到支撑材料

[插件清单](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/.claude-plugin/plugin.json)和 [MCP 配置](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/.mcp.json)把客户端接到远端服务。这里可检查的实现包括调用规则、连接配置和导出文件。服务端如何采集、打分、存储、跨日去重没有随此快照公开，以下分开核验。

| 读者动作 | 可核对的接口或文件 | 如何解释结果 |
| --- | --- | --- |
| 追踪一家机构 | [跟踪规则](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/skills/aisafety-watch/SKILL.md#L8-L14)先查 topic slug，没有则搜索名称与别名，沿游标翻页 | 区分主体与顺带提及，七天无结果只说明窗口内未检出 |
| 从消息进入事件 | [接口契约](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/docs/agent.md#L18-L37)用新闻 id 查短摘要，用事件 publicId 查多篇报道 | 匿名可查近七天精选新闻、在榜事件的近期报道，摘要最多 240 字。最新动态最多附五篇论文链接 |
| 从事件进入论文 | [方向索引](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/daily-papers/topics/agent-security.md)列出推送日期、论文与解读出口，[当日选文](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/daily-papers/2026/2026-11-19.json)有独立条目 ID | 匿名接口不导出完整解读。已有 [JSON 归档](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/papers/2026/2026-11-19.json)和 [BibTeX](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/papers/2026/2026-11-19.bib)可按论文标识回查 |

[论文助手流程](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/skills/aisafety-paper-scout/SKILL.md)将问题映射到一至三个方向，合并[按方向导出的 JSON](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/daily-papers/topics/agent-security.json)，按条目 ID 去重，再补充匹配的近期精选。缺作者时保留缺项，避免生成错误引用。

**真实样本。** 11 月 19 日论文归档首条 arXiv 2611.24276 的 publishedAt 在 11 月 18 日，discoveredAt 在 19 日，selected 为真，quickRead 和 summaryZh 均为空。读者仍可打开论文或站内链接。做主题页时应允许“已精选但暂无速读”，排序日期写清口径，统计新增论文时按论文 ID 核对。安装与版本维护见[接入指南](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/docs/install.md)、[更新说明](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/docs/update.md)。

## 与 Daily AI 的异同

两者都把不同体裁放进同一天。AI Safety HOT 以研究方向连接事件与论文，Daily AI 以产品连接报道与访谈。对于没有对应产品的议题，后者更依赖标签。

## 可借鉴的做法

**为主题建立可循的阅读路径。** 选一个跨产品主题，例如 Agent 评测，做一页“事件、证据、访谈”。分列原始发表日期与本站收录日期，检查旧论文被引用时是否仍能看出年代。

## 核验依据

[官方文档目录](019-sources.md#p008) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/wuyoscar/AISafetyHot/tree/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0)

[项目说明 L36-78](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/README.md#L36-L78) · [项目说明 L221-230](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/README.md#L221-L230) · [公开接口与历史归档的边界](https://github.com/wuyoscar/AISafetyHot/blob/3c2af6f356ef8c12b2146b6b72aad66b1fefdce0/docs/agent.md#L1-L15)

---

← [ClawFeed](007-clawfeed.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AI News Radar](009-ai-news-radar.md) →
