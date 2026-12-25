---
title: "How Warp builds self-improving agents on Claude"
title_tr: "Warp 如何基于 Claude 构建自我改进的 Agent"
author: "Michael Segner（Claude / Anthropic）"
source_url: "https://claude.com/blog/how-warp-builds-self-improving-agents-on-claude"
published: "2026-08-26"
lang: "en"
tags: ["Skills", "Agents", "AI Engineering"]
mode: "summary"
takeaways:
  problem: "Agent 需要稳定、有效地处理重复任务。第一版提示词如果只能把任务做对八成，就会给用户带来嘈杂、恼人的体验。Warp 在内部代码审查 Agent 上遇到了这个问题：工程师抱怨 Agent 的评论没有帮助、输出质量低。团队先尝试根据观察到的失败手动改写提示词，输出变好了但无法规模化；完善 AGENTS.md 等上下文文件也有帮助，但远非完整解法。"
  viewpoints:
    - "Warp 最终意识到，真正的问题是：给 Agent 的反馈无论出于什么目的，通常都会在会话结束时消失，关键上下文因此从循环中丢失。"
    - "解法是基于 Agent Skills 的自我改进框架，让反馈随时间积累，持续改进 Agent 输出。"
    - "架构由两个 Skill 加中间的人类反馈组成：内层的基础 Skill 保存领域知识和指令；外层的改进 Skill 作为观察者，按计划运行而不是每次任务都运行，读取积累的人类反馈，比较 Agent 的建议和人的回应，对基础 Skill 提出小而聚焦的修改。"
    - "Skill 是纯文件，Agent 非常擅长更新它们；更新可以审查、批准、合并，走正常的 PR 和代码审查流程，合并后基础 Skill 的下一次运行就继承了改进。"
    - "Warp 创始人 Zach Lloyd：Skill 是一种为 Agent 编码知识的方式，不必把知识直接放进提示词，而是让 Agent 在工作过程中自行查阅。"
  solutions:
    - "写原则，不写死规则：像指导一个聪明人那样写 Skill，而不是给计算机编程。「寻找重复代码」比详尽的变量命名规则更有效。"
    - "解释原因：说明规则背后的理由，让 Agent 针对问题推理，而不是机械执行僵化指令，也更容易举一反三。"
    - "让反馈毫不费力：在人们原本工作的地方收集，比如直接在 PR 或 issue 下评论，并且自动收集，不增加额外提交步骤。反馈太麻烦就收不到，也就无法改进 Skill。"
    - "保持 Skill 小巧，使用渐进式披露：好的 Skill 文件不大，它引用资源文件和脚本，而不是一次把所有内容塞进上下文。"
    - "反馈质量比数量重要，但数量也有帮助：一位资深工程师给出的少量、详细、与领域相关的反馈，可能比大量草率反馈更有价值，因为简单的赞或踩说不清原因。"
    - "在改进 Skill 上多下功夫：它在不同用例之间复用性很高，代码审查 Agent 的改进 Skill 与其他 Agent 的改进 Skill 差别不大。"
  scope: "以 Warp 的 issue 分诊 Agent 为例展示完整循环。Warp 现在在其整个开源仓库中运行这一模式，写规格、审查和分诊 Agent 各自带有自我改进循环。文末问答区分了 Skill 与记忆：Skill 是流程性的、稳定的，描述如何做某事，与单次运行无关，只在有意时修改；记忆由 Agent 在推理时自动写入，一直在变化。"
takeaways_en:
  problem: "Agents need to handle repetitive tasks reliably and effectively. If a v1 prompt only gets 80% of the job right, it creates a noisy, frustrating experience for users. Warp hit this with its internal code review agent: engineers complained its comments were unhelpful and low quality. Manually rewriting prompts from observed failures improved output but did not scale, and fleshing out context files like AGENTS.md helped only partially."
  viewpoints:
    - "Warp eventually realized the real issue: feedback given to an agent, for whatever reason, typically vanishes when the session ends—losing critical context from the loop."
    - "The solution is an Agent Skills–based self-improvement framework that lets feedback accumulate over time and continuously improves agent output."
    - "The architecture pairs two Skills with human feedback in between: an inner base Skill holds domain knowledge and instructions; an outer improvement Skill acts as an observer running on a schedule rather than per task, reading accumulated human feedback, comparing agent suggestions with human responses, and proposing small, focused edits to the base Skill."
    - "Skills are plain files, which agents excel at updating; updates can be reviewed, approved, and merged through normal PR and code review workflows, and once merged, the next run of the base Skill inherits the improvement."
    - "Warp founder Zach Lloyd describes a Skill as a way to encode knowledge for an agent—instead of stuffing it directly into the prompt, the agent consults it as needed while working."
  solutions:
    - "Write principles, not rigid rules: author Skills as if coaching a smart colleague rather than programming a computer—\"look for duplicated code\" works better than exhaustive variable-naming rules."
    - "Explain the why: stating the rationale behind rules lets the agent reason about problems rather than mechanically following brittle instructions, and helps it generalize."
    - "Make feedback effortless: collect it where people already work—such as comments directly on PRs or issues—and gather it automatically with zero extra submission steps. If giving feedback is a chore, nobody will do it and the Skill won't improve."
    - "Keep Skills small and use progressive disclosure: a good Skill file stays concise and references resource files and scripts instead of cramming everything into context at once."
    - "Feedback quality beats quantity, though volume helps too: a small amount of detailed, domain-specific feedback from a senior engineer can outweigh lots of cursory feedback, since bare thumbs-up/down reactions don't explain why."
    - "Invest heavily in the improvement Skill: it is highly reusable across use cases—the improvement Skill for a code review agent looks much like the one for any other agent."
  scope: "Demonstrates the full loop using Warp's issue triage agent. Warp now runs this pattern across its entire open-source repo, with spec-writing, review, and triage agents each having their own self-improvement loop. The closing Q&A distinguishes Skills from memory: Skills are procedural, stable descriptions of how to do something, independent of any single run and modified only intentionally; memory is written automatically by the agent at inference time and changes continuously."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[How Warp builds self-improving agents on Claude](https://claude.com/blog/how-warp-builds-self-improving-agents-on-claude)（Michael Segner，Claude，2026-08-26）。

> [en] This is a structured reading summary organized in the order of the original sections, with all rights belonging to the original author. Read the full post: [How Warp builds self-improving agents on Claude](https://claude.com/blog/how-warp-builds-self-improving-agents-on-claude) (Michael Segner, Claude, 2026-08-26).

## 开头

> [en] Introduction

- 系列文章介绍创业公司如何用 AI 改变所在行业，本篇讲 Warp 如何把无状态的用户反馈变成 Agent 的自我改进循环。
- Warp 在内部代码审查 Agent 上遇到输出嘈杂的问题，手动改提示词和补充 AGENTS.md 都只能部分缓解。
- 核心认识：反馈通常随会话结束而消失。

> [en]
> - Part of a series on startups reshaping their industries with AI, this post covers how Warp turns stateless user feedback into a self-improvement loop for agents.
> - Warp ran into noisy output with its internal code review agent; manually editing prompts and expanding `AGENTS.md` only helped up to a point.
> - Core realization: feedback normally vanishes when a session ends.

## 基于 Skill 的 Agent 自我改进循环

> [en] A Skill-Based Self-Improvement Loop for Agents

- 核心技术是使用 Skill 的自我改进循环，Skill 是以文件形式编码的知识，让指令不必写进原始提示词。
- 内层基础 Skill：例如 PR 打开时，代码审查 Agent 依据它和上下文给出审查意见。
- 人类反馈：可以简单到点赞，但越具体越好。比如指出「你建议重命名这个变量，但我们代码库的约定是这类全局变量使用某种命名方式」，就能告诉 Agent 下次该怎么做对。
- 外层改进 Skill：按计划运行，拉取积累的反馈，提出对基础 Skill 的小修改。
- 更新以 PR 形式审查、批准、合并。
- Warp 在整个开源仓库中运行该模式，写规格、审查、分诊 Agent 各有自己的循环。

> [en]
> - The core technique is a self-improvement loop built on Skills—knowledge encoded as files so instructions do not have to live inside the raw prompt.
> - Inner base Skill: for example, when a PR is opened, the code review agent draws on it and the surrounding context to leave review comments.
> - Human feedback: it can be as simple as a reaction, though more specific is better—e.g., pointing out "you suggested renaming this variable, but our codebase convention uses a specific naming pattern for globals like this" tells the agent how to get it right next time.
> - Outer improvement Skill: runs on a schedule, pulls accumulated feedback, and proposes small edits to the base Skill.
> - Updates are reviewed, approved, and merged as PRs.
> - Warp runs this pattern across its entire open-source repo, with spec-writing, review, and triage agents each maintaining their own loop.

## 如何编写可自我改进的 Skill

> [en] How to Write Self-Improving Skills

- 写原则不写规则。
- 解释原因。
- 让反馈容易给出。
- 保持 Skill 小巧并使用渐进式披露。
- 反馈质量优先，数量也有帮助：Warp 用循环管理整个开源仓库，有数百名贡献者，进行数千次代码审查。
- 在改进 Skill 上多投入，因为它可复用。

> [en]
> - Write principles, not rigid rules.
> - Explain the why.
> - Make feedback effortless to give.
> - Keep Skills small and use progressive disclosure.
> - Prioritize feedback quality, while volume also helps: Warp runs the loop across its entire open-source repo with hundreds of contributors and thousands of code reviews.
> - Invest heavily in the improvement Skill because it is reusable.

## 循环实例：Warp 的 issue 分诊 Agent

> [en] The Loop in Action: Warp's Issue Triage Agent

- 有人提交新的 GitHub issue 时，GitHub Action 启动 Agent，分析 issue 的复杂度和可行性，打标签，并建议修复方向。分诊 Agent 依据内层 Skill，其中写明各标签的含义以及行动前如何研究代码库。
- 示例中，内层 Skill 做得不错，但漏掉了 ready to spec 标签，这个标签表示贡献者可以开始针对该 issue 编写产品和技术方案。
- Warp 的一位维护者发现了这个缺口，直接在 issue 下留言，并解释了期望是什么以及为什么，便于 Agent 之后吸收。
- 外层改进 Skill 在 Warp 的 Agent 编排平台 Oz 上作为定时的「更新分诊」Agent 运行：认证到 GitHub，运行 Skill 附带的 Python 脚本拉取带反馈的近期 issue，汇总成 JSON 文件再读回上下文。附带脚本本身就是最佳实践，Skill 可以引用资源文件，而不必每次重新写代码。
- Agent 识别出维护者评论中的具体反馈信号，提出能覆盖这些信号的最小修改，并开 PR：当 issue 描述了一个真实问题、即使具体的 UI 或 UX 形态尚未确定时，也打上 ready to spec 标签。
- PR 说明了哪些信号促成了修改以及改了什么。人工审查、批准、合并后，分诊 Skill 的下一次运行继承新知识。最后这一步人工环节闭合了循环，并让人掌控实际发生的变更。

> [en]
> - When someone opens a new GitHub issue, a GitHub Action triggers the agent to assess complexity and feasibility, apply labels, and suggest a fix direction. The triage agent follows an inner Skill defining each label and how to inspect the codebase before acting.
> - In the example, the inner Skill performed well overall but missed the `ready to spec` label, which signals that contributors can start drafting product and technical specs for the issue.
> - A Warp maintainer spotted the gap and commented directly on the issue explaining both what was expected and why, making it easy for the agent to absorb later.
> - The outer improvement Skill runs on a schedule as an "update triage" agent on Oz (Warp's agent orchestration platform): it authenticates to GitHub, runs a bundled Python script to fetch recent issues with feedback, compiles them into a JSON file, and reads that back into context. Bundling scripts is a best practice in itself—Skills can reference resource files instead of regenerating code every time.
> - The agent identifies the concrete feedback signals in the maintainer's comment, proposes the smallest edit that covers them, and opens a PR: apply `ready to spec` when an issue describes a real problem even if the exact UI or UX design is not yet settled.
> - The PR documents which signals motivated the edit and what changed. After human review, approval, and merge, the next run of the triage Skill inherits the new knowledge—that final human step closes the loop while keeping people in control of actual changes.

## Warp 团队的补充建议（问答）

> [en] Additional Advice from the Warp Team (Q&A)

- Skill 与记忆：Skill 是流程性、稳定的，描述如何做某事；记忆由 Agent 自动写入，持续变化。
- 一个改进循环还是每个 Agent 一个：折中做法是用模板化的基础循环覆盖共性，再叠加领域权重；少数 Agent 可以各有一个改进 Skill，上百个则应共享。
- 反馈本身错了怎么办：假定这种情况会发生。不要让 Agent 盲目接受反馈，给它足够上下文做合理性检查，筛选谁的意见可以计入，并在筛选或最终审查阶段保留人工环节。
- 领域可验证：先建验证基准，再让 Agent 对照调整，生成参考语料、比较输出、修复、重复。
- 领域不可验证：尽量用针对标准输出的确定性评估；必须依赖人类反馈时，只采用领域专家的意见。
- 如何知道整体在变好：跟踪人们本来就会关注的全局指标，如合并耗时、贡献者数量、成本，并反馈给改进 Agent；部署上从小规模逐步扩大。

> [en]
> - Skills vs. memory: Skills are procedural and stable, describing how to do something; memory is written automatically by the agent and changes continuously.
> - One improvement loop or one per agent: a middle ground is a templated base loop covering shared mechanics layered with domain weights; a handful of agents can each have their own improvement Skill, while hundreds should share one.
> - What if the feedback itself is wrong: assume it will happen. Do not let agents blindly accept feedback—give them enough context to sanity-check it, filter whose input counts, and keep a human in the loop during filtering or final review.
> - Verifiable domains: build a verification benchmark first, then let the agent iterate against it—generate a reference corpus, compare outputs, fix, and repeat.
> - Non-verifiable domains: use deterministic evals against reference outputs wherever possible; when human feedback is unavoidable, rely only on domain experts.
> - How to know if things are improving overall: track top-level metrics people already care about—such as time to merge, contributor count, and cost—and feed them back to the improvement agent; roll out gradually from small scale.
