# 013 · DailyBrief

[leiting-eric/DailyBrief](https://github.com/leiting-eric/DailyBrief) · **395 Stars** · 相邻 · 2026-12-12

**把跨领域晨报做成一份便携的 HTML。** 希望每天只打开一份报告的读者，可以合读技术、中文社区和市场动态，也能单独保存当天版面。

## 从材料到读者

1. **输入**　技术部分覆盖 GitHub Trending、X 与 AI 媒体。语言设置也会影响候选来源，例如中文社区与英文社区的选取不同。
2. **处理**　按栏目组织材料，可替换模型后端。定时工作流先检查用户时区和运行条件，再决定是否生成，定时触发次数不能直接当作出刊次数。
3. **交付**　成品把样式和脚本放入单文件 HTML。可本地运行、自托管或使用 Actions，后者还原已有报告后再生成首页与归档。

## 一份晨报怎样做到可补发、可重排

[定制说明](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/FORKING.md)把加来源、调栏目顺序、加摘要和换模型拆成独立操作。[来源注册表](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/lib/sources/registry.ts#L33-L97)校验重复 ID 与语言列表，未限制语言的来源两版共用。英文版可能少一个中文社区，也可能多一个英文来源，因此中英条数不同不能直接判为漏译。

### 定时任务与产物

1. [Actions](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/.github/workflows/daily.yml#L28-L154)每小时第 7、37 分钟探测，按配置时区、星期与目标小时判断是否运行，并考虑错过窗口的补跑。出刊检查应以目标日期文件为准。
2. [生成入口](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/scripts/daily.ts#L241-L295)先校验模型配置。零篇材料会中止，随后按子栏目补写摘要，行情板块异常可省略。[模型处理](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/lib/ai/pipeline.ts#L215-L312)先尝试修复格式，重试后若两次均为可恢复的输出错误，使用已增强的文章组版。鉴权、额度、网络等错误仍会上抛。
3. 同一天保存报告 JSON、带摘要的文章 JSON 和 HTML，另可输出 Markdown。[渲染器](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/lib/output/render.ts)与[站点组装脚本](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/scripts/build-site.mjs)分开。[重新渲染脚本](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/scripts/render.ts)可复用素材调整版面，恢复历史再生成索引，减少重新取源引起的内容漂移。

**离线验收。** 保存当日 HTML 后断网打开，逐栏核查文字、图表和原始出处。再用同一天的素材重新排版，核对条目数与来源顺序。单文件适合转交成品，保留结构化副本才方便重排和定位缺项。

## 与 Daily AI 的异同

两边都能脱离主站阅读。DailyBrief 的语言选项会改变素材，Daily AI 的逐条译文对应同一条原始材料。前者便于保存版面，后者的 Markdown 适合比较版本与引用。

## 可借鉴的做法

**把离线阅读和内容归档分开。** 继续保留现有 Markdown，在有离线阅读需求时试做一天的可打印视图。断网检查正文、译文和来源说明是否仍完整，站内链接另标为需联网。

## 核验依据

[官方文档目录](019-sources.md#p013) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/leiting-eric/DailyBrief/tree/7a6fb1bcfda2ef891a22682e460383059803e820)

[项目说明 L26-49](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/README.md#L26-L49) · [项目说明 L71-76](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/README.md#L71-L76) · [生成、恢复历史与发布](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/.github/workflows/daily.yml#L179-L251)

---

← [Agents Radar](012-agents-radar.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AI News Aggregator](014-ai-news-aggregator.md) →
