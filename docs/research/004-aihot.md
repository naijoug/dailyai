# 004 · AIHOT

[KKKKhazix/AIHOT](https://github.com/KKKKhazix/AIHOT) · **12,093 Stars** · 直接 · 2026-12-12

**把多家媒体的报道整理成可追踪的事件。** 读者看到十条同款模型报道时，最需要知道首发来源、其他证据，以及今天是否真的发生了新变化。

## 从材料到读者

1. **输入**　默认附带示例信源，可接 RSS、网页、JSON、X 和外部工具。线上完整信源、运营数据、模型榜及 Codex 重置监控等不随这个引擎发布。
2. **处理**　先做内容去重和预筛，再独立评分两次，用信源级别决定门槛。将同次发生的报道合在一起，将后续进展接到同一事件。热度按独立来源计数并随时间衰减。
3. **交付**　网页能展开其他报道。订阅和 API 选出代表报道，日报只在有进展时跟进，周报和月报从日报汇编。还有本机收藏与人工校正入口。

## 与 Daily AI 的异同

两边都有 AI 快讯、检索、收藏和订阅。AIHOT 能回答“这次发布有几份证据”，Daily AI 的产品时间线能回答“这个产品历次发生过什么”。同一产品可能同时有定价和版本两件事。

## 可借鉴的做法

**折叠重复报道，独立保留进展。** 在产品和原条目之间试加事件分组。以官方公告为代表，保留每个来源的独立链接与收藏。用同日两次无关发布测试误合并，用跨日转载测试漏合并。

## 核验依据

[项目说明 L51-76](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/README.md#L51-L76) · [项目说明 L85-98](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/README.md#L85-L98) · [评分、事件归组与代表报道](https://github.com/KKKKhazix/AIHOT/blob/7ea6cb73e4a7b2b0ea092f5a720f3c7dcb9340c9/docs/selection.md#L3-L12)

---

← [Horizon](003-horizon.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [Daily arXiv AI Enhanced](005-daily-arxiv-ai-enhanced.md) →
