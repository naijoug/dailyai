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
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/)（Lydia Hallie，claude.dev，2026-12-16）。

## 引言

- 年初的会话常用 Opus 4.5 这类模型，它会更早停下，需要不断提醒「继续」、纠正，或在 CLAUDE.md 中加入 IMPORTANT。当时 auto mode 还不存在，几乎每个工具调用都要手动批准，或者冒险使用 --dangerously-skip-permissions。
- 今天 Claude Code 团队很多人同时运行多个会话，有些在云端运行数小时并沿途自行验证，甚至由会话编排其他会话。
- 文章按四部分组织：指令、批准、检查、编排。

## Remove unnecessary instructions（删除不必要的指令）

- 用 /doctor prompt-audit 审查并提出修改建议；保留的规则最好说明原因，例如说明某条规则背后的理由，也让 Claude 知道哪里不需要它。
- CLAUDE.md 中的 never 或 always 仍由模型判断，真正不能违反的需要 deny 规则、hook 或 CI 检查。

## Let auto mode approve commands（让 auto mode 批准命令）

- 今年早些时候 Claude Code 默认手动模式；八月起 auto mode 开始成为默认权限模式。
- auto mode 对几乎所有非只读、非项目内文件编辑的操作运行一个单独的分类器（本质上是第二个模型）：允许运行测试、安装 lock 文件中已有依赖等它认为安全的命令，默认拦截未被要求的 force push 或 git reset --hard。
- 如果它认为命令不安全就拦截，Claude 可以尝试别的做法；连续三次（或累计二十次）被拦截后会请你批准。
- 可以运行 claude auto-mode defaults 查看内置规则。

## Set deny rules for what you can't undo（为无法撤回的事设置 deny 规则）

- 例如不希望 Claude 读取 .env：默认情况下 auto mode 会允许，加上 deny 规则后 Claude 无法读取，cat .env 也打不开。
- 在对话中告诉 Claude「我看过之前不要推送」，分类器会把它当作边界，但长会话中这条消息可能在压缩后消失。
- 注意要从仓库根目录启动 Claude Code，它只在启动目录查找 .claude/settings.json。

## Run commands in a sandbox（在沙箱中运行命令）

- npm test 看起来无害，也不会提到 .env，但脚本运行时会执行你没写过的代码，例如依赖或 Claude 临时写的脚本；如果这些代码被攻破，可能读取 env 文件或 SSH 密钥并发送出去。
- 又不能直接禁止 npm test，因为这是 Claude 检查自己工作的方式，所以要限制它的副作用，也就是限制运行环境。
- 开启 /sandbox 后，deny 规则也会在操作系统层面执行，依赖尝试打开 env 文件时会被拦截；默认还会阻止写出项目目录之外（临时目录除外）。

## Run long sessions in the cloud（在云端运行长时间会话）

- 沙箱只覆盖 Claude 运行的 shell 命令及其启动的进程，Claude 自身的文件工具、MCP server 和 hook 仍在本机运行。
- 云会话中，.env（只要没提交过）和 SSH 密钥都不在机器上；GitHub token 默认也不在，只有请求离开机器后才加上。其他 API key 可以作为 network secret 添加，Claude 能使用但看不到。默认网络访问限于包仓库和 GitHub 等，其他域名需要显式添加。
- 建议每个项目配置一个云环境，重点关注四项设置：网络访问、允许的域名、setup script、环境变量（以及 network secret）。

## Add checks Claude has to pass（加入 Claude 必须通过的检查）

- 同一个提示，一次运行可能迁移了认证却留下旧 API，另一次只迁移了新登录，还有一次让所有人登出。加入能判定通过或失败的检查（测试、构建、截图），出问题的运行就会失败并寻找别的办法。
- 先写测试：改代码前让 Claude 把「完成」写成验收测试，例如迁移后用户保持登录。这些测试需要人审，但比最后审整个改动短得多。
- 测试类型很重要：单元测试可能全部通过而功能是坏的。作者引用 Addy Osmani 的分类：端到端测试走真实流程；属性测试生成大量输入尝试打破恒成立的性质；差异测试把相同输入交给新旧代码并比较结果，适合迁移。

## Run your checks in a hook（在 hook 中运行检查）

- 在提示中要求 Claude 展示实际输出，或设置 /goal 让模型每轮后检查是否达成，都不是保证。
- hook 是 Claude Code 在特定时机运行的脚本，例如每次编辑后运行 linter，或在 Claude 想停止时运行测试。
- Stop hook 的退出码：0 表示检查通过，可以停止；2 表示检查失败，Claude 不能停止，会读取 stderr 并重试；1 或其他值会被当作 hook 本身出错，Claude 直接结束。测试失败通常退出码为 1，所以需要自己转成 exit 2，并把输出写到 stderr。

## Run the same CI on every PR（每个 PR 运行同一套 CI）

- 多个会话各自在独立机器上工作，最终都会开 PR；CI 对每个 PR 运行相同检查，无论会话如何配置。
- 开启 auto-fix 后，Claude 能看到检查失败或审查评论并回去修复。
- Claude 能改代码，也能改测试，可能为了让测试通过而修改测试。可以用 CODEOWNERS 指定哪些文件的改动需要谁批准，但只有分支规则要求这项审查时才会阻止合并。
- CI 在 Claude 推送后就会运行，并能访问仓库 secrets；部署密钥应移到只有默认分支能使用的 GitHub environment。

## Let Claude review every PR first（让 Claude 先审查每个 PR）

- CI 只能发现写了检查的问题，而没人能读完几十个会话产出的每一行。
- Claude Code 团队的每个 PR 都先由 Claude 审查，这是与写代码不同的会话，带着全新上下文；另有一组 Agent 复核它发现的每个 bug。
- 可以用 REVIEW.md 告诉审查者代码中什么重要，由代码负责人来写，不必很长。要提醒它忽略吹毛求疵的问题：人可以忽略 nit，但 Claude 会去修，于是又产生新提交和新一轮审查；团队有一个 PR 一夜之间经历了五十多轮审查和修复。

## Let one session start the others（让一个会话启动其他会话）

- 由一个主会话作为编排者：告诉它要做什么，它拆分任务、为每个任务启动会话并跟踪返回结果。
- Claude Code Projects 中这个主会话叫 coordinator，为每个任务启动一个 thread；thread 默认在云端独立机器上运行，准备好后汇报，并持续关注它的 PR。
- 这样不必为每个会话写提示，而是一次性写下这里的工作方式，之后只说明要做什么，以及 Claude 无法从代码中得知的信息。

## Give Claude a bigger task（交给 Claude 更大的任务）

- 过去亲自做的事大多已转移到模型、harness 或环境：引导交给模型，批准交给 auto mode，拒绝交给 deny 规则和环境，检查交给测试、hook、CI 和全新的审查者，启动会话由人或主会话完成。人仍然负责启动第一个会话，并审查产出。
- 建议把检查和 CI 配置到不通过就不能合并，把环境限制到 Claude 只能访问任务所需的东西，然后观察会话在哪里卡住或需要你，那就是下一个可以交出去的部分。
