---
title: "The Death of Human Code Review? — Greptile CEO Daksh Gupta"
title_tr: "人工代码审查正在消亡吗？对话 Greptile CEO Daksh Gupta"
show: "Latent Space"
kind: "podcast"
guests: ["Daksh Gupta"]
company: "Greptile"
date: "2026-12-25T03:22:22+08:00"
url: "https://latent.space/p/greptile"
duration: "85:00"
lang: "en"
products: ["greptile"]
tags: ["Agents", "Dev Tools", "Industry"]
score: 4
summary: "Greptile cofounder and CEO Daksh Gupta joins Latent Space to discuss how AI code review evolved from a customer API project into Grep Loop, why precision matters far more when coding agents consume review comments, and Greptile v6's bug-catching benchmarks."
summary_tr: "Greptile 联创兼 CEO Daksh Gupta 做客 Latent Space，复盘 AI 代码审查如何从客户 API 项目演化为自动修复闭环 Grep Loop，解释当编程 Agent 直接消化审查意见时为何准确率比以往更关键，并分享 Greptile v6 的基准测试数据。"
---
## 要点

- Greptile's code-review bot started organically as a customer project in summer 2024; as customers began wiring Greptile's feedback directly back into their coding agents (flag bug -> agent pushes fix -> re-check), the team productized that workflow as Grep Loop.
  > [zh] Greptile 的代码审查机器人最初源自 2024 年夏一位伦敦客户用其 API 自建的 PR 审查项目；随后客户开始把审查结果直接接回编程 Agent 形成「标 Bug → 自动修 → 复检」闭环，团队顺势将其产品化为 Grep Loop。
- Scoring an AI reviewer changes fundamentally once coding agents read the comments: while humans can ignore a nitpick, an agent may dutifully rewrite working code, making Precision, Recall (cost vs. reasoning depth), and Independence (whether a second agent catches the first agent's mistake) the core evaluation axes.
  > [zh] 当审查意见的阅读者从人类变成编程 Agent 后，评测标准发生质变：人类可以无视吹毛求疵的建议，但 Agent 可能会听话地改坏原本正常的代码，因此准确率（Precision）、召回率（成本与推理深度权衡）以及独立性（第二个 Agent 能否抓出第一个的错）成为核心指标。
- Customers gave Greptile permission to auto-merge PRs even before Greptile's own team trusted it internally; Daksh notes that whether a diff can safely auto-merge today still hinges heavily on risk surface, such as whether it touches billing.
  > [zh] 客户甚至比 Greptile 内部团队更早授予机器人自动合并 PR 的权限；Daksh 认为当下能否自动合并仍高度取决于改动风险面，例如是否涉及计费等核心逻辑。
- Alongside the episode, Greptile shipped v6 and reported on its Validation Bench that its $1 Base review caught 69.8% of severe and critical bugs.
  > [zh] 配合本期节目，Greptile 同步发布了 v6 版本，并披露在其 Validation Bench 评测中，单次成本 1 美元的 Base 审查可捕获 69.8% 的严重及致命级 Bug。

## 金句

- "A human can roll their eyes at a nitpick and move on. An agent might dutifully rewrite working code. That changes how you’d score a reviewer."
  > [zh] 「人类看到吹毛求疵的评论翻个白眼就过去了，而 Agent 可能会一丝不苟地把原本能跑的代码改掉。这彻底改变了评估审查器的标准。」
- "Greptile’s customers gave the bot permission to merge pull requests before Greptile did. The people who built it knew all the ways it could be wrong."
  > [zh] 「Greptile 的客户比 Greptile 自己更早把合并 PR 的权限交给了机器人。因为亲手造它的人最清楚它可能在哪里出错。」
