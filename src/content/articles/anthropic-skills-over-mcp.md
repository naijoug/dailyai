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
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[MCP servers can now ship skills, run tasks, and more with Claude](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)（Anthropic，页面发布日期 2026-11-24）。

## 开头

- Skills over MCP 在 Claude 中进入公开测试，MCP 服务器可以在工具之外附带技能。同时，Tasks 和 Elicitation 正式可用，File Uploads 即将推出。页面顶部注明 12 月 18 日 Skills over MCP 已正式可用。
- MCP 两年前由 Anthropic 推出，用于把 AI Agent 连接到数据所在的系统。
- 这次更新后，Claude 与服务器的协作更像与另一个 Agent 协作：向它学习、把工作交给它、在过程中交换输入和文件。

## 用 Skills over MCP 把专业知识随工具一起发布

- 工具名称和描述说明服务器能做什么，但不覆盖具体用例该怎么处理。
- 服务器可以随工具发布技能，Claude 只在需要时加载，保持较低的上下文占用；技能随服务器更新，用户无需单独安装。
- 技能内容可以是最佳实践、分步工作流，或针对用户账户、组织定制的操作手册。
- 案例：Shopify、HubSpot、Atlassian，以及即将推出的 Carta。
- 可用范围：Claude 和 Claude Code；Pro、Max、Ultra 默认开启，Team 和 Enterprise 默认关闭，组织可自行开启。

## MCP 服务器可以承接长时间、交互式的工作

- Tasks：工具调用过去必须完成 Claude 才能继续；现在服务器可以在后台运行耗时操作或完整 Agent 循环，Claude 继续工作，结果就绪后取回。
- Elicitation：花钱、删除数据等操作需要用户确认时，服务器可以暂停，通过表单或链接索取输入，再继续执行。案例包括 Supabase、Railway、GitHub。
- File Uploads：把 PDF、表格、图片发给服务器而不经过上下文窗口，即将向 Pro、Max、Ultra 及符合条件的 Team、Enterprise 套餐推出。
