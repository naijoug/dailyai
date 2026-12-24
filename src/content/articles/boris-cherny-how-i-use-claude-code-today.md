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
---
本文为细读要点，按原帖顺序整理，版权归原作者所有。完整内容请阅读原文：[This is how I use Claude Code today](https://x.com/bcherny/status/2135821781680509089)（Boris Cherny，2026-12-23）。

## 开篇

- Boris 说自己在 2024 年创建了 Claude Code，此后团队上线了很多新功能，模型也变得更强；距离他上次分享用法已经过去一段时间，他现在的用法和一年前不同。

## 1/ 95% 的工作在 Projects，5% 在 Tag

- 过去他开很多终端标签页、维护同一仓库的多个检出，在它们之间轮换以保证 Claude 不被卡住，但这会分散注意力。
- 现在他同时推进几个 Projects，交给它们大任务；Claude 调度子智能体完成工作，需要帮助时再找他，一次完成的工作量比单个会话更多。
- 不用 Projects 时他在 Slack 里用 Tag，已经很少用 CLI，不过仍有不少同事更喜欢 CLI。入口是 Claude 桌面应用 Code 标签页里的新建项目。

## 2/ 所有工作都在云端运行

- 两年前 Claude Code 的魅力在于本地运行，但后来出现了痛点：必须开着笔记本、维护多个本地检出并清理旧的 git worktree、多个并行 tsc 导致笔记本崩溃。
- 约六个月前他把工作全部迁到云端，经过一些配置后这些问题消失，Claude 可以长时间无人值守运行。

## 3/ 所有任务都用 auto mode

- auto mode 用第二个 Claude 判断某个工具调用是否应当放行，让 Claude 在不需要人盯着的情况下运行更久；它免费且所有套餐默认包含。
- 用得越多它越聪明；如果误拦了本该允许的操作，可以运行 /permissions 让它这次或以后都放行。

## 4/ 给 Claude 自检的手段

- 他认为这是一年后依然同样重要的一条建议：让 Claude 能端到端测试自己的工作，结果会好得多，它能发现 bug、测试边界情况并修正视觉不一致。
- 推荐做法是创建一个名为 "verify" 的技能并写好说明，放进相应的 .claude/skills/ 目录，可以有多个，也可以嵌套。

## 5/ 大量使用 routines

- routines 让 Claude 按计划工作而无需人查看。他每周用它做维护类任务，例如删除死代码、模糊测试找崩溃、内联已上线的实验、修复不稳定测试、优化 CI 速度、减小打包体积、保持文档更新。
- 启动 routine 只需直接告诉 Claude 或 Tag，不必精心打磨提示词。

## 6/ 告诉 Claude 想要什么，但不要过于具体

- 他对比了修复不稳定测试的两种提示：差的写法逐步规定审计哪些测试、运行几次、记录到哪里、再开新 agent 检查；好的写法是「fix the root causes for all our flakies. use the data from ci to find flakes. be exhaustive. do it weekly.」

## 7/ 把我的工具和 MCP 交给 Claude

- Claude 判断错误或看不到全局，往往是因为上下文不够；他会问：Claude 需要哪些上下文才能做得更好？
- 他让 Claude Code 在每个会话中都能访问 GitHub、Datadog、Slack、BigQuery、Google Docs 等团队日常使用的工具，使 Claude 看到和他相同的上下文。

## 8/ 在代码中记录产品原则、设计原则和威胁模型

- 他开始尝试在仓库中放置 docs/PRODUCT.md、docs/DESIGN.md、docs/SECURITY.md，让团队成员和 Claude 共享原则，使模型按团队的方式做事。
- 威胁模型尤其有用：没有它时 Claude 可能假设最坏情况而过于保守。

## 9/ 自动化代码审查、stewarding 和批准

- 在 Anthropic，大部分代码审查、stewarding 和 PR 批准由 Claude 完成；这不仅减轻了人的评审负担，而且因为 Claude 的审查比人更细致，可靠性和质量反而提高了。
- 可以指定投入程度，或在会话中运行 "/code-review medium"（或其他程度）；他本人把所有审查放在 CI 中运行。

## 10/ 用 Claude 优化一切

- 从 Opus 4.8 起，他发现 Claude 非常擅长优化，用于加快 CI、减小打包体积、提升产品性能等，并建议与第 4 条结合。
- 示例包括「optimize 90th percentile ci time to be <5 mins, and keep tuning it weekly」。

## 11/ 让 Claude 生成讲解视频和 artifact

- 接触新代码库或让 Claude 构建复杂系统时，他喜欢用交互式 artifact 和视频获得对代码的整体理解，并追问权衡、关键决策和核心系统；这些 artifact 也常被放进代码审查、分享给同事讨论技术设计。

## 12/ 向 Claude 提出我认为太难的事

- 他认为这是人们最容易做错的一条：很多人仍像刚开始时那样使用大模型，但 Claude 每隔几个月就会随新模型变强，能交给 Opus 5.6 的工作与 Opus 4 能做的小任务完全不同。
- 建议下次提示时提出更大版本的需求；如果 Claude 暂时做不到，过一两个月再试。
