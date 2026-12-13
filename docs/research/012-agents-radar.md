# 012 · Agents Radar

[duanyytop/agents-radar](https://github.com/duanyytop/agents-radar) · **1,173 Stars** · 垂直 · 2026-12-12

**对照多个开发工具在一天内的实际变化。** 工程团队想了解多款编程助手最近解决了什么问题，以及社区仍在抱怨什么。只看发布公告很难分辨多个工具的进展。

## 从材料到读者

1. **输入**　观察配置中的项目，获取近 24 小时的 Issues、拉取请求与版本发布，再补充官网文章、热门仓库和社区讨论。
2. **处理**　先逐工具总结，再做跨工具或跨项目比较。报告先生成英文正文再译为中文，可以在同一份材料上比较不同语言版本。
3. **交付**　按日期保存 Markdown 并发布 GitHub Issues，网页可读历史，RSS 和消息渠道负责通知。工作流在当天已有日报时可跳过计划运行。

## 工程动态怎样变成横向比较

先打开某天的编程工具简报，查看单工具摘要与跨工具对照，再沿编号去源仓库核对。做选型时最容易误读的是“过去一天很活跃”。[GitHub 采集器](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/src/github.ts#L116-L179)对三类对象采用了不同的时间口径。

| 记录 | 落入窗口的依据 | 可以写进周报的结论 |
| --- | --- | --- |
| Issue | 按更新时间请求，旧问题的新讨论也能入选 | 近期反馈，仍需核查是否关闭、为何关闭 |
| PR | 拉取接口按更新排序，客户端过滤 updated_at，分页有上限 | 有开发活动，须另查合并和发布状态 |
| Release | 按 published_at 过滤 | 有发布记录，再从说明核实具体功能及适用版本 |

### 两轮生成与一次发布

- [配置](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/src/config.ts)确定比较对象。[TypeScript 主流程](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/src/index.ts#L417-L503)先生成单项英文摘要并翻译，再并行做 CLI、同类项目与基础设施等对比，比较结果也会翻译。对照[提示词](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/src/prompts.ts)可看出跨工具总结依赖上一步，漏掉的证据可能延续到第二轮。
- [分报告保存](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/src/index.ts#L558-L596)另处理官网、热门项目、HN、论文和社区，部分报告按周运行。摘要后及报告后检查模型健康，避免系统性故障时发布残缺合集。通知亮点从英文报告另行提取和翻译。
- [Actions 并发与日期检查](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/.github/workflows/daily-digest.yml#L14-L58)让手动补跑与迟到的计划任务排队，降低重复开 Issue 的风险。[历史清单](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/src/generate-manifest.ts)承担站点发现旧报告的工作。

**验收例。** 旧 Issue 今天收到回复、修复 PR 明天合并、下周才发版。周报中反馈和研发活动可以出现两次，“已发布”只在下周出现一次。保存仓库、对象类型、编号、观察时间与原始链接，便于后续更正。

除网站和订阅外，[MCP 服务](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/mcp/src/index.ts)运行在 Cloudflare Worker 上，从 Pages 获取 manifest.json 和按日期、类型命名的 Markdown，支持列目录、读指定报告、取最新和关键词检索。面向助手时，先列出可用日期再取报告，可以避免把最近可读的一期误当成今天的新刊。

## 与 Daily AI 的异同

两者都有日期归档、双语和 RSS。Agents Radar 以工程活动支撑同类比较，Daily AI 用新闻与访谈解释产品变化。Issue 热度和功能交付需要分别解读。

## 可借鉴的做法

**给同类产品建立共同的比较维度。** 本站周报已能列出至多三款编程工具，下一步可按“已发布、已提议、用户反馈”对齐。只有能回链到版本说明的条目进入已发布列，其余保留状态。

## 核验依据

[官方文档目录](019-sources.md#p012) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/duanyytop/agents-radar/tree/3f3130cb4288df5aa7401383be767f129ec67127)

[项目说明 L22-49](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/README.md#L22-L49) · [项目说明 L171-184](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/README.md#L171-L184) · [计划运行与重复生成检查](https://github.com/duanyytop/agents-radar/blob/3f3130cb4288df5aa7401383be767f129ec67127/.github/workflows/daily-digest.yml#L1-L40)

---

← [AI Daily Digest](011-ai-daily-digest.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [DailyBrief](013-dailybrief.md) →
