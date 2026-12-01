---
title: "How agents are reshaping software engineering"
title_tr: "Agent 如何重塑软件工程"
show: "Google Keyword Blog"
kind: "article"
guests: ["Varun Mohan"]
company: "Google DeepMind（Google Antigravity）"
date: "2026-12-01T01:00:00+08:00"
url: "https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/"
lang: "en"
products: ["antigravity"]
tags: ["Agents", "Dev Tools"]
score: 4
summary: "Google Antigravity lead Varun Mohan explains how Orchestrator switches between Gemini 4 Carbon and Hydrogen inside one task, how /swarm and Remote Agents came out of internal use by 100,000+ Googlers, and why codebases must be built so agents can verify their own work"
summary_tr: "Google Antigravity 负责人 Varun Mohan 讲解 Orchestrator 如何在同一任务内切换 Gemini 4 Carbon 与 Hydrogen、/swarm 和 Remote Agents 如何从 10 万多名谷歌员工的内部使用中打磨出来，以及为什么代码库要为 Agent 自我验证而设计"
---
## 要点

- He uses Antigravity to build and monitor Antigravity itself: the product is instrumented to run itself and iterate on its own harness and product experience, and it also handles his data analysis of user issues. Engineers now hand off longer, messier, repo-wide tasks to subagents and think at the task level rather than line by line.
  > [zh] 他用 Antigravity 来开发和监控 Antigravity 本身：产品被接入了能自己运行、迭代自身 harness 和产品体验的能力，也帮他做用户问题的数据分析。工程师现在把更长、更杂、横跨整个仓库的任务交给子 Agent，按任务而不是逐行思考。
- No single model fits every turn of a long task, so instead of a static router that locks a session to one model on turn one, Orchestrator switches dynamically inside a task: Carbon maps the architecture and plans, Hydrogen writes code and runs tests, and Carbon steps back in when Hydrogen hits friction. On Terminal-Bench 4.0 it reaches near-Carbon success while finishing 19% faster and using 24% less quota.
  > [zh] 长任务的每一轮并不适合同一个模型，所以 Antigravity 没有用首轮就把会话锁死在某个模型上的静态路由，而是让 Orchestrator 在任务内动态切换：Carbon 梳理架构、做计划，Hydrogen 写代码、跑测试，Hydrogen 遇到阻力时 Carbon 再介入。在 Terminal-Bench 4.0 上，它的成功率接近纯 Carbon，完成速度快 19%，额度少用 24%。
- For work that outgrows one session, /swarm runs parallel agents in isolated workspaces with verifier agents that run tests and challenge diffs; Remote Agents run in cloud VMs so you can step away and come back to passing tests and a PR. Five weeks of internal testing on multi-package migrations shaped /swarm, and engineers' refusal of a black box led to the Swarm UI with a live message board, agent roster and trajectory graph.
  > [zh] 超出单个会话的任务交给 /swarm：并行 Agent 在隔离工作区里干活，配有跑测试、质疑 diff 的验证 Agent；Remote Agents 在云端虚拟机里运行，人可以走开，回来直接看到通过的测试和待审 PR。/swarm 来自五周针对多包迁移的内部测试；工程师不想要黑箱，于是有了带实时消息板、Agent 名单和轨迹图的 Swarm UI。
- Teams that get the most out of agents invest in verifiable codebases: fast deterministic tests, clean compiler and lint signals, isolated test environments, reusable skills and living specs. A 45-minute test suite or brittle local setup keeps agents from self-correcting. His advice to newcomers: prompt very ambitiously and give the model clear ways to verify its output.
  > [zh] 用 Agent 用得最好的团队，都在投资「可验证」的代码库：快速且确定的测试、干净的编译和 lint 信号、隔离的测试环境、可复用的技能和持续更新的规格说明。测试要跑 45 分钟或本地环境很脆弱，Agent 就没法自我纠错。他给新手的建议是：提要求要大胆，并给模型清晰的方式来验证输出。

## 金句

- "Today, an agent is only as reliable as the feedback loops you give it to verify its own work."
  > [zh] 「如今，一个 Agent 的可靠程度，取决于你给它用来验证自身工作的反馈回路。」
- "Good software engineering hygiene turns out to be an enormous multiplier for agents."
  > [zh] 「事实证明，良好的软件工程习惯对 Agent 是巨大的放大器。」
- "Try to do something you feel it would not be possible for the agent to do for you and see how far you get!"
  > [zh] 「试着让 Agent 做一件你觉得它不可能替你完成的事，看看能走多远！」
