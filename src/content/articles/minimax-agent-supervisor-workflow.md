---
title: "Agent 越多，我越忙：我如何走出 AI 编程的监工困境"
title_tr: "More Agents, Busier Me: How I Got Out of the AI Coding Supervisor Trap"
author: "MiniMax Code 团队（MCode 后端工程师）"
source_url: "https://code.minimax.cn/docs/techblog/coding-agent-workflow-and-skills"
published: "2026-10-08"
lang: "zh"
tags: ["AI Engineering", "Agents", "Dev Tools", "Skills"]
mode: "summary"
takeaways:
  problem: "作者写了一个编排器 Agent Lord，让多个编程 Agent 在各自的 git worktree 里并行干活。一次拆成 8 个模块的任务跑了 14 小时，其中约 76% 的时间只有一个 CLI 在工作。作者原以为需要更多 Agent，审计执行记录和此前 30 天约 1,700 个会话后，发现问题不在并行度。"
  viewpoints:
    - "限制并行度的不是编排器，而是计划：模块排成依赖链，下游看不到上游刚写的代码，只能对着桩实现。"
    - "Bug 发现得晚，而且是作者自己发现的：每一部分都通过了自己的测试，坏在各部分之间的连接，以及用户真正使用功能时走的那条路径。"
    - "大量时间花在向 Agent 转达决定上，决定传不过交接。现在不缺写代码的能力，缺的是决策，决定仍落在人身上。"
    - "两个环境缺口反复出现：Agent 不能操作自己正在开发的产品，已经确认的决定也不能可靠地跨交接保留。"
  solutions:
    - "借鉴 OpenAI、Anthropic 和 Lauren Tan 的具体做法，留下一个想法：Agent 要在真实产品上证明自己的工作，再由作者以外的一方检查这份证明。"
    - "工作流四步：A 让应用能被 Agent 驱动（每个仓库准备一次）；B 由人和 Agent 一起定义需求；C 由一个主 Agent 交付到 PR 可以合入；D 把执行暴露的仓库缺口回流为工具改进。"
    - "core-grill 只问会影响用户的决定，每个问题带选项、后果和推荐；core-spec 写出 spec.md 和 verify.md，先写检查再写代码，由另一个模型家族在只读会话里查漏，确认后冻结并开草稿 PR。"
    - "deliver 由一个主 Agent 负责到底，用 ExecPlan 格式维护 plan.md 并随代码提交；每个里程碑实现并在真实应用里验证，重要决定先听另一家模型意见，把决定写成 PR 顶部的清单，最后做跨模型家族的独立验证，在不可逆操作前暂停。"
    - "check-delivery.mjs 检查 spec 和 verify 仍是确认过的版本、验证报告覆盖即将合入的代码、结论为 PASS、验证者与主 Agent 来自不同模型家族。"
    - "七条原则：人定目标和检查方式然后走开；一个 Agent 从头负责到尾；Agent 能运行、操作和观察真实产品；计划和进度放在仓库文件里；做得对不对由别人判断；Agent 卡住时修仓库而不只改提示词；复杂度值得加时再加，一次加一点。"
  scope: "作者是 MCode 后端工程师，三个 Skill 放在开源的 dev-skills 中，可用于 MCode、Claude Code 和 Codex。文中提到的他人产量数字，作者说明按作者自述看待。"
takeaways_en:
  problem: "The author built an orchestrator called Agent Lord to run multiple coding agents in parallel across separate git worktrees. An 8-module task ran for 14 hours, yet for ~76% of that time only a single CLI was active. Expecting the answer to be more agents, auditing execution logs alongside ~1,700 sessions over the prior 30 days revealed that parallelism was not the bottleneck."
  viewpoints:
    - "What capped parallelism was the plan, not the orchestrator: modules formed a dependency chain, and downstream agents couldn't see upstream code as it was written—forcing them to code against stubs."
    - "Bugs surfaced late and were caught by the author personally: each piece passed its own tests, only to break at integration seams and along real user paths."
    - "Huge amounts of time went into relaying decisions to agents because decisions failed to survive handoffs. Coding capacity isn't scarce anymore—decision-making is, and it still lands on humans."
    - "Two environment gaps kept recurring: agents couldn't operate the product they were building, and confirmed decisions couldn't persist reliably across handoffs."
  solutions:
    - "Distilling practices from OpenAI, Anthropic, and Lauren Tan into one core idea: an agent must prove its work on the real product, and a party other than the author must verify that proof."
    - "Four-step workflow: (A) make the app agent-drivable (once per repo); (B) define requirements jointly with the agent; (C) let one primary agent deliver until the PR is merge-ready; (D) feed repo gaps exposed during execution back into tooling improvements."
    - "core-grill asks only user-facing decisions, presenting options, consequences, and recommendations; core-spec writes spec.md and verify.md—checks before code—gets reviewed for gaps by another model family in a read-only session, then freezes and opens a draft PR."
    - "deliver assigns one primary agent end-to-end, maintaining plan.md in ExecPlan format committed alongside code; each milestone is built and verified on the real app, key decisions consult another model family and are listed at the top of the PR, followed by independent cross-family verification and pauses before irreversible actions."
    - "check-delivery.mjs verifies that spec and verify still match their frozen versions, the verification report covers the code about to merge, the verdict is PASS, and the verifier comes from a different model family than the primary agent."
    - "Seven principles: humans set goals and checks then step back; one agent owns end-to-end; agents run, operate, and observe the real product; plans and progress live in repo files; someone else judges correctness; fix the repo—not just prompts—when agents get stuck; add complexity only when earned, one bit at a time."
  scope: "Written by an MCode backend engineer; the three skills live in the open-source dev-skills repo and work with MCode, Claude Code, and Codex. Output figures cited from others are noted as self-reported."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Agent 越多，我越忙：我如何走出 AI 编程的监工困境](https://code.minimax.cn/docs/techblog/coding-agent-workflow-and-skills)（MiniMax Code 团队，2026-10-08，日期取自 MiniMax Code 研究列表页）。

> [en] Reading notes organized in the original section order. All rights belong to the original author. Read the full article: [More Agents, Busier Me: How I Got Out of the AI Coding Supervisor Trap](https://code.minimax.cn/docs/techblog/coding-agent-workflow-and-skills) (MiniMax Code Team, 2026-10-08, date from the MiniMax Code research listing page).

## 我从哪里开始

> [en] Where I Started

- 作者是 MCode（MiniMax 的编程 Agent）的后端工程师，写代码几乎全靠 Agent，同时用 Codex 和 Claude Code 做交叉检查。
- 作者写了 Agent Lord，从一个 Codex 会话出发把功能拆成模块，交给独立 CLI 在各自的 git worktree 里开发；互不依赖的模块并行，评审时让两个模型家族互相检查。统计的那个月里派发了 490 次操作，涉及 214 个任务。
- 当时的想法是：同时干活的 Agent 越多，做完的事情就越多。到 9 月中旬实际感受并非如此。

> [en]
> - The author is a backend engineer on MCode (MiniMax's coding agent) who relies almost entirely on agents to write code while using Codex and Claude Code to cross-check each other.
> - He built Agent Lord to split a feature from a Codex session into modules handed to separate CLIs in their own git worktrees, running independent modules in parallel and cross-reviewing across two model families—dispatching 490 operations across 214 tasks in the audited month.
> - The assumption was simple: more agents working simultaneously means more work done. By mid-September, reality felt very different.

## 多加几个 Agent，解决不了这次的问题

> [en] Adding More Agents Couldn't Fix This Problem

- Agent Lord 花了一晚上，分 8 个模块做 MCode Goal 功能的新版本。审计结果：最多只有 4 个 CLI 同时运行，平均 1.27 个。
- 限制并行度的是计划：模块排成依赖链，后一个要等前一个交付。
- 下游模块仍从原始代码开工，看不到上游刚写的代码，真正的代码直到最后合并时才第一次碰到一起。
- 每个 CLI 内部大部分时间在等模型，每轮通常只调用一个工具；有个模块来回 91 轮、约 56 分钟，才写下第一个文件。
- 再加 Agent 拆不开依赖链，只会带来更多要检查的产出和可能丢失信息的交接。

> [en]
> - Agent Lord ran overnight across 8 modules to build a new version of MCode's Goal feature. An audit showed at most 4 CLIs active at once, averaging 1.27.
> - The plan itself capped parallelism: modules formed a dependency chain where each waited on the previous one to finish.
> - Downstream modules branched from the original codebase and couldn't see freshly written upstream code, so real pieces met for the first time only at final merge.
> - Inside each CLI, most wall-clock time was spent waiting on the model, typically issuing one tool call per turn; one module took 91 turns and ~56 minutes before writing its first file.
> - Throwing more agents at the problem couldn't break the dependency chain—it only created more output to inspect and more lossy handoffs.

## 真正的问题是什么

> [en] What the Real Problem Was

- 作者让 Agent 扫描此前 30 天约 1,700 个会话，细读 40 条任务链并核对原始日志，发现两个贯穿整月的问题。
- Bug 发现得晚：Goal 功能两个 PR 标记完成、测试全绿，作者跑开发版时发现在 Agent 等待后台工作时更新目标，它就不再接着干；状态栏显示 xhigh，会话实际按 medium 运行；各模块交付了，默认生产配置却没打开这个功能。
- 大量时间花在转达决定上：8 月定好的四档沙箱权限，9 月还在强调；交叉评审时计划从 875 行被替换成 279 行，迁移表、接口、连接步骤和验收检查丢失；要求基于最新集成分支开 PR，结果开到了功能分支。
- 结论：不缺写代码的能力，缺的是决策，作者成了需求交付的瓶颈。活在等人，不在等 Agent。

> [en]
> - Having an agent scan ~1,700 sessions from the past 30 days, closely inspect 40 task chains, and cross-check raw logs surfaced two recurring month-long problems.
> - Late bug discovery: after two Goal PRs were marked done with all tests green, running the dev build revealed that updating a goal while waiting on background work caused the agent to stop progressing; the status bar showed xhigh while the session actually ran on medium; and despite every module shipping, the default production config never enabled the feature.
> - Endless time spent relaying decisions: four-tier sandbox permissions settled in August still had to be repeated in September; a cross-review overwrote an 875-line plan with a 279-line version that dropped migration tables, interfaces, wiring steps, and acceptance checks; and a PR requested against the latest integration branch was opened against a feature branch instead.
> - Conclusion: coding capacity wasn't the shortage—decision-making was, turning the author into the delivery bottleneck. Work was waiting on the human, not the agents.

## 我是怎么选中这三家的

> [en] How I Chose These Three References

- 作者先看 Lauren Tan 的做法，她提醒扩大到上百个 Agent 会失败，「因为你还没有建立起对 Agent 工作的信任」（引文，译文），这和审计结果对上。
- 最直接对应两个问题的做法是：让一个 Agent 从头负责，能运行真实产品，并把进度保存在文件里。
- 作者借鉴的是做法，不是产量数字。
- 留下的想法：Agent 要在真实产品上证明自己的工作，再由作者以外的一方检查这份证明。作者把做法写成 3 个 Skill，放在 dev-skills。

> [en]
> - The author started with Lauren Tan's insights—specifically her warning that scaling to hundreds of agents fails "because you haven't built trust in the agent's work yet"—which matched his audit findings directly.
> - The practices most directly addressing both problems: give one agent end-to-end ownership, let it run the real product, and persist progress in files.
> - What he borrowed were the workflows, not claimed throughput numbers.
> - The surviving principle: an agent must prove its work on the real product, and someone other than its author must verify that proof. He packaged the workflow into three skills in dev-skills.

## 工作流一览

> [en] Workflow Overview

- A. 让应用能被 Agent 驱动：给 Agent 启动和操作应用的命令、功能地图、冒烟测试和质量检查。
- B. 定义：core-grill 澄清需求，core-spec 记录决定和验证方式，由另一个模型家族查漏；确认后冻结在功能分支上，开草稿 PR。
- C. 交付：在新会话运行 /deliver，一个主 Agent 负责实现、测试、协调独立检查，处理 CI 和评审，直到 PR 可以合入；不可逆操作前暂停，并记录过程中的决定。
- D. 回流：PR 列出执行暴露的仓库缺口，由人判断补进仓库工具还是改进 Skill。
- 人只参与三个位置：回答问题，确认 spec.md 和 verify.md，最后看决定清单并合入。

> [en]
> - A. Make the app agent-drivable: give agents commands to start and operate the app, a feature map, smoke tests, and quality checks.
> - B. Define: core-grill clarifies requirements and core-spec documents decisions and verification criteria, reviewed for gaps by another model family; once confirmed, freeze them on a feature branch and open a draft PR.
> - C. Deliver: run /deliver in a fresh session so one primary agent handles implementation, testing, independent verification coordination, CI, and review feedback until the PR is merge-ready—pausing before irreversible actions and logging decisions along the way.
> - D. Feed back: the PR lists repo gaps exposed during execution so a human decides whether to strengthen repo tooling or refine the skills.
> - Humans engage at just three points: answering questions, approving spec.md and verify.md, and reviewing the final decision log before merging.

## 三个 Skill 分别做什么

> [en] What Each of the Three Skills Does

### core-grill：只问会影响用户的决定

> [en] core-grill: Ask Only Decisions That Affect Users

- 先弄清需求、目标、怎样算完成、允许做什么；仓库里能查到的答案先自己查。
- 问人的是会改变用户体验的选择：行为、文案、默认值、入口，以及是否可能丢失数据。实现上的选择由它自己处理并记录默认方案。

> [en]
> - Clarifies requirements, goals, definition of done, and boundaries first—looking up anything already discoverable in the repo on its own.
> - Escalates only choices that change user experience: behavior, copy, defaults, entry points, and potential data loss; handles implementation choices itself and records default decisions.

### core-spec：写两份文件，由另一家模型检查，再冻结

> [en] core-spec: Write Two Files, Cross-Check with Another Model, Then Freeze

- spec.md 记录定了什么，verify.md 说明怎么证明做到了。
- 先写检查，再写代码。每个场景从真实入口出发，走完一次完整的用户操作，写清旧代码应有的表现；必要时写出一种检查必须拒绝的错误实现。
- 另一个模型家族在全新的只读会话里检查两份文件，不带作者的推理过程；找不到这个审阅者，就不冻结。

> [en]
> - spec.md records what was decided, while verify.md spells out how to prove it was built.
> - Checks come before code: each scenario starts from a real entry point, walks through a complete user flow, states how existing code behaves, and—where helpful—specifies a flawed implementation the check must reject.
> - Another model family reviews both files in a fresh read-only session without the author's reasoning trace; if no external reviewer is available, nothing gets frozen.

### deliver：一个主 Agent 负责到底，直到 PR 可以合入

> [en] deliver: One Primary Agent Owns It Until the PR Is Merge-Ready

- 用 OpenAI 的 ExecPlan 格式持续维护 plan.md，跟代码一起提交，新会话也能接着干。
- 每个里程碑实现并验证，在真实应用里运行对应场景，再让全新的子 Agent 对照 spec 检查。
- 影响用户或影响检查判定的选择，先请另一个模型家族给意见，不透露主 Agent 偏好的方案。
- 决定写成 PR 顶部的清单，包括缺口、验证偏差和未完成项，并说明推翻该决定需要重做哪些工作。
- 最后由另一个模型家族在自己的会话和应用实例里做独立验证。主 Agent 在合并、强推共享分支、修改共享环境等不可逆操作前暂停。

> [en]
> - Continuously maintains plan.md in OpenAI's ExecPlan format and commits it alongside code so a new session can pick right up.
> - Implements and verifies each milestone by running the relevant scenarios on the real app, then having a fresh subagent audit against the spec.
> - For choices affecting users or verification verdicts, consults another model family first without revealing the primary agent's preferred option.
> - Summarizes decisions as a checklist at the top of the PR—including gaps, verification deviations, open items, and what rework overturning a decision would require.
> - Concludes with independent verification by another model family in its own session and app instance, pausing before irreversible actions like merging, force-pushing shared branches, or modifying shared environments.

## 谁来检查什么

> [en] Who Verifies What

- 主 Agent 全程自测，最终验收需要独立验证者。
- check-delivery.mjs 检查四件事：spec.md 和 verify.md 仍是确认过的版本；验证报告覆盖即将合入的代码；验证结论是 PASS；验证者和主 Agent 来自不同模型家族。

> [en]
> - The primary agent tests continuously throughout, while final sign-off requires an independent verifier.
> - check-delivery.mjs enforces four invariants: spec.md and verify.md still match their frozen versions, the verification report covers the exact code about to merge, the verdict is PASS, and the verifier comes from a different model family than the primary agent.

## 七条原则

> [en] Seven Principles

1. 你定目标和检查方式，然后走开。没有能运行的检查，Agent 只能判断工作看起来是否完成。dev-skills 把完整场景写进 verify.md，放在代码之前，由另一家模型审阅后冻结。
2. 一个 Agent 从头负责到尾。每次交接都会丢上下文，作者的一次交接让计划少了将近 600 行。deliver 中主 Agent 可以把编码、检查交给子 Agent，但整合和决策仍由它负责。
3. Agent 能运行、操作和观察真实产品。单元测试检查的是想到要测的代码，实际操作应用还会检查各部分是否接好、默认值是否正确、入口能否使用。
4. 计划和进度放在仓库文件里。作者曾在 Claude Code 里的长任务被上游 API 错误打断后换到 MCode 接手，新会话读 plan.md 和 git 历史，不到半小时找到断点。
5. 做得对不对，由别人来判断。作者的盲点在它自己的上下文里，同一模型家族也容易有相近盲点。第一次实际运行时，跨家族验证抓到了同模型两轮检查漏掉的问题。
6. Agent 卡住时，修仓库，不只改提示词。提示词里的规则可能被跳过，写进代码的规则每次都会执行。freeze.mjs 固定 spec 和 verify，check-delivery.mjs 检查交付结果。
7. 复杂度值得加时再加，一次加一点。作者每次试跑后加规则，deliver 的脚本从 3 个涨到 11 个，指令篇幅增加约 70%，后来删回 1 个脚本，指令缩到此前的一半以下；前后四天工作流改了 32 个版本。

> [en]
> 1. Set the goal and verification criteria, then walk away. Without executable checks, an agent can only judge whether work looks finished. dev-skills writes end-to-end scenarios into verify.md before code, reviewed by another model and frozen.
> 2. One agent owns the task from start to finish. Every handoff drops context—one handoff cost the author nearly 600 lines of a plan. Under deliver, the primary agent may delegate coding or checks to subagents, but retains integration and decision ownership.
> 3. Let the agent run, operate, and observe the real product. Unit tests check what you remembered to test; driving the actual app checks wiring, defaults, and real entry points.
> 4. Keep plans and progress in repository files. When an upstream API error interrupted a long Claude Code run, switching to MCode let a fresh session read plan.md and git history and recover the breakpoint in under 30 minutes.
> 5. Let someone else judge correctness. An author's blind spots live in its own context, and models from the same family often share similar blind spots. On the very first real run, cross-family verification caught a bug missed by two rounds of same-model checks.
> 6. When an agent gets stuck, fix the repo—not just the prompt. Prompt rules can be skipped; code runs every time. freeze.mjs locks spec and verify, and check-delivery.mjs validates delivery.
> 7. Add complexity only when it earns its keep, one piece at a time. Adding rules after each trial ballooned deliver from 3 scripts to 11 and grew instructions by ~70% before being pruned back to 1 script and under half the original instruction length across 32 workflow revisions in four days.

## 怎么用

> [en] How to Use It

- 需要 Node.js 24、git，以及 gh 或 glab，以及一个 Agent 能在 worktree 里启动、操作和观察的应用。
- 安装交给 Agent；在目标仓库依次运行 /core-grill、/core-spec，再在新会话运行 /deliver。Codex 里把 / 换成 $。

> [en]
> - Requires Node.js 24, git, gh or glab, and an application an agent can start, operate, and observe inside a worktree.
> - Let your agent handle installation; in the target repo run /core-grill, then /core-spec, then /deliver in a new session (replace / with $ in Codex).
