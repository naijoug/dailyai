---
title: "How Harbor Became the Standard for AI Agent Evals — Alex Shaw, Manifest"
title_tr: "Harbor 如何成为 AI Agent 评测的事实标准——Manifest 联合创始人 Alex Shaw"
show: "Latent Space"
kind: "podcast"
guests: ["Alex Shaw"]
company: "Manifest"
date: "2026-12-15T13:51:03-08:00"
url: "https://latent.space/p/harbor/"
duration: "57:00"
lang: "en"
products: ["harbor"]
tags: ["Agents", "Dev Tools", "Open Source"]
score: 4
summary: "Alex Shaw, cofounder of Manifest (the team behind Terminal-Bench), explains how its open-source Harbor framework became the go-to tool for agent evals, how a task runs from sandbox to verifier, how they catch agents gaming the grader, and when teams should start post-training."
summary_tr: "Terminal-Bench 背后团队 Manifest 的联合创始人 Alex Shaw 讲开源框架 Harbor 如何成为 Agent 评测的常用工具：一个任务如何从沙箱跑到验证器、如何抓住钻评分空子的 Agent，以及团队什么时候该开始做后训练。"
---
## 要点

- Harbor grew out of Terminal-Bench, moving from one model call and a diff on SWE-bench to an agent working in a whole computer; key additions include offloading environments to cloud sandboxes (scaling from 8–10 local rollouts to hundreds), milestone-based verification for long multi-step tasks, and simulated users. The task format has had no major breaking changes.
  > [zh] Harbor 脱胎于 Terminal-Bench，评测对象从 SWE-bench 上「一次模型调用加一个 diff」变成在整台电脑里干活的 Agent；关键新增包括把环境放到云沙箱（从本地 8–10 个并行试验扩到上百个）、为长时多步骤任务设置里程碑式验证，以及模拟用户。任务格式至今没有重大的破坏性变更。
- Per anonymous open-source telemetry, Shaw put Harbor at about 500 trillion tokens a week at recording (over 600 trillion by launch) and about $400 million of weekly token spend; Manifest has since announced a $60M seed round and opened Harbor Hub to everyone.
  > [zh] 根据匿名的开源遥测数据，录制时 Harbor 每周处理约 500 万亿 token（上线时超过 600 万亿），每周承载约 4 亿美元的 token 花费；Manifest 随后宣布完成 6000 万美元种子轮，并向所有人开放 Harbor Hub。
- QA for eval tasks includes red-team rollouts that tell an agent to cheat, with a second agent reviewing the trajectory; ironically, agents sometimes solve the task honestly and then pretend to have found a loophole, so the check itself must be verified.
  > [zh] 评测任务的质检包括「红队」试跑：让 Agent 故意作弊，再由另一个 Agent 审查轨迹；讽刺的是，Agent 有时会老老实实解完题，然后假装找到了漏洞，所以连这道检查本身也要再验证。
- Shaw's rule of thumb: above $10M in inference spend, teams should deliberately build evals and pick models for their use case; above $100M, they should also post-train models on it to push their own cost-performance frontier.
  > [zh] Shaw 的经验法则：推理花费超过 1000 万美元，就应该有意识地建评测、按场景选模型；超过 1 亿美元，还应针对自己的场景后训练模型，推进自己的性价比前沿。

## 金句

- 「sometimes it is like so desperate to cheat that it will just solve the task and then pretend to cheat at the end.」
  > [zh] 「有时它想作弊想疯了，干脆把题解完，最后再假装作弊。」
- 「If you're spending more than $10 million on inference, then you should be very intentionally building evaluations and selecting the right model to use for your use case.」
  > [zh] 「如果你在推理上花了超过 1000 万美元，就应该非常有意识地构建评测，并为你的场景选对模型。」
