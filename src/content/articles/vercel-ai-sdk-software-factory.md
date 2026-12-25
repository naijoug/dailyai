---
title: "Building a software factory for AI SDK"
title_tr: "为 AI SDK 构建软件工厂"
author: "Vercel"
source_url: "https://vercel.com/blog/building-a-software-factory-for-ai-sdk"
published: "2026-08-12"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools", "Open Source"]
mode: "summary"
takeaways:
  problem: "AI SDK 每周超过 2000 万次 npm 下载，仓库要同时跟上模型提供商、UI 框架、沙箱和 Harness 四类变化。到 6 月底，积压超过 1,000 个未关闭 issue 和近 800 个 PR。Vercel 认为这不是维护者不够努力，代码生成变便宜后积压只会继续增长，于是构建了软件工厂 ai-sdk-factory。"
  viewpoints:
    - "维护者积极使用 Agent、并行运行多个编码 Agent 或用审查机器人都有帮助，但这些做法仍然把每个变更交给一个人类的注意力；人类问责仍是 Agent 工程中信任的核心，所以工厂要把审查者效率作为首要原则。"
    - "软件工厂有一个自动化程度的谱系。AI SDK 是大量应用依赖的基础 AI 基础设施，需要靠近谨慎的一端，人类要控制发布内容。"
    - "人工审查的深度应随风险变化：文档修复扫一眼即可，定义清楚的提供商变更做重点验证，新的公共 API 需要深入审查。"
    - "运行工厂时，改进工厂本身会成为工作：失败的运行是重新进入系统的反馈信号。"
  solutions:
    - "每个任务一个 Agent：曾考虑一个带多种 skill 的 Agent，但维护和排查负担更高；改为每个任务一个专用 Agent，各有自己的提示、上下文和评测，覆盖 bug 复现、bug 修复、PR 审查、backport、文档更新、功能分析和功能实现。"
    - "从一开始就做安全：工厂处理公开仓库，必须把 issue、PR、评论和其中的链接视为不可信。每个 Agent 运行在隔离的 Vercel Sandbox 中，只带该任务需要的密钥；沙箱外还有屏蔽层控制网络访问；最后一道防线是人工审查，没有 AI SDK 团队成员批准不会合并。"
    - "先在本地产生价值，再搬到云上：最初几个 Agent 通过本地 CLI 运行，便于快速迭代；稳定后再迁移到 Functions、Queues、Blob、Sandbox 和 Neon Postgres，由 GitHub webhook 驱动，并配有监控界面。"
    - "处理流程：分类（打标签并给出理由）、分析（生成并运行探针证明功能缺失，再写出规格）、实现（实现规格、开 PR，并附上端到端测试证据）、自动审查（给出副作用、性能、向后兼容风险评级）、人工审查并合并、backport。"
    - "上线四周多的结果：每周合并到 main 的 PR 中 25% 到 35% 由工厂 Agent 编写；工厂 PR 占 v6 发布线每周合并的一半以上；7 月关闭的 issue 中超过 75% 由工厂关闭；未关闭 issue 从 6 月底峰值 1,022 降到 8 月初的 844，未关闭 bug 减少约 25%。"
    - "每次运行以 success、flawed、blocked 或 manual 结束。flawed 意味着改进提示、上下文或新增评测用例；blocked 意味着补齐环境缺失的凭据、服务或依赖；manual 标记有意划定的边界，促使团队判断是否可以移除。"
  scope: "针对有大量社区 issue 和 PR、质量与安全要求高的开源项目。工厂公开运行，工厂本身也以开源模板形式提供。"
takeaways_en:
  problem: "AI SDK sees over 20 million npm downloads per week, and the repo must simultaneously keep up with four moving targets: model providers, UI frameworks, sandboxes, and harnesses. By the end of June, the backlog had grown past 1,000 open issues and nearly 800 PRs. Vercel recognized this was not a maintainer effort problem—as code generation gets cheaper, backlogs only grow—so they built a software factory, ai-sdk-factory."
  viewpoints:
    - "Maintainers using agents heavily, running multiple coding agents in parallel, or deploying review bots all help, yet every change still funnels through a single human's attention. Because human accountability remains central to trust in agent engineering, the factory makes reviewer efficiency its first principle."
    - "Software factories sit on a spectrum of automation. Because AI SDK is foundational AI infrastructure relied upon by many applications, it belongs near the cautious end where humans stay in control of what ships."
    - "Human review depth should scale with risk: a quick glance for doc fixes, targeted verification for well-defined provider changes, and deep review for new public APIs."
    - "When operating a factory, improving the factory itself becomes the job: failed runs are feedback signals routed back into the system."
  solutions:
    - "One agent per task: the team considered a single multi-skill agent, but maintenance and debugging overhead proved higher; they switched to one dedicated agent per task—each with its own prompt, context, and evals—covering bug reproduction, bug fixes, PR review, backports, doc updates, feature analysis, and feature implementation."
    - "Security from the start: operating on a public repository means treating issues, PRs, comments, and links inside them as untrusted. Each agent runs inside an isolated Vercel Sandbox with only the secrets needed for that task; an external proxy layer controls network access outside the sandbox; and the final line of defense is human review—nothing merges without approval from an AI SDK team member."
    - "Build value locally, then move to the cloud: the first agents ran via a local CLI for rapid iteration; once stable, they migrated to Functions, Queues, Blob, Sandbox, and Neon Postgres, triggered by GitHub webhooks and paired with a monitoring UI."
    - "End-to-end pipeline: classification (labeling with rationale), analysis (writing and running a probe to prove a missing capability, then authoring a spec), implementation (implementing the spec, opening a PR, and attaching E2E test evidence), automated review (rating side-effect, performance, and backward-compatibility risk), human review and merge, and backporting."
    - "Results after four-plus weeks in production: 25%–35% of weekly PRs merged to main are authored by factory agents; factory PRs account for over half of weekly merges on the v6 release line; over 75% of issues closed in July were closed by the factory; open issues fell from a late-June peak of 1,022 to 844 in early August, and open bugs dropped by ~25%."
    - "Every run ends as success, flawed, blocked, or manual. A flawed outcome drives better prompts, context, or new eval cases; blocked means supplying missing credentials, services, or dependencies in the environment; manual marks an intentional boundary that prompts the team to decide when it can be removed."
  scope: "Targeted at high-volume open-source projects with strict quality and security requirements. The factory runs in the open and is itself available as an open-source template."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Building a software factory for AI SDK](https://vercel.com/blog/building-a-software-factory-for-ai-sdk)（Vercel，2026-08-12）。

> [en] This article summarizes the key takeaways in the section order of the original piece; all rights belong to the original author. Read the full article here: [Building a software factory for AI SDK](https://vercel.com/blog/building-a-software-factory-for-ai-sdk) (Vercel, 2026-08-12).

## 背景

> [en] Background

- AI SDK 每周超过 2000 万次 npm 下载，仓库有超过 26,000 星。维护它要同时跟踪模型提供商、UI 框架、沙箱和 Harness 四类变化。
- 仓库每月新增 100 多个 issue；Anthropic 的 Opus 4.6 发布后 PR 出现拐点。到 6 月底，积压超过 1,000 个未关闭 issue 和近 800 个 PR。
- 团队没有试图扩大人力，而是构建软件工厂。上线四周后，它编写了合并 PR 的 25% 到 35%，并关闭 70% 到 80% 的 issue。

> [en]
> - AI SDK gets over 20 million npm downloads per week and has more than 26,000 GitHub stars. Maintaining it requires tracking four fast-moving areas: model providers, UI frameworks, sandboxes, and harnesses.
> - The repo receives over 100 new issues per month, and PR volume hit an inflection point after Anthropic released Opus 4.6. By late June, the backlog topped 1,000 open issues and nearly 800 PRs.
> - Rather than trying to scale headcount, the team built a software factory. Four weeks after launch, it authored 25%–35% of merged PRs and closed 70%–80% of issues.

## Deciding what type of factory to build（决定构建哪种工厂）

> [en] Deciding what type of factory to build

### Why not add more agents?（为什么不只是多用几个 Agent）

> [en] Why not add more agents?

- 原文提到 Mitchell Hashimoto 维护 Ghostty 时追求总有 Agent 在工作，并把每次 Agent 失败写进 AGENTS.md；Simon Willison 并行运行四个编码 Agent；审查机器人覆盖大量仓库；也有维护者选择屏蔽 AI 生成的提交。
- 这些做法都有帮助，但每个变更仍然要经过一个人类的注意力。团队认为人类问责仍是 Agent 工程中信任的核心，因此把审查者效率作为工厂的首要原则。

> [en]
> - The post cites Mitchell Hashimoto keeping an agent running on Ghostty and logging every agent failure into AGENTS.md, Simon Willison running four coding agents in parallel, review bots spanning many repos, and maintainers who choose to block AI-generated submissions.
> - These approaches help, yet every change still passes through one human's attention. Because the team views human accountability as the core of trust in agent engineering, they made reviewer efficiency the factory's top principle.

### What kind of automation fits AI SDK?（什么程度的自动化适合 AI SDK）

> [en] What kind of automation fits AI SDK?

- 软件工厂从完全自动化（Agent 写代码、发布、部署，没有人读代码），到 Codex、Claude Code 这类由人引导的 Harness，再到风险太高几乎不应自动化的软件。
- AI SDK 需要靠近谨慎的一端：质量和安全不可妥协，人类需要控制发布内容。工厂要围绕人类大幅自动化生命周期，而不是把人移出流程。

> [en]
> - Software factories span a spectrum from full automation (agents write, ship, and deploy code with no human reading it), to human-steered harnesses like Codex and Claude Code, to high-risk software that should barely be automated at all.
> - AI SDK belongs toward the cautious end: quality and security are non-negotiable, and humans must control what ships. The factory heavily automates the lifecycle around humans rather than removing them from the loop.

### How do we align automation and effort to risk?（如何让自动化和人力投入与风险对齐）

> [en] How do we align automation and effort to risk?

- 变更所需的人工审查深度随风险变化。
- 开源项目会收到社区的 issue 和 PR，不保证与项目目标一致或改动安全，风险越高，人类判断越关键。
- 目标是让工厂对每个变更给出关于契合度和风险的完整评估，附上完整的证据链：文档修复快速核验，定义清楚的提供商变更做重点验证，新的公共 API 深入审查。

> [en]
> - The depth of human review required for a change scales with its risk.
> - Open-source projects receive community issues and PRs with no guarantee of alignment or safety; the higher the risk, the more critical human judgment becomes.
> - The goal is for the factory to produce a thorough assessment of fit and risk for every change along with a complete chain of evidence: quick checks for doc fixes, targeted verification for well-defined provider changes, and deep review for new public APIs.

## What we built（构建了什么）

> [en] What we built

- ai-sdk-factory 自动处理 AI SDK 收到的 issue 和 PR，Agent 执行具体、可审查的任务；人类全程掌控，包括合并每个变更。
- 工厂是逐步构建的，从把 issue 分类为 bug、功能或文档更新开始。这一步既让团队看清积压的构成，也为后续专用 Agent 提供上下文。

> [en]
> - ai-sdk-factory automatically processes incoming issues and PRs for AI SDK, with agents handling concrete, reviewable tasks while humans stay in control throughout—including merging every change.
> - The factory was built incrementally, starting with triaging issues into bugs, features, or doc updates—giving the team visibility into the backlog's makeup while providing context for downstream specialist agents.

### Build one agent per task（每个任务一个 Agent）

> [en] Build one agent per task

- 分类 Agent 准确率足够后，团队尝试用一个带多种 skill 的 Agent 完成 bug 复现、修复和审查，很快发现长期维护和排查负担更高。
- 改为每个具体任务一个 Agent，每个新能力更容易推理、单独测试和调试，各有自己的提示、上下文和评测。
- 目前的专用 Agent 覆盖：bug 复现、bug 修复、PR 审查、backport、文档更新、功能分析和功能实现。

> [en]
> - Once the classification agent reached sufficient accuracy, the team tried a single multi-skill agent for bug reproduction, fixing, and review, but quickly found long-term maintenance and troubleshooting overhead to be higher.
> - Switching to one agent per specific task made every new capability easier to reason about, test independently, and debug, each with its own prompts, context, and evals.
> - Current specialist agents cover bug reproduction, bug fixes, PR review, backporting, documentation updates, feature analysis, and feature implementation.

### Secure everything from the start（从一开始就做安全）

> [en] Secure everything from the start

- 安全从第二个 Agent 开始实施，因为 bug 复现是工厂第一次执行不受自己控制的内容所产生的代码。
- 公开仓库的工厂必须假设输入受攻击者控制；威胁包括恶意代码变更、供应链攻击、资源耗尽、API 密钥外泄和提示外泄。
- 每个 Agent 运行在隔离的 Vercel Sandbox 中，包含代码、运行时和该任务所需的密钥；沙箱外的屏蔽层控制 Agent 的网络访问。
- 最后一道防线是人工审查：没有 AI SDK 团队成员批准，任何变更都不会合并。

> [en]
> - Security was introduced with the second agent, since bug reproduction was the first time the factory executed code derived from untrusted external content.
> - A factory on a public repository must assume inputs are attacker-controlled; threats include malicious code changes, supply chain attacks, resource exhaustion, API key exfiltration, and prompt leakage.
> - Each agent runs in an isolated Vercel Sandbox containing the code, runtime, and only the secrets needed for that task; an external proxy layer outside the sandbox controls network access.
> - The final line of defense is human review: no change merges without approval from an AI SDK team member.

### Build value locally, then move to the cloud（先在本地产生价值，再搬到云上）

> [en] Build value locally, then move to the cloud

- 最初几个 Agent 通过本地 CLI 运行，便于在发现不准确、遇到摩擦或尝试新想法时快速迭代。
- 多个步骤通过 CLI 稳定运行后，迁移到托管基础设施：Vercel Functions、Vercel Queues、Vercel Blob、Vercel Sandbox 和 Neon Postgres。
- GitHub webhook 把 issue 送入队列，worker 自动拉取并在沙箱中启动 Agent；监控界面跟踪并行运行并展示审查队列。

> [en]
> - The initial agents ran via a local CLI so the team could iterate quickly when spotting inaccuracies, hitting friction, or trying new ideas.
> - Once multiple stages ran reliably via the CLI, they migrated to managed infrastructure: Vercel Functions, Vercel Queues, Vercel Blob, Vercel Sandbox, and Neon Postgres.
> - GitHub webhooks enqueue issues, workers pick them up and launch agents in sandboxes, and a monitoring UI tracks parallel runs and surfaces the review queue.

## Shipping software through our factory（工厂如何交付软件）

> [en] Shipping software through our factory

- 以 7 月 24 日社区提出的「OpenAI web search 支持屏蔽域名」请求（issue #17898）为例，说明完整流程。

> [en]
> - Walks through the full pipeline using a July 24 community request to support blocked domains in OpenAI web search (issue #17898).

### Classification（分类）

> [en] Classification

- 第一个运行的 Agent 对 issue 和 PR 分类。此例中机器人在 issue 下评论并打上标签，以高置信度判定为 Feature，并给出分类理由。

> [en]
> - The first agent classifies issues and PRs. In this case, the bot commented on the issue, applied labels, classified it as a Feature with high confidence, and explained its reasoning.

### Analysis（分析）

> [en] Analysis

- 工厂中的 Agent 不预设功能请求或 bug 在技术上成立。分析 Agent 写了一个探针，确认 main 上缺少 blocked domains 支持，失败的探针作为证据写入分析。
- 分析 Agent 据此写出功能规格。

> [en]
> - Factory agents do not assume a feature request or bug report is technically valid. The analysis agent wrote a probe confirming blocked domains support was missing on main and included the failing probe as evidence in its analysis.
> - Based on that evidence, the analysis agent authored a feature specification.

### Implementation（实现）

> [en] Implementation

- 另一个 Agent 实现规格并开 PR，运行了真实的端到端测试：执行一次屏蔽 wikipedia.org 的 OpenAI web search，确认该域名不可达，测试作为额外证据附在 PR 上。

> [en]
> - Another agent implemented the spec, opened a PR, and ran a real E2E test—executing an OpenAI web search with wikipedia.org blocked to verify the domain was excluded—and attached the test as additional evidence on the PR.

### Automated review（自动审查）

> [en] Automated review

- 审查 Agent 为变更打分，没有发现问题后予以批准，并评估功能已完整实现：副作用风险低、性能风险无、向后兼容风险低。

> [en]
> - The review agent scored the change, approved it after finding no issues, and assessed the feature as completely implemented with low side-effect risk, no performance risk, and low backward-compatibility risk.

### Human review（人工审查）

> [en] Human review

- Lars 阅读 Agent 给出的证据链，审查代码变更，把 PR #18033 合并到 main。人类仍然审查并合并仓库中的每个 PR。

> [en]
> - Lars read through the agent's evidence chain, reviewed the code diff, and merged PR #18033 to main. Humans still review and merge every PR in the repository.

### Backporting（回合移植）

> [en] Backporting

- 合并后，工厂为 v6 和 v5 分别开了 backport PR #18035 和 #18036。v5 的 backport 没有干净应用，工厂 Agent 标记并提交了冲突状态，找出并验证修复，十七分钟后推送。审查后两个 backport 都被合并。

> [en]
> - After merge, the factory opened backport PRs #18035 for v6 and #18036 for v5. The v5 backport did not apply cleanly, so the factory agent flagged and committed the conflict state, worked out and verified a fix, and pushed it 17 minutes later. Both backports were merged after review.

## Results（结果）

> [en] Results

- 每周合并到 main 的 PR 中，25% 到 35% 由 ai-sdk-factory 的 Agent 编写。
- 工厂 PR 占 v6 发布线每周合并的一半以上，v5 类似。backport 过去因为处理合并冲突不值得而常被跳过，现在 v5 和 v6 得到更好的支持。
- 7 月关闭的 issue 中超过 75% 由工厂关闭。未关闭 issue 从 6 月底峰值 1,022 降到 8 月初的 844，未关闭 bug 减少约 25%。

> [en]
> - Between 25% and 35% of weekly PRs merged to main are written by ai-sdk-factory agents.
> - Factory PRs make up more than half of weekly merges on the v6 release line, with v5 seeing similar numbers. Backports that were previously skipped because resolving merge conflicts was not worth the effort now give v5 and v6 much better support.
> - Over 75% of issues closed in July were closed by the factory. Open issues dropped from a late-June peak of 1,022 to 844 in early August, and open bugs fell by ~25%.

## Improving the factory becomes the job（改进工厂成为工作本身）

> [en] Improving the factory becomes the job

- 每次运行以四种结果之一结束：success、flawed、blocked 或 manual。只有 success 会发布，其余都是重新进入系统的信号。
- flawed 表示 Agent 产出了错误的东西，修法是更好的提示、更好的上下文或新的评测用例。
- blocked 表示环境缺少凭据、服务或依赖，修法是补齐。
- manual 标记有意划定的边界，促使团队判断工厂的改进是否足以移除它。
- 这些修复都会扩大自动化边界。作者认为，这和团队维护测试套件与流水线的纪律相同，只是对象从检查工作的系统变成了执行工作的系统；在 Agent 定义软件开发生命周期的世界里，改进工厂会成为标准的工程工作。

> [en]
> - Every run terminates in one of four states: success, flawed, blocked, or manual. Only success ships; the other three feed back into the system as signals.
> - flawed means the agent produced the wrong output, fixed through better prompts, better context, or new eval cases.
> - blocked means the environment lacked credentials, services, or dependencies, fixed by provisioning them.
> - manual marks an intentional boundary, prompting the team to judge when factory improvements are sufficient to remove it.
> - Each fix expands the boundary of automation. The authors note this is the same engineering discipline teams already apply to test suites and CI pipelines—except the system being maintained now executes the work rather than just checking it; in a world where agents define the SDLC, improving the factory becomes standard engineering work.
