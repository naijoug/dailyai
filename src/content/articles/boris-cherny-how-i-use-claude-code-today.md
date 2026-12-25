---
title: "This is how I use Claude Code today"
title_tr: "我现在是这样用 Claude Code 的"
author: "Boris Cherny"
handle: "bcherny"
source_url: "https://x.com/bcherny/status/2135821781680509089"
published: "2026-12-23T19:36:09Z"
lang: "en"
day: "2026-12-24"
item: "x-ai-2026-12-24-1100-6"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "Claude Code 创始人 Boris Cherny 上一次分享用法已是一年前。这一年里团队上线了大量新功能，模型能力也大幅提升，他的工作方式随之改变：从在多个终端标签页和同一仓库的多个检出之间来回切换，转向把大任务交给云端项目、让 Claude 自己调度子智能体并长时间无人值守地运行。"
  viewpoints:
    - "工作重心从终端转向 Projects：他 95% 的工作在 Projects 中完成，5% 在 Slack 的 Tag 中，很少再用 CLI；但他也强调没有放之四海皆准的方式。"
    - "运行环境从本地转向云端：约半年前他把所有工作搬到云端，Claude 可以连续数小时、数天甚至数周无人值守运行，本地会话只留给调试 Wi-Fi、清理硬盘这类只能在本机做的事。"
    - "提示方式从逐步指令转向高层目标：旧模型需要逐步说明并紧盯进度，现在可以像对同事一样给出高层提示，让 Claude 自己决定做法。"
    - "上下文决定判断质量：Claude 判断失误往往是因为缺少上下文，应给它接入自己工作时使用的工具，并把产品、设计和安全原则写进仓库。"
    - "模型每隔几个月就变强一次，人们最容易犯的错误是仍按早期用法只交给它小任务。"
  solutions:
    - "在 Projects 里给 Claude 大任务（如「构建一个本地出口代理」），由它调度子智能体，需要帮助时再向人汇报。"
    - "全面使用 auto mode：由第二个 Claude 判断工具调用是否放行；若误拦，用 /permissions 告诉它这次或以后都放行。"
    - "给 Claude 端到端自检的手段（桌面应用内置的 iOS 模拟器、Claude Chrome 扩展、运行服务的 Docker 容器等），并写成名为 verify 的技能放进 .claude/skills/，可以有多个并支持嵌套。"
    - "大量使用 routines 按计划自动做维护：删除死代码、模糊测试找崩溃、内联已上线实验、修复不稳定测试、优化 CI 速度、减小打包体积、更新文档等。"
    - "通过 MCP 让每个会话都能访问 GitHub、Datadog、Slack、BigQuery、Google Docs 等工作工具。"
    - "在仓库中维护 docs/PRODUCT.md、docs/DESIGN.md、docs/SECURITY.md；其中威胁模型尤其有用，否则 Claude 可能假设最坏情况而过于保守。"
    - "自动完成代码审查、stewarding（修测试和构建、处理评审意见让 PR 能合入）和 PR 批准，可在会话中用 /code-review 指定投入程度，也可放在 CI 中运行。"
    - "用 Claude 做各类优化（CI 耗时、打包体积、产品性能），并与端到端自检结合，让它能剖析和测试自己的改动。"
    - "让 Claude 生成交互式 artifact 和讲解视频来理解新代码库或复杂系统，也用于代码审查和与同事讨论技术方案。"
    - "向 Claude 提出更大的任务：不只修一个测试，而是修好所有测试并持续保持；不只修一个 bug，而是监控反馈队列并逐个修复和验证。"
  scope: "基于 Boris Cherny 2026-12-23 发布的 12 段 X 长帖整理，描述的是他个人在 Anthropic 的用法；具体功能的可用范围以官方说明为准。"
takeaways_en:
  problem: "It has been a year since Claude Code creator Boris Cherny last shared his workflow. Over that year, the team shipped many new features and model capabilities jumped significantly, transforming how he works: from juggling multiple terminal tabs and local checkouts of the same repo, to handing large tasks to cloud-hosted Projects where Claude orchestrates subagents and runs unattended for long stretches."
  viewpoints:
    - "Workflow shifted from terminal to Projects: 95% of his work happens in Projects and 5% in Slack via Tag, rarely touching the CLI anymore—though he stresses there is no one-size-fits-all way."
    - "Runtime shifted from local to the cloud: about six months ago he moved all his work to the cloud so Claude can run unattended for hours, days, or even weeks, keeping local sessions only for machine-specific chores like debugging Wi-Fi or clearing disk space."
    - "Prompting shifted from step-by-step instructions to high-level goals: older models needed micromanagement and constant supervision, whereas now you can prompt Claude at a high level like a colleague and let it decide how to execute."
    - "Context determines judgment quality: when Claude makes poor calls, it is usually missing context—so wire it into the tools you use at work and commit product, design, and security principles into the repo."
    - "Models get noticeably stronger every few months, and the most common mistake people make is still giving them small tasks the way they used to."
  solutions:
    - "Give Claude big tasks in Projects (e.g., \"build a local egress proxy\"), letting it orchestrate subagents and ping you only when it needs help."
    - "Use auto mode for everything: a second Claude decides whether to allow each tool call; if it over-blocks, use /permissions to allow it once or going forward."
    - "Give Claude ways to verify its own work end-to-end (built-in iOS simulator in the desktop app, the Claude Chrome extension, Docker containers running services, etc.), documented as a skill named verify in .claude/skills/—you can have multiple and nest them."
    - "Lean heavily on routines for scheduled maintenance: deleting dead code, fuzzing for crashes, inlining shipped experiments, fixing flaky tests, speeding up CI, shrinking bundle size, keeping docs fresh, and more."
    - "Connect GitHub, Datadog, Slack, BigQuery, Google Docs, and other daily work tools via MCP so every session shares the same context you have."
    - "Maintain docs/PRODUCT.md, docs/DESIGN.md, and docs/SECURITY.md in the repo; a threat model is especially valuable because without it Claude may assume worst-case scenarios and become overly conservative."
    - "Automate code review, stewarding (fixing tests/builds and addressing review comments to get PRs landed), and PR approvals—either interactively via /code-review with a chosen effort level or inside CI."
    - "Use Claude to optimize everything (CI latency, bundle size, product performance), paired with end-to-end self-verification so it can profile and test its own changes."
    - "Have Claude generate interactive artifacts and explainer videos to ramp up on new codebases or complex systems, as well as for code reviews and technical design discussions with teammates."
    - "Ask Claude for bigger things: instead of fixing one test, fix all tests and keep them green; instead of fixing one bug, monitor the feedback queue and fix and verify issues continuously."
  scope: "Summarized from Boris Cherny's 12-part X thread published on 2026-12-23, describing his personal workflow at Anthropic; refer to official documentation for feature availability."
---
本文为细读要点，按原帖顺序整理，版权归原作者所有。完整内容请阅读原文：[This is how I use Claude Code today](https://x.com/bcherny/status/2135821781680509089)（Boris Cherny，2026-12-23）。

> [en] This is a structured reading summary organized in the order of the original thread, with all rights belonging to the original author. Read the full post: [This is how I use Claude Code today](https://x.com/bcherny/status/2135821781680509089) (Boris Cherny, 2026-12-23).

## 开篇

> [en] Opening

- Boris 说自己在 2024 年创建了 Claude Code，此后团队上线了很多新功能，模型也变得更强；距离他上次分享用法已经过去一段时间，他现在的用法和一年前不同。

> [en]
> - Boris notes that he created Claude Code in 2024, and since then the team has shipped many new features while models have grown much stronger; it has been a while since he last shared his setup, and the way he uses it today looks very different from a year ago.

## 1/ 95% 的工作在 Projects，5% 在 Tag

> [en] 1/ 95% of My Work Is in Projects, 5% in Tag

- 过去他开很多终端标签页、维护同一仓库的多个检出，在它们之间轮换以保证 Claude 不被卡住，但这会分散注意力。
- 现在他同时推进几个 Projects，交给它们大任务；Claude 调度子智能体完成工作，需要帮助时再找他，一次完成的工作量比单个会话更多。
- 不用 Projects 时他在 Slack 里用 Tag，已经很少用 CLI，不过仍有不少同事更喜欢 CLI。入口是 Claude 桌面应用 Code 标签页里的新建项目。

> [en]
> - He used to keep many terminal tabs open with multiple checkouts of the same repo, rotating between them to keep Claude unblocked—which fragmented his attention.
> - Now he runs several Projects in parallel, handing them large tasks; Claude orchestrates subagents to do the work and reaches out when it needs help, accomplishing far more per run than a single session.
> - When not in Projects, he uses Tag in Slack and rarely touches the CLI anymore, though plenty of teammates still prefer the CLI. The entry point is creating a new project under the Code tab in the Claude desktop app.

## 2/ 所有工作都在云端运行

> [en] 2/ Everything Runs in the Cloud

- 两年前 Claude Code 的魅力在于本地运行，但后来出现了痛点：必须开着笔记本、维护多个本地检出并清理旧的 git worktree、多个并行 tsc 导致笔记本崩溃。
- 约六个月前他把工作全部迁到云端，经过一些配置后这些问题消失，Claude 可以长时间无人值守运行。

> [en]
> - Two years ago, Claude Code's appeal was running locally, but pain points piled up: having to keep a laptop awake, maintaining multiple local checkouts and pruning old git worktrees, and parallel `tsc` runs crashing the laptop.
> - Around six months ago he moved all of his work to the cloud; after a bit of setup those headaches disappeared, and Claude can now run unattended for long stretches.

## 3/ 所有任务都用 auto mode

> [en] 3/ Use auto mode for Everything

- auto mode 用第二个 Claude 判断某个工具调用是否应当放行，让 Claude 在不需要人盯着的情况下运行更久；它免费且所有套餐默认包含。
- 用得越多它越聪明；如果误拦了本该允许的操作，可以运行 /permissions 让它这次或以后都放行。

> [en]
> - `auto mode` uses a second Claude to decide whether a tool call should be permitted, letting Claude run much longer without babysitting; it is free and included by default across all plans.
> - It gets smarter the more you use it; if it mistakenly blocks something that should be allowed, run `/permissions` to approve it this time or going forward.

## 4/ 给 Claude 自检的手段

> [en] 4/ Give Claude a Way to Verify Its Work

- 他认为这是一年后依然同样重要的一条建议：让 Claude 能端到端测试自己的工作，结果会好得多，它能发现 bug、测试边界情况并修正视觉不一致。
- 推荐做法是创建一个名为 "verify" 的技能并写好说明，放进相应的 .claude/skills/ 目录，可以有多个，也可以嵌套。

> [en]
> - He considers this just as important a year later: giving Claude a way to test its work end-to-end dramatically improves results, letting it catch bugs, exercise edge cases, and fix visual inconsistencies.
> - His recommended pattern is creating a skill named `"verify"` with clear instructions in the relevant `.claude/skills/` directory—you can have multiple and even nest them.

## 5/ 大量使用 routines

> [en] 5/ Use routines Heavily

- routines 让 Claude 按计划工作而无需人查看。他每周用它做维护类任务，例如删除死代码、模糊测试找崩溃、内联已上线的实验、修复不稳定测试、优化 CI 速度、减小打包体积、保持文档更新。
- 启动 routine 只需直接告诉 Claude 或 Tag，不必精心打磨提示词。

> [en]
> - `routines` let Claude work on a schedule without anyone checking in. He uses them weekly for maintenance tasks such as deleting dead code, fuzzing for crashes, inlining shipped experiments, fixing flaky tests, speeding up CI, reducing bundle size, and keeping docs up to date.
> - Spinning up a routine only takes telling Claude or Tag directly—no need to craft an elaborate prompt.

## 6/ 告诉 Claude 想要什么，但不要过于具体

> [en] 6/ Tell Claude What You Want, Not Every Detail

- 他对比了修复不稳定测试的两种提示：差的写法逐步规定审计哪些测试、运行几次、记录到哪里、再开新 agent 检查；好的写法是「fix the root causes for all our flakies. use the data from ci to find flakes. be exhaustive. do it weekly.」

> [en]
> - He contrasts two prompts for fixing flaky tests: a bad prompt micromanages which tests to audit, how many times to run them, where to log findings, and spinning up another agent to double-check; a good prompt simply says: `"fix the root causes for all our flakies. use the data from ci to find flakes. be exhaustive. do it weekly."`

## 7/ 把我的工具和 MCP 交给 Claude

> [en] 7/ Give Claude My Tools and MCPs

- Claude 判断错误或看不到全局，往往是因为上下文不够；他会问：Claude 需要哪些上下文才能做得更好？
- 他让 Claude Code 在每个会话中都能访问 GitHub、Datadog、Slack、BigQuery、Google Docs 等团队日常使用的工具，使 Claude 看到和他相同的上下文。

> [en]
> - When Claude makes bad judgment calls or misses the bigger picture, it is usually lacking context; he asks himself what context Claude needs to do a better job.
> - He gives Claude Code access in every session to GitHub, Datadog, Slack, BigQuery, Google Docs, and other tools the team uses daily, so Claude sees the same context he does.

## 8/ 在代码中记录产品原则、设计原则和威胁模型

> [en] 8/ Document Product Principles, Design Principles, and Threat Models in Code

- 他开始尝试在仓库中放置 docs/PRODUCT.md、docs/DESIGN.md、docs/SECURITY.md，让团队成员和 Claude 共享原则，使模型按团队的方式做事。
- 威胁模型尤其有用：没有它时 Claude 可能假设最坏情况而过于保守。

> [en]
> - He has started keeping `docs/PRODUCT.md`, `docs/DESIGN.md`, and `docs/SECURITY.md` in repos so teammates and Claude share the same principles and the model works the way the team does.
> - Threat models are especially useful: without one, Claude tends to assume worst-case scenarios and become overly conservative.

## 9/ 自动化代码审查、stewarding 和批准

> [en] 9/ Automate Code Review, Stewarding, and Approvals

- 在 Anthropic，大部分代码审查、stewarding 和 PR 批准由 Claude 完成；这不仅减轻了人的评审负担，而且因为 Claude 的审查比人更细致，可靠性和质量反而提高了。
- 可以指定投入程度，或在会话中运行 "/code-review medium"（或其他程度）；他本人把所有审查放在 CI 中运行。

> [en]
> - At Anthropic, most code reviews, stewarding, and PR approvals are handled by Claude—not only lifting the review burden off humans, but actually improving reliability and quality because Claude reviews more thoroughly than people do.
> - You can set the effort level or run `"/code-review medium"` (or another level) inside a session; personally, he runs all reviews in CI.

## 10/ 用 Claude 优化一切

> [en] 10/ Use Claude to Optimize Everything

- 从 Opus 4.8 起，他发现 Claude 非常擅长优化，用于加快 CI、减小打包体积、提升产品性能等，并建议与第 4 条结合。
- 示例包括「optimize 90th percentile ci time to be <5 mins, and keep tuning it weekly」。

> [en]
> - Starting with Opus 4.8, he found Claude remarkably strong at optimization—speeding up CI, shrinking bundle sizes, and improving product performance—and recommends pairing this with tip #4.
> - Examples include: `"optimize 90th percentile ci time to be <5 mins, and keep tuning it weekly"`.

## 11/ 让 Claude 生成讲解视频和 artifact

> [en] 11/ Have Claude Generate Explainer Videos and Artifacts

- 接触新代码库或让 Claude 构建复杂系统时，他喜欢用交互式 artifact 和视频获得对代码的整体理解，并追问权衡、关键决策和核心系统；这些 artifact 也常被放进代码审查、分享给同事讨论技术设计。

> [en]
> - When ramping up on a new codebase or having Claude build a complex system, he likes using interactive artifacts and videos to build a mental model of the code and probe trade-offs, key decisions, and core subsystems; these artifacts are also frequently dropped into code reviews and shared with teammates for technical design discussions.

## 12/ 向 Claude 提出我认为太难的事

> [en] 12/ Ask Claude for Things I Think Are Too Hard

- 他认为这是人们最容易做错的一条：很多人仍像刚开始时那样使用大模型，但 Claude 每隔几个月就会随新模型变强，能交给 Opus 5.6 的工作与 Opus 4 能做的小任务完全不同。
- 建议下次提示时提出更大版本的需求；如果 Claude 暂时做不到，过一两个月再试。

> [en]
> - He sees this as the mistake people make most often: many still use LLMs the way they did at the very beginning, even though Claude leaps forward every few months with new models—the scope you can delegate to Opus 5.6 is worlds apart from the small tasks Opus 4 could handle.
> - Next time you prompt, ask for a bigger version of what you want; if Claude cannot pull it off yet, try again in a month or two.
