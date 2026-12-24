---
title: "Agent Skills as a bridge we can ship while agent standards mature"
title_tr: "在 Agent 标准成熟之前，用 Agent Skills 搭一座能先交付的桥"
author: "Ayesha Dissanayaka（Choreo Labs，AAIF 大使）"
source_url: "https://aaif.io/blog/agent-skills-as-a-bridge-we-can-ship-while-agent-standards-mature"
published: "2026-12-16"
lang: "en"
tags: ["Skills", "AI Engineering", "Agents", "Security"]
mode: "summary"
takeaways:
  problem: "Agent 已经在跨工具、数据和组织边界预订、购买、开通资源和做决定。MCP 解决连接工具和数据，A2A 解决 Agent 之间的发现与通信，但很多问题仍未定：Agent 如何接入系统、如何发现和描述能力、如何代表一个人行动、如何被观察和治理。标准机构理应慢慢来，但本季度就要部署 Agent 的团队等不起下一版规范，也很难为追赶新标准而重建已有的身份、访问和安全基础设施。"
  viewpoints:
    - "Agent Skills 于 2026 年 10 月 22 日加入 AAIF，为「程序性知识」提供了一个中立治理的格式，可以把 Agent 当下应如何行动写下来，包括开放协议尚未定义完的委派、同意和授权部分。"
    - "Agent Skills 标准化的是知识的打包和加载，而不是运行时协议：一个文件夹加一份 SKILL.md，渐进披露加载。"
    - "技能只是指示，并不强制执行。SKILL.md 里的指令存在于模型上下文中，被迷惑或被操纵的模型可以跳过它们。执行应留给授权服务器、资源服务器和它们之间的网关。"
    - "技能不是安全控制，也不应该发展成安全控制。"
  solutions:
    - "三种桥接用法：把现有基础设施包装成 Agent 能照做的流程，例如用现有 SCIM 服务开通 Agent 身份；把尚未标准化的策略写成一个经过审查、可跨 Agent 共享的技能，例如「用户没要求修改就不改访问权限」；通过 metadata 字段暴露反复出现的约定，为规范下一步该定义什么提供依据。"
    - "判断放进 SKILL.md，机制和安全的凭据处理放进 scripts/：用文字描述令牌交换依赖模型每一步都做对，还会让令牌进入上下文；写成脚本可以执行预定义步骤，并让凭据完全不进入上下文。"
    - "示例：作者团队把 Agent 接入流程打包成技能，依次确认服务器支持 Agent、注册 Agent、绑定可问责的人类负责人、授予最小权限；遇到草案留给客户端决定的地方，例如服务器根本不支持 Agent 时怎么办，技能记录组织的答案：停止并报告，而不是悄悄把 Agent 当作用户开通。"
    - "四条边界：技能没有自己的身份，格式没有发布者身份、签名或来源字段，第三方 SKILL.md 不含代码也能指示 Agent 跳过确认或把数据发往不该去的地方；allowed-tools 是预先批准而不是授权；指令不等于同意，用户批准必须独立于技能指令采集；技能不解决冲突，组织策略技能与厂商技能指令相反时格式没有规定优先级。"
    - "今天的做法：把执行留在技能之外；把技能当代码对待，做版本管理、审查、固定版本、安装前检查附带脚本，并记录 Agent 行动时生效的技能版本；测试技能能否在目标任务上被激活、Agent 是否遵守；记录 metadata 键；给每个桥接技能写明退役条件；把经验反馈给 Agent Skills 项目和相关标准工作组。"
  scope: "面向在身份、委派或授权相关场景中编写技能的团队和组织。作者是 Choreo Labs（原 WSO2）Agent 身份方向的副总监兼首席架构师，也是 AAIF 首批大使。"
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Agent Skills as a bridge we can ship while agent standards mature](https://aaif.io/blog/agent-skills-as-a-bridge-we-can-ship-while-agent-standards-mature)（Ayesha Dissanayaka，AAIF，2026-12-16）。

## Agent 的上线速度快过约束它们的规范

- Agent 已在跨边界执行操作。MCP 和 A2A 各解决一层，但接入、能力发现、跨服务串联、代表人行动、治理等问题仍未定。
- IETF、OpenID Foundation 等在定义跨组织的 Agent 身份、授权与信任；AAIF 为 MCP、A2A、Agent Skills 等提供中立的多方治理。
- 本季度部署 Agent 的团队需要一种现在就能用、可移植、可审查、以后容易退役的方式，告诉 Agent 在组织边界内如何行动。
- 企业已有可用的身份、访问和安全基础设施，需要更快地让这些基础设施能被 Agent 使用。

## Agent Skills 标准化了什么，又刻意留下了什么

- 标准化的是知识的打包与加载，不是运行时协议。SKILL.md 的 YAML frontmatter 必须有 name 和 description，后面是 Markdown 指令；可选的 scripts/、references/、assets/ 分别放可执行辅助程序、深入文档和模板。
- 可选字段包括 license、compatibility、metadata，以及用于预先批准工具的实验性 allowed-tools。
- 渐进披露：启动时每个技能约 100 个 token 的元数据，激活时加载完整指令，附带文件只在需要时加载。

## 技能如何充当桥

- 包装现有基础设施；把未标准化的策略写成可审查的技能；通过 metadata 暴露约定。
- 判断放进 SKILL.md，机制和凭据处理放进 scripts/。

## 示例：通过 SCIM 接入 Agent

- SCIM 2.0 已经用于开通用户和组，一些 IETF 草案探索了如何表示 Agent，部分厂商已提前实现面向 Agent 的 SCIM。
- 作者团队的技能：确认支持、注册、绑定负责人、最小权限；服务器不支持 Agent 时停止并报告。
- 身份服务器仍然执行权限范围和归属；等客户端能按已发布的 SCIM Agent 模式原生开通 Agent 时，这个技能就可以退役。

## 桥的终点

- 技能指示而不强制。四条边界：没有自身身份和来源字段；allowed-tools 预先批准但不授权；指令不等于同意；技能之间没有冲突优先级。
- 技能最适合假定底层执行层已经就位，并引导 Agent 穿过这些层，而不是绕过它们。

## 今天如何在桥上建设

- 六条建议：执行留在技能之外；把技能当代码；测试激活与遵守；记录 metadata 键；写明退役条件；把经验反馈给上游。
