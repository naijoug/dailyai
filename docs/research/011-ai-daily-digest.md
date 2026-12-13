# 011 · AI Daily Digest

[vigorX777/ai-daily-digest](https://github.com/vigorX777/ai-daily-digest) · **1,659 Stars** · 相邻 · 2026-12-12

**将长博客筛成一份有推荐理由的技术阅读清单。** 工程师只有十分钟，希望先知道哪三篇文章值得深入读，其他内容可以按类别稍后翻阅。

## 从材料到读者

1. **输入**　以一组技术博客为候选源，按指定时间窗口拉取文章。Skill 和命令行均可选择时间、入选篇数和输出语言，默认窗口为 48 小时。
2. **处理**　对相关性、质量、时效性分别打分后求和排序。入选后再写摘要与推荐理由，最后概括整体趋势，把昂贵的详细写作留给已经筛出的材料。
3. **交付**　Markdown 把概览、前三篇、分类统计和文章列表分开。前三篇有双语标题，整份日报可以选语言，不能直接等同于每一条正文附完整译文。

## 十分钟阅读清单怎样产生

读者从趋势概览进入前三篇，再按分类、关键词和原文链接选择余下文章。[交互入口](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/SKILL.md)收集时间窗口、篇数和语言，[命令行](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/scripts/digest.ts#L1005-L1018)默认取 48 小时、15 篇、中文。结果是一次运行的 Markdown 快照，连续两次窗口重叠时仍可能读到同一篇。

### 一份脚本里的成本与失效路径

| 环节 | 具体实现 | 对选文的影响 |
| --- | --- | --- |
| 读取 | [解析 RSS 与 Atom](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/scripts/digest.ts#L236-L286)，[每组并发取源](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/scripts/digest.ts#L339-L361) | description 截到 500 字符。短摘要源能提供的判断依据更少，不能视作通读原文 |
| 评选 | [模型切换](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/scripts/digest.ts#L448-L493)支持配置备用接口。[批量评分](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/scripts/digest.ts#L574-L619)后才按三维总分取前 N | 整批评分异常会写入 5、5、5 和 other。15 分可能来自回退，不能解释成模型明确给出中等评价 |
| 写作 | [入选后生成](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/scripts/digest.ts#L680-L724)译题、摘要和理由，[组版](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/scripts/digest.ts#L888-L971)组织概览、前三和分类 | 批次异常可退回原标题、空理由。前三是同一批入选文章的重点展示，统计独立文章时须去重 |

**验收例。** 构造一个仅有标题的源和一批评分失败的文章，检查两者在榜单上是否能与完整分析区分。若本站增加推荐理由，建议另记生成状态，缺理由就显示来源与原文，避免为缺失字段编造解释。

## 与 Daily AI 的异同

两边都使用 Markdown 和分数。该项目的排序在生成端完成，Daily AI 读入上游分数，保留个人评分与收藏。直接把三项总分压成五星会丢掉入选原因。

## 可借鉴的做法

**让评分能解释选文理由。** 用现有四、五星条目试排三篇必读，强制每篇说明适用对象和可获得的结论。保留原始分，观察三篇是否全被同一类新闻占满。

## 核验依据

[官方文档目录](019-sources.md#p011) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/vigorX777/ai-daily-digest/tree/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82)

[项目说明 L19-28](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/README.md#L19-L28) · [项目说明 L40-63](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/README.md#L40-L63) · [求和、排序与截取](https://github.com/vigorX777/ai-daily-digest/blob/1f484a3f2f101cb0f1a94a35b1a1befe0f672b82/scripts/digest.ts#L1103-L1120)

---

← [AI 资讯日报](010-cloudflare-ai-insight-daily.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [Agents Radar](012-agents-radar.md) →
