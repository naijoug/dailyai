---
title: "MCP servers can now ship skills, run tasks, and more with Claude"
title_tr: "MCP 服务器现在可以向 Claude 附带技能、运行任务"
author: "Anthropic（Claude）"
source_url: "https://claude.com/resources/articles/skills-over-mcp-tasks-and-more"
published: "2026-11-24"
lang: "en"
tags: ["Skills", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "MCP 服务器通过工具名称和描述告诉 Claude 自己能做什么，但没有说明具体场景下该怎么做。用户要让 Claude 用好某个服务，往往得另外安装说明或反复提示。与此同时，生产环境里的 Agent 承接的任务越来越长、越来越重要，工具调用必须等完成才能继续，中途也无法向用户确认或接收文件。"
  viewpoints:
    - "通过 Skills over MCP，服务器可以在工具之外发布技能，帮助 Claude 完成更长的多步骤工作。"
    - "Claude 只在需要时加载技能，上下文占用低；技能随服务器更新，开发者可以把工具和用法说明一起发布，用户不用单独安装。"
    - "技能可以包含最佳实践、分步工作流，甚至针对某个用户账户或组织定制的操作手册。"
    - "页面顶部注明：2026 年 12 月 18 日更新，Skills over MCP 已正式可用。"
  solutions:
    - "Skills over MCP：Shopify 用它帮助 Claude 端到端设计和更新商家网店；HubSpot 用它引导客户在 Claude 中完成设置；Atlassian 用它让 Claude 借助深层组织上下文做洞察和工作分析；Carta 将用它根据上传的文件起草和发放股权（即将推出）。"
    - "Tasks 正式可用：服务器可以在后台运行耗时操作甚至完整的 Agent 循环，Claude 继续工作，结果就绪后再取回。ZoomInfo 用它做以往需要多轮提示的更深入的客户和联系人调研。"
    - "Elicitation 正式可用：服务器可以暂停，通过表单或链接向用户索取输入，然后从中断处继续。Supabase 在创建付费项目和执行破坏性 SQL 前确认费用，Railway 在删除服务等可能造成破坏的改动前询问，GitHub 在 Agent 删除仓库前要求用户输入仓库名。"
    - "File Uploads 即将推出：Claude 可以把 PDF、表格和图片直接传给 MCP 服务器，而不必经过上下文窗口。"
  scope: "按页面说明，Skills over MCP 在 Claude 和 Claude Code 中对 Pro、Max、Ultra 套餐默认开启；Team 和 Enterprise 默认关闭，可由组织开启。Tasks 和 Elicitation 面向 Pro、Max、Ultra 正式可用，并向 Team 和 Enterprise 组织陆续推出。"
takeaways_en:
  problem: "MCP servers tell Claude what they can do through tool names and descriptions, but not how to handle specific workflows. Getting Claude to use a service well often required installing separate instructions or repeating prompts. Meanwhile, production agents are taking on longer, higher-stakes tasks, yet tool calls used to block until completion and could not pause to confirm with users or receive files directly."
  viewpoints:
    - "With Skills over MCP, servers can publish skills alongside their tools to help Claude execute longer, multi-step workflows."
    - "Claude loads skills only when needed to keep context usage low; skills update with the server so developers ship tools and usage guidance together without users installing anything separately."
    - "Skills can package best practices, step-by-step workflows, or playbooks customized to a specific user account or organization."
    - "A top-of-page note states that as of December 18, 2026, Skills over MCP is generally available."
  solutions:
    - "Skills over MCP: Shopify uses it to help Claude design and update merchant storefronts end to end; HubSpot uses it to guide customer setup inside Claude; Atlassian uses it to give Claude deep organizational context for insights and work analysis; and Carta will use it to draft and issue equity from uploaded documents (coming soon)."
    - "Tasks (generally available): servers can run long-running operations or entire agent loops in the background while Claude keeps working, retrieving results once ready. ZoomInfo uses it for deeper account and contact research that previously took multi-turn prompting."
    - "Elicitation (generally available): servers can pause to request user input via a form or link and resume where they left off. Supabase confirms costs before creating paid projects or running destructive SQL, Railway prompts before destructive actions like deleting a service, and GitHub requires typing the repository name before an agent deletes a repo."
    - "File Uploads (coming soon): Claude can send PDFs, spreadsheets, and images directly to MCP servers without passing them through the context window."
  scope: "According to the page, Skills over MCP is enabled by default in Claude and Claude Code for Pro, Max, and Ultra plans, and off by default for Team and Enterprise (admins can enable it). Tasks and Elicitation are generally available for Pro, Max, and Ultra, and rolling out to Team and Enterprise organizations."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[MCP servers can now ship skills, run tasks, and more with Claude](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)（Anthropic，页面发布日期 2026-11-24）。

> [en] This article provides detailed reading notes organized in the original section order. All rights belong to the original author. Read the full piece here: [MCP servers can now ship skills, run tasks, and more with Claude](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) (Anthropic, published 2026-11-24).

## 开头

> [en] Opening

- Skills over MCP 在 Claude 中进入公开测试，MCP 服务器可以在工具之外附带技能。同时，Tasks 和 Elicitation 正式可用，File Uploads 即将推出。页面顶部注明 12 月 18 日 Skills over MCP 已正式可用。
- MCP 两年前由 Anthropic 推出，用于把 AI Agent 连接到数据所在的系统。
- 这次更新后，Claude 与服务器的协作更像与另一个 Agent 协作：向它学习、把工作交给它、在过程中交换输入和文件。

> [en]
> - Skills over MCP entered public beta in Claude, letting MCP servers ship skills alongside tools. Simultaneously, Tasks and Elicitation became generally available and File Uploads was announced as coming soon. A banner at the top notes that Skills over MCP reached general availability on December 18.
> - Anthropic introduced MCP two years ago to connect AI agents to the systems where data lives.
> - With this update, collaborating with an MCP server feels more like working with another agent: learning from it, delegating work to it, and exchanging inputs and files along the way.

## 用 Skills over MCP 把专业知识随工具一起发布

> [en] Ship domain expertise alongside tools with Skills over MCP

- 工具名称和描述说明服务器能做什么，但不覆盖具体用例该怎么处理。
- 服务器可以随工具发布技能，Claude 只在需要时加载，保持较低的上下文占用；技能随服务器更新，用户无需单独安装。
- 技能内容可以是最佳实践、分步工作流，或针对用户账户、组织定制的操作手册。
- 案例：Shopify、HubSpot、Atlassian，以及即将推出的 Carta。
- 可用范围：Claude 和 Claude Code；Pro、Max、Ultra 默认开启，Team 和 Enterprise 默认关闭，组织可自行开启。

> [en]
> - Tool names and descriptions explain what a server can do, not how to handle concrete use cases.
> - Servers can ship skills alongside their tools; Claude loads them only when needed to keep context overhead low, and skills stay up to date with the server with no separate installation for users.
> - Skills can encode best practices, step-by-step workflows, or playbooks tailored to a user's account or organization.
> - Examples include Shopify, HubSpot, Atlassian, and (coming soon) Carta.
> - Availability: Claude and Claude Code; on by default for Pro, Max, and Ultra, and off by default for Team and Enterprise, where organizations can opt in.

## MCP 服务器可以承接长时间、交互式的工作

> [en] MCP servers can handle long-running, interactive work

- Tasks：工具调用过去必须完成 Claude 才能继续；现在服务器可以在后台运行耗时操作或完整 Agent 循环，Claude 继续工作，结果就绪后取回。
- Elicitation：花钱、删除数据等操作需要用户确认时，服务器可以暂停，通过表单或链接索取输入，再继续执行。案例包括 Supabase、Railway、GitHub。
- File Uploads：把 PDF、表格、图片发给服务器而不经过上下文窗口，即将向 Pro、Max、Ultra 及符合条件的 Team、Enterprise 套餐推出。

> [en]
> - Tasks: previously, Claude had to wait for a tool call to finish before moving on; now servers can run lengthy operations or full agent loops in the background while Claude continues working and fetches results when ready.
> - Elicitation: when actions such as spending money or deleting data need confirmation, servers can pause, collect user input via a form or link, and resume. Examples include Supabase, Railway, and GitHub.
> - File Uploads: send PDFs, spreadsheets, and images straight to servers without routing them through the context window—coming soon to Pro, Max, Ultra, and eligible Team and Enterprise plans.
