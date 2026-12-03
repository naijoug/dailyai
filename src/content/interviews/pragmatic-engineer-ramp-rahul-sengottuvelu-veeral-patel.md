---
title: "How Ramp builds with AI"
title_tr: "Ramp 如何用 AI 做开发"
show: "The Pragmatic Engineer"
kind: "podcast"
guests: ["Rahul Sengottuvelu", "Veeral Patel"]
company: "Ramp"
date: "2026-12-03T00:56:36+08:00"
url: "https://newsletter.pragmaticengineer.com/p/how-ramp-builds-with-ai"
duration: "1:34:21"
lang: "en"
products: ["ramp-inspect"]
tags: ["Agents", "Dev Tools", "Industry"]
score: 4
summary: "Ramp's CTO and Head of Applied AI explain why a fintech built its own cloud coding agent (Inspect), managed agent platform (Laminar) and model router, how agents review each other's PRs, and where AI costs actually come from."
summary_tr: "Ramp 的 CTO 和应用 AI 负责人讲一家金融科技公司为何自建云端编程 Agent（Inspect）、托管 Agent 平台（Laminar）和模型路由，Agent 之间如何互审 PR，以及 AI 成本到底花在哪。"
---
## 要点

- CTO Rahul Sengottuvelu merges 100–300 PRs a month, a good chunk from Inspect automations; new hires no longer set up local environments and work in Inspect's cloud dev environment via web, CLI or Slack.
  > [zh] CTO Rahul Sengottuvelu 每月合并 100–300 个 PR，其中相当一部分来自 Inspect 自动化；新员工不再搭本地环境，直接通过网页、CLI 或 Slack 在 Inspect 的云端开发环境里工作。
- Review Buddy (AI code review) and Stamp Buddy (decides whether a human reviewer is needed) are the same Inspect agent with different setups; Ramp is experimenting with letting guaranteed low-risk changes reach production with no human involvement, though this is not live yet.
  > [zh] Review Buddy（AI 代码评审）和 Stamp Buddy（判断是否需要人工评审）其实是同一个 Inspect Agent 的不同配置；Ramp 正在试验让确定低风险的改动无人参与直接上线，但尚未启用。
- Cost tactics: OpenAI and Anthropic flex tiers make tokens roughly half price at night and on weekends, so Ramp switches automatically; a few targeted fixes beat many tweaks, e.g. Luna is about 50x cheaper per task than Astra.
  > [zh] 降本做法：OpenAI 和 Anthropic 的弹性档让夜间和周末的 token 差不多半价，Ramp 会自动切换；少数精准优化胜过大量小调整，例如 Luna 的单任务成本约为 Astra 的五十分之一。
- Ramp has largely stopped fine-tuning, treating it as a bet against model scaling that must be redone each model generation, and says new primitives such as MCP, agent skills and Jev's decision API boosted productivity as much as smarter models.
  > [zh] Ramp 基本停掉了微调，认为这是在押注模型不会继续变强，而且每代模型都要重做；他们说 MCP、Agent Skills、Jev 的 decision API 这类新原语带来的效率提升不亚于更聪明的模型。
- Ramp has never had a non-coding engineering manager role, evaluates performance on business impact rather than PR counts, and is now selling Inspect, Router and Glass to customers.
  > [zh] Ramp 从来没有不写代码的工程经理岗位，绩效看业务影响而不是 PR 数量，现在正把 Inspect、Router 和 Glass 卖给外部客户。

## 金句

- “A small percentage of people or features or models contribute to the vast majority of the spend. And so, a small set of interventions will cut down your costs a lot!”
  > [zh] 「一小部分人、功能或模型贡献了绝大部分开销。所以少数几项干预就能大幅降低成本！」
