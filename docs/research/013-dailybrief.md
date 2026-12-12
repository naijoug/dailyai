# 013 · DailyBrief

[leiting-eric/DailyBrief](https://github.com/leiting-eric/DailyBrief) · **395 Stars** · 相邻 · 2026-12-12

**把跨领域晨报做成一份便携的 HTML。** 希望每天只打开一份报告的读者，可以合读技术、中文社区和市场动态，也能单独保存当天版面。

## 从材料到读者

1. **输入**　技术部分覆盖 GitHub Trending、X 与 AI 媒体。语言设置也会影响候选来源，例如中文社区与英文社区的选取不同。
2. **处理**　按栏目组织材料，可替换模型后端。定时工作流先检查用户时区和运行条件，再决定是否生成，定时触发次数不能直接当作出刊次数。
3. **交付**　成品把样式和脚本放入单文件 HTML。可本地运行、自托管或使用 Actions，后者还原已有报告后再生成首页与归档。

## 与 Daily AI 的异同

两边都能脱离主站阅读。DailyBrief 的语言选项会改变素材，Daily AI 的逐条译文对应同一条原始材料。前者便于保存版面，后者的 Markdown 适合比较版本与引用。

## 可借鉴的做法

**把离线阅读和内容归档分开。** 继续保留现有 Markdown，在有离线阅读需求时试做一天的可打印视图。断网检查正文、译文和来源说明是否仍完整，站内链接另标为需联网。

## 核验依据

[项目说明 L26-49](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/README.md#L26-L49) · [项目说明 L71-76](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/README.md#L71-L76) · [生成、恢复历史与发布](https://github.com/leiting-eric/DailyBrief/blob/7a6fb1bcfda2ef891a22682e460383059803e820/.github/workflows/daily.yml#L179-L251)

---

← [Agents Radar](012-agents-radar.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AI News Aggregator](014-ai-news-aggregator.md) →
