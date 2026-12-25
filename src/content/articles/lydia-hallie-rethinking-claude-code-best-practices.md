---
title: "Rethinking Claude Code best practices"
title_tr: "重新思考 Claude Code 最佳实践"
author: "Lydia Hallie (Claude Code 团队)"
source_url: "https://claude.dev/blog/rethinking-claude-code-best-practices/"
published: "2026-12-16"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "Claude Code 的最佳实践今年发生了很大变化：过去重点在提示词，开发者基本处于循环中，逐步引导、批准命令、检查输出。现在模型能连续工作数小时，很多人同时运行多个会话，有的在云端运行并自行验证，逐步骤人工介入已不可行。"
  viewpoints:
    - "最佳实践从提示词转向了你的配置（setup）：确保长时间运行的会话安全，并最终得到通过你自己验证的高质量代码。"
    - "凡是人退出循环的地方，都需要别的东西接手：模型本身、harness（Claude Code），或运行环境。"
    - "判断是否需要规则的问题是：如果 Claude 这一步做错一次，你能撤回吗？写错代码可以回滚，丢掉未提交的改动或读取密钥则无法撤回。"
    - "提示不是保证：长会话中的指令可能在上下文压缩后丢失，所以必须执行的限制和检查应放在 harness 和 hook 中。"
  solutions:
    - "删除不必要的指令：可用 /doctor prompt-audit 查看建议的修改，换新模型时值得再做一次；保留的规则说明原因；CLAUDE.md 里的 never/always 仍取决于模型，真正不能违反的应写成 deny 规则、hook 或 CI 检查。"
    - "让 auto mode 批准命令：auto mode 用单独的分类器判断命令是否安全；如果它反复拦截你知道安全的操作，可以在 autoMode 设置中告诉它你信任什么。"
    - "对无法撤回的操作用 deny 规则：deny 规则在 auto mode 分类器之前检查，写在仓库根目录的 .claude/settings.json，团队所有人生效。"
    - "在沙箱中运行命令：deny 规则只能看到命令本身，看不到它运行后做什么；/sandbox 由操作系统限制命令及其启动的一切能读写哪些文件、访问哪些主机。"
    - "长时间会话放到云端：云会话在独立机器上运行仓库的全新副本，合上笔记本后继续运行；Claude 自身的文件工具、MCP server 和 hook 不在本地沙箱覆盖范围内。"
    - "加入 Claude 必须通过的检查：改代码前让它先把「完成」写成验收测试；用 Stop hook 在它想结束时运行测试，失败时以退出码 2 阻止结束并把错误输出给它。"
    - "每个 PR 跑同一套 CI，用 CODEOWNERS 保护测试等关键文件；让 Claude 先审查每个 PR，用 REVIEW.md 告诉审查者什么重要；再进一步由一个主会话作为编排者启动其他会话。"
  scope: "文章面向使用 Claude Code 做长时间会话的个人和团队，并附有可直接粘贴的示例提示，其中一个会检查现有配置并协助补齐缺失部分。部分功能（如 Projects）处于测试阶段，推出范围有限。"
takeaways_en:
  problem: "Best practices for Claude Code have shifted dramatically this year: earlier advice centered on prompting while developers stayed inside the loop—steering step by step, approving commands, and inspecting outputs. Now models can work continuously for hours, many people run multiple sessions in parallel—some in the cloud verifying their own work—making step-by-step human intervention impractical."
  viewpoints:
    - "Best practices have shifted from prompts to your setup: keeping long-running sessions safe while producing high-quality code that passes your own verification."
    - "Wherever the human steps out of the loop, something else has to take over: the model itself, the harness (Claude Code), or the execution environment."
    - "The test for whether you need a rule is simple: if Claude gets this step wrong once, can you undo it? Bad code can be reverted, whereas losing uncommitted changes or reading secrets cannot."
    - "Prompts are not guarantees: instructions in long sessions can vanish after context compaction, so hard constraints and required checks belong in the harness and hooks."
  solutions:
    - "Remove unnecessary instructions: run /doctor prompt-audit for suggested edits and repeat it when switching to a newer model; explain the rationale behind rules you keep; never/always in CLAUDE.md still relies on model judgment, so true non-negotiables belong in deny rules, hooks, or CI checks."
    - "Let auto mode approve commands: auto mode runs a separate classifier to judge whether a command is safe; if it repeatedly blocks operations you trust, configure what you trust in autoMode settings."
    - "Use deny rules for irreversible actions: deny rules are evaluated before the auto mode classifier and live in .claude/settings.json at the repo root so they apply to the entire team."
    - "Run commands in a sandbox: deny rules only see the command string, not what the process does after starting; /sandbox uses the OS to restrict which files and hosts a command and its child processes can access."
    - "Move long sessions to the cloud: cloud sessions run a fresh copy of the repo on an isolated machine and keep going after you close your laptop; Claude's own file tools, MCP servers, and hooks are not covered by the local sandbox."
    - "Add checks Claude must pass: before changing code, have it express \"done\" as acceptance tests; use a Stop hook to run tests when it tries to finish, exiting with code 2 on failure to block stopping and feed the error output back."
    - "Run the same CI on every PR and protect critical files like tests with CODEOWNERS; let Claude review every PR first using REVIEW.md to define what matters; go further by having one orchestrator session launch and track other sessions."
  scope: "Aimed at individuals and teams running long Claude Code sessions, complete with copy-pasteable prompt examples—including one that audits your current setup and helps fill gaps. Some features (such as Projects) are in beta with limited rollout."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/)（Lydia Hallie，claude.dev，2026-12-16）。

> [en] Reading notes organized in the original section order. All rights belong to the original author. Read the full article: [Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/) (Lydia Hallie, claude.dev, 2026-12-16).

## 引言

> [en] Introduction

- 年初的会话常用 Opus 4.5 这类模型，它会更早停下，需要不断提醒「继续」、纠正，或在 CLAUDE.md 中加入 IMPORTANT。当时 auto mode 还不存在，几乎每个工具调用都要手动批准，或者冒险使用 --dangerously-skip-permissions。
- 今天 Claude Code 团队很多人同时运行多个会话，有些在云端运行数小时并沿途自行验证，甚至由会话编排其他会话。
- 文章按四部分组织：指令、批准、检查、编排。

> [en]
> - Earlier in the year, sessions typically used models like Opus 4.5, which stopped sooner and required constant nudges to "keep going," manual corrections, or IMPORTANT callouts in CLAUDE.md. Auto mode did not exist yet, so nearly every tool call needed manual approval—or the risky --dangerously-skip-permissions flag.
> - Today, many people on the Claude Code team run multiple sessions simultaneously, some running for hours in the cloud while verifying their own work along the way, and even sessions orchestrating other sessions.
> - The article is organized into four parts: instructions, approvals, checks, and orchestration.

## Remove unnecessary instructions（删除不必要的指令）

> [en] Remove unnecessary instructions

- 用 /doctor prompt-audit 审查并提出修改建议；保留的规则最好说明原因，例如说明某条规则背后的理由，也让 Claude 知道哪里不需要它。
- CLAUDE.md 中的 never 或 always 仍由模型判断，真正不能违反的需要 deny 规则、hook 或 CI 检查。

> [en]
> - Use /doctor prompt-audit to audit instructions and surface suggested edits; for rules you keep, explain why they exist so Claude also knows where they do not apply.
> - Never or always rules in CLAUDE.md still depend on model judgment; constraints that must never be violated require deny rules, hooks, or CI checks.

## Let auto mode approve commands（让 auto mode 批准命令）

> [en] Let auto mode approve commands

- 今年早些时候 Claude Code 默认手动模式；八月起 auto mode 开始成为默认权限模式。
- auto mode 对几乎所有非只读、非项目内文件编辑的操作运行一个单独的分类器（本质上是第二个模型）：允许运行测试、安装 lock 文件中已有依赖等它认为安全的命令，默认拦截未被要求的 force push 或 git reset --hard。
- 如果它认为命令不安全就拦截，Claude 可以尝试别的做法；连续三次（或累计二十次）被拦截后会请你批准。
- 可以运行 claude auto-mode defaults 查看内置规则。

> [en]
> - Earlier this year Claude Code defaulted to manual approvals; starting in August, auto mode became the default permission mode.
> - Auto mode runs a separate classifier (essentially a second model) over nearly all actions that are neither read-only nor in-project file edits: it allows safe commands like running tests or installing dependencies already in a lockfile, while blocking unrequested force pushes or git reset --hard by default.
> - When a command is blocked as unsafe, Claude can try an alternative approach; after three consecutive blocks (or twenty total), it asks you for approval.
> - Run claude auto-mode defaults to inspect the built-in rules.

## Set deny rules for what you can't undo（为无法撤回的事设置 deny 规则）

> [en] Set deny rules for what you can't undo

- 例如不希望 Claude 读取 .env：默认情况下 auto mode 会允许，加上 deny 规则后 Claude 无法读取，cat .env 也打不开。
- 在对话中告诉 Claude「我看过之前不要推送」，分类器会把它当作边界，但长会话中这条消息可能在压缩后消失。
- 注意要从仓库根目录启动 Claude Code，它只在启动目录查找 .claude/settings.json。

> [en]
> - For example, if you do not want Claude reading .env: auto mode allows it by default, whereas adding a deny rule blocks Claude from reading it—even via cat .env.
> - Telling Claude in chat "don't push until I review" is respected by the classifier as a boundary, but in a long session that message can disappear after compaction.
> - Be sure to start Claude Code from the repository root, as it only looks for .claude/settings.json in the launch directory.

## Run commands in a sandbox（在沙箱中运行命令）

> [en] Run commands in a sandbox

- npm test 看起来无害，也不会提到 .env，但脚本运行时会执行你没写过的代码，例如依赖或 Claude 临时写的脚本；如果这些代码被攻破，可能读取 env 文件或 SSH 密钥并发送出去。
- 又不能直接禁止 npm test，因为这是 Claude 检查自己工作的方式，所以要限制它的副作用，也就是限制运行环境。
- 开启 /sandbox 后，deny 规则也会在操作系统层面执行，依赖尝试打开 env 文件时会被拦截；默认还会阻止写出项目目录之外（临时目录除外）。

> [en]
> - npm test looks harmless and never mentions .env, yet running it executes code you didn't write—such as dependencies or temporary scripts written by Claude; if compromised, that code could read env files or SSH keys and exfiltrate them.
> - You can't simply ban npm test because that is how Claude verifies its work, so you restrict its side effects by constraining the execution environment.
> - With /sandbox enabled, deny rules are also enforced at the OS level so dependencies attempting to open env files are blocked; writes outside the project directory (except temp directories) are blocked by default too.

## Run long sessions in the cloud（在云端运行长时间会话）

> [en] Run long sessions in the cloud

- 沙箱只覆盖 Claude 运行的 shell 命令及其启动的进程，Claude 自身的文件工具、MCP server 和 hook 仍在本机运行。
- 云会话中，.env（只要没提交过）和 SSH 密钥都不在机器上；GitHub token 默认也不在，只有请求离开机器后才加上。其他 API key 可以作为 network secret 添加，Claude 能使用但看不到。默认网络访问限于包仓库和 GitHub 等，其他域名需要显式添加。
- 建议每个项目配置一个云环境，重点关注四项设置：网络访问、允许的域名、setup script、环境变量（以及 network secret）。

> [en]
> - The local sandbox only covers shell commands run by Claude and the processes they spawn; Claude's own file tools, MCP servers, and hooks still run on your host machine.
> - In cloud sessions, .env (assuming it was never committed) and SSH keys aren't on the machine at all; the GitHub token isn't present either and is only attached after requests leave the machine. Other API keys can be configured as network secrets that Claude can use without seeing. Default network access is limited to package registries, GitHub, and similar hosts; other domains must be explicitly allowlisted.
> - Configure one cloud environment per project, focusing on four settings: network access, allowed domains, setup script, and environment variables (plus network secrets).

## Add checks Claude has to pass（加入 Claude 必须通过的检查）

> [en] Add checks Claude has to pass

- 同一个提示，一次运行可能迁移了认证却留下旧 API，另一次只迁移了新登录，还有一次让所有人登出。加入能判定通过或失败的检查（测试、构建、截图），出问题的运行就会失败并寻找别的办法。
- 先写测试：改代码前让 Claude 把「完成」写成验收测试，例如迁移后用户保持登录。这些测试需要人审，但比最后审整个改动短得多。
- 测试类型很重要：单元测试可能全部通过而功能是坏的。作者引用 Addy Osmani 的分类：端到端测试走真实流程；属性测试生成大量输入尝试打破恒成立的性质；差异测试把相同输入交给新旧代码并比较结果，适合迁移。

> [en]
> - Given the same prompt, one run might migrate auth while leaving the old API behind, another might migrate only new logins, and another might log everyone out. Adding pass/fail checks (tests, builds, screenshots) ensures flawed runs fail and try another approach.
> - Write tests first: before changing code, have Claude express "done" as acceptance tests—such as users staying signed in after migration. A human still reviews those tests, which is far shorter than reviewing the entire final diff.
> - Test type matters: unit tests can all pass while the feature is broken. Citing Addy Osmani's taxonomy: end-to-end tests exercise real flows; property tests generate wide inputs to break invariants; differential tests feed identical inputs to old and new code and compare outputs, making them ideal for migrations.

## Run your checks in a hook（在 hook 中运行检查）

> [en] Run your checks in a hook

- 在提示中要求 Claude 展示实际输出，或设置 /goal 让模型每轮后检查是否达成，都不是保证。
- hook 是 Claude Code 在特定时机运行的脚本，例如每次编辑后运行 linter，或在 Claude 想停止时运行测试。
- Stop hook 的退出码：0 表示检查通过，可以停止；2 表示检查失败，Claude 不能停止，会读取 stderr 并重试；1 或其他值会被当作 hook 本身出错，Claude 直接结束。测试失败通常退出码为 1，所以需要自己转成 exit 2，并把输出写到 stderr。

> [en]
> - Asking Claude in a prompt to show real output—or setting /goal so the model checks progress after each turn—is still not a guarantee.
> - Hooks are scripts Claude Code runs at specific lifecycle points, such as running a linter after every edit or running tests when Claude tries to stop.
> - Stop hook exit codes: 0 means checks passed and Claude may stop; 2 means checks failed, blocking Claude from stopping so it reads stderr and retries; 1 or any other code is treated as a hook error and lets Claude exit. Since failing tests usually exit with 1, convert that to exit 2 and write output to stderr.

## Run the same CI on every PR（每个 PR 运行同一套 CI）

> [en] Run the same CI on every PR

- 多个会话各自在独立机器上工作，最终都会开 PR；CI 对每个 PR 运行相同检查，无论会话如何配置。
- 开启 auto-fix 后，Claude 能看到检查失败或审查评论并回去修复。
- Claude 能改代码，也能改测试，可能为了让测试通过而修改测试。可以用 CODEOWNERS 指定哪些文件的改动需要谁批准，但只有分支规则要求这项审查时才会阻止合并。
- CI 在 Claude 推送后就会运行，并能访问仓库 secrets；部署密钥应移到只有默认分支能使用的 GitHub environment。

> [en]
> - Multiple sessions working on separate machines all converge on opening PRs; CI runs the exact same checks on every PR regardless of how each session was configured.
> - With auto-fix enabled, Claude sees failing checks or review comments and goes back to fix them.
> - Because Claude can edit tests as well as source code, it may alter tests to make them pass. Use CODEOWNERS to require specific approvals for sensitive files—keeping in mind it only blocks merges when enforced by branch protection rules.
> - CI runs as soon as Claude pushes and has access to repository secrets; move deployment secrets into a GitHub environment restricted to the default branch.

## Let Claude review every PR first（让 Claude 先审查每个 PR）

> [en] Let Claude review every PR first

- CI 只能发现写了检查的问题，而没人能读完几十个会话产出的每一行。
- Claude Code 团队的每个 PR 都先由 Claude 审查，这是与写代码不同的会话，带着全新上下文；另有一组 Agent 复核它发现的每个 bug。
- 可以用 REVIEW.md 告诉审查者代码中什么重要，由代码负责人来写，不必很长。要提醒它忽略吹毛求疵的问题：人可以忽略 nit，但 Claude 会去修，于是又产生新提交和新一轮审查；团队有一个 PR 一夜之间经历了五十多轮审查和修复。

> [en]
> - CI only catches issues you already wrote checks for, yet no human can read every line produced by dozens of sessions.
> - Every PR on the Claude Code team is reviewed first by Claude in a separate session with fresh context, while another group of agents double-checks each bug it flags.
> - Use REVIEW.md—authored by code owners and kept concise—to tell the reviewer what matters in the codebase. Remind it to ignore nitpicks: humans ignore nits, whereas Claude will fix them, triggering new commits and another review round; one team PR went through over fifty review-and-fix cycles overnight.

## Let one session start the others（让一个会话启动其他会话）

> [en] Let one session start the others

- 由一个主会话作为编排者：告诉它要做什么，它拆分任务、为每个任务启动会话并跟踪返回结果。
- Claude Code Projects 中这个主会话叫 coordinator，为每个任务启动一个 thread；thread 默认在云端独立机器上运行，准备好后汇报，并持续关注它的 PR。
- 这样不必为每个会话写提示，而是一次性写下这里的工作方式，之后只说明要做什么，以及 Claude 无法从代码中得知的信息。

> [en]
> - Use one main session as an orchestrator: tell it what needs to be done, and it splits the work, spawns a session per task, and tracks what comes back.
> - In Claude Code Projects, this main session is called the coordinator and launches a thread for each task; threads run by default on isolated cloud machines, report back when ready, and keep watching their PRs.
> - Instead of crafting prompts for every session, you document how your project works once, then only specify what to do plus context Claude cannot infer from the codebase.

## Give Claude a bigger task（交给 Claude 更大的任务）

> [en] Give Claude a bigger task

- 过去亲自做的事大多已转移到模型、harness 或环境：引导交给模型，批准交给 auto mode，拒绝交给 deny 规则和环境，检查交给测试、hook、CI 和全新的审查者，启动会话由人或主会话完成。人仍然负责启动第一个会话，并审查产出。
- 建议把检查和 CI 配置到不通过就不能合并，把环境限制到 Claude 只能访问任务所需的东西，然后观察会话在哪里卡住或需要你，那就是下一个可以交出去的部分。

> [en]
> - Most of what you used to do by hand has moved to the model, harness, or environment: steering goes to the model, approvals to auto mode, refusals to deny rules and the environment, checks to tests, hooks, CI, and a fresh reviewer, and launching sessions to either a human or an orchestrator session. Humans still kick off the first session and review the output.
> - Set up checks and CI so nothing merges without passing, restrict the environment to only what the task requires, then watch where sessions stall or need you—that is the next piece you can hand off.
