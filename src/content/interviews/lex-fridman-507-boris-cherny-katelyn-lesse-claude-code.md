---
title: "#507 – Anthropic, Claude, Claude Code, AI Agents & the Future of Programming"
title_tr: "#507｜Anthropic、Claude、Claude Code、AI Agent 与编程的未来"
show: "Lex Fridman Podcast"
kind: "podcast"
guests: ["Boris Cherny", "Katelyn Lesse"]
company: "Anthropic"
date: "2026-12-20T18:00:00+08:00"
url: "https://lexfridman.com/boris-cherny-katelyn-lesse"
duration: "02:33:07"
lang: "en"
products: ["claude-code", "claude"]
tags: ["Agents", "Dev Tools", "Industry"]
score: 5
summary: "Claude Code 负责人 Boris Cherny 与 Claude 平台工程负责人 Katelyn Lesse 详谈 Claude 已包办 100% Claude Code 代码编写、工程师不再逐行读代码后的工作流演进，以及多 Agent 协作与软件工程的未来。"
summary_tr: "Claude Code lead Boris Cherny and Claude platform engineering lead Katelyn Lesse discuss how Claude has written 100% of Claude Code for about a year, how engineers work after stopping line-by-line code reading, and the future of multi-agent software engineering."
---
## 要点

- **Claude 已包办 100% 的 Claude Code 代码编写**：Boris Cherny 透露，外界此前听到的「90%」其实偏保守，过去大约一年里 Claude Code 的实际代码编写已基本是 100% 由 AI 完成，转折点始于 2025 年底 Opus 4.5 时代离开传统 IDE Tab 补全的工作方式。
  > [en] **Claude has written 100% of Claude Code for roughly a year**: Boris Cherny revealed the publicly cited 90% figure was conservative—AI has been writing 100% of Claude Code for about a year, starting with the late-2025 Opus 4.5 shift away from traditional IDE tab-autocomplete.
- **从逐行读代码到按领域分层审查**：Boris 表示自己大约半年前就不再逐行阅读生成的代码，但同时强调是否需要人工深读取决于系统领域——例如 Katelyn Lesse 团队负责的 Messages API、鉴权与 MCP 等高并发分布式平台基础设施仍需要更严格的人类把关。
  > [en] **Domain-dependent code review after stopping line-by-line reading**: Boris noted he stopped reading generated code about six months ago, while stressing that platform-critical distributed systems—such as the Messages API, auth, and MCP layers Katelyn Lesse's team runs—still require deeper human scrutiny.
- **工程师的时间从实现细节转向跨团队协作与 Agent 调度**：Katelyn Lesse 指出，当工程师把繁琐的集成与实现工作交给并发和持久化 Agent 后，日常精力更多转向调度 Agent、响应需要人工拍板的节点，以及与人类团队之间的协作对齐。
  > [en] **Engineering time shifts from implementation to agent orchestration and human coordination**: Katelyn Lesse explained that once concurrent and persistent agents take over in-the-weeds integration and implementation work, engineers spend more of their day steering agents and coordinating with other human teams.

## 原话金句

> "It's actually been 100% for about a year." — Boris Cherny (00:05:08)
> [zh] 「其实已经 100% 由 AI 写了大约一年了。」—— Boris Cherny（00:05:08）

> "I stopped reading the code maybe six months ago. I think most programmers I know don't really read the code anymore. There are still people that do, and there are still parts of the system where you need to, especially for the kinds of code Katelyn's team works on." — Boris Cherny (01:10:55)
> [zh] 「我大概六个月前就不怎么读代码了。我认识的大多数程序员现在也不太读代码了。当然还是有人在读，系统里也总有些部分必须读，尤其是 Katelyn 团队负责的那类核心平台代码。」—— Boris Cherny（01:10:55）

> "Because you're not spending all of those hours on the in-the-weeds integration or implementation work, you end up spending more of your time on coordinating, collaborating with other teams." — Katelyn Lesse (00:29:45)
> [zh] 「因为你不再把大量时间耗在琐碎的集成和实现细节上，你最终会把更多时间花在与其他团队的协调与协作上。」—— Katelyn Lesse（00:29:45）
