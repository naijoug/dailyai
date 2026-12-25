---
title: "Introducing Agent Plugins"
title_tr: "推出 Agent Plugins：把 Agent Skills 和 MCP 服务器打包成插件的通用格式"
author: "Jonathan Hefner（Vercel）"
source_url: "https://vercel.com/blog/introducing-agent-plugins"
published: "2026-08-06"
lang: "en"
tags: ["Skills", "Open Source", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "Agent Skills 为 Agent 提供可复用的指令和资源，MCP 服务器把 Agent 连接到工具和服务。两者都能跨客户端复用，但各客户端打包和发现它们的方式往往不同：同一份 Skill 或 MCP 服务器，不同客户端可能要求不同的顶层元数据、发现路径或 MCP 配置，作者不得不为每个客户端分别适配。"
  viewpoints:
    - "Agent Plugins 1.0.0 是开放、厂商中立的插件标准，给兼容客户端一个通用格式：一个包含 plugin.json 清单的目录，加上各组件的固定位置。"
    - "格式刻意保持很小、易于实现，安装、分发、策略、用户体验和客户端特有能力留给各客户端自行决定。"
    - "1.0 只覆盖 Agent Skills 和 MCP 服务器两类组件，两者已有各自的规范和实际采用；命令、hook 和 Agent 等其他组件仍由各客户端自行处理。"
  solutions:
    - "插件目录结构：根目录放 plugin.json，skills/ 下每个子目录放一个 Skill（SKILL.md 及 scripts/、references/），mcp.json 配置 MCP 服务器，com.example.client/ 这类命名空间目录放客户端特有扩展。"
    - "plugin.json 最少只需两个字段：$schema 指明规范版本，name 命名插件。"
    - "客户端先校验清单，再分别校验各组件，一个组件无效不会连带禁用其他组件。客户端可以只支持其中一类组件，也可以两类都支持。"
    - "扩展放在可移植约定之外，每个客户端定义自己的命名空间，其他客户端忽略它，避免客户端特有行为渗入通用格式。"
  scope: "由 Vercel 发起提案，AWS、Anysphere、GitHub、Microsoft、OpenAI 和 Vercel 的代表共同完善为 1.0.0。首届技术指导委员会由来自 AWS、Cursor、Microsoft、OpenAI 和 Vercel 的核心维护者组成。发布时已在 ChatGPT 和 Codex、Cursor、GitHub Copilot、Kiro、VS Code 中得到支持。"
takeaways_en:
  problem: "Agent Skills provide reusable instructions and resources for agents, while MCP servers connect agents to tools and services. Both are reusable across clients, yet each client packages and discovers them differently: the same Skill or MCP server often needs different top-level metadata, discovery paths, or MCP configurations per client, forcing authors to maintain separate adaptations."
  viewpoints:
    - "Agent Plugins 1.0.0 is an open, vendor-neutral plugin standard that gives compatible clients a single common format: a directory containing a plugin.json manifest plus fixed locations for each component."
    - "The format is intentionally minimal and easy to implement, leaving installation, distribution, policy, user experience, and client-specific capabilities to each client."
    - "Version 1.0 covers only two component types—Agent Skills and MCP servers—both of which already have established specs and real-world adoption; commands, hooks, agents, and other components remain client-specific for now."
  solutions:
    - "Plugin directory layout: plugin.json at the root, one subdirectory per Skill under skills/ (SKILL.md plus optional scripts/ and references/), mcp.json to configure MCP servers, and namespaced directories such as com.example.client/ for client-specific extensions."
    - "At minimum, plugin.json requires only two fields: $schema to specify the spec version and name to name the plugin."
    - "Clients validate the manifest first and then validate each component independently so one invalid component does not disable the rest. Clients may support just one component type or both."
    - "Extensions live outside the portable contract—each client defines its own namespace and other clients ignore it—preventing client-specific behavior from leaking into the common format."
  scope: "Proposed by Vercel and refined to 1.0.0 jointly by representatives from AWS, Anysphere, GitHub, Microsoft, OpenAI, and Vercel. The inaugural Technical Steering Committee consists of core maintainers from AWS, Cursor, Microsoft, OpenAI, and Vercel. Supported at launch in ChatGPT and Codex, Cursor, GitHub Copilot, Kiro, and VS Code."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Introducing Agent Plugins](https://vercel.com/blog/introducing-agent-plugins)（Jonathan Hefner，Vercel，2026-08-06）。

> [en] This article summarizes the key takeaways in the section order of the original piece; all rights belong to the original author. Read the full article here: [Introducing Agent Plugins](https://vercel.com/blog/introducing-agent-plugins) (Jonathan Hefner, Vercel, 2026-08-06).

## 一种打包 Agent Skills 和 MCP 服务器的通用格式

> [en] A Common Format for Packaging Agent Skills and MCP Servers

- Agent Plugins 1.0.0 公开发布，是用于扩展 AI Agent 的插件的开放、厂商中立标准。
- Skills 和 MCP 服务器都能跨客户端复用，但客户端的打包和发现方式各不相同。
- Agent Plugins 提供通用格式：带 plugin.json 清单的目录，以及组件的固定位置。

> [en]
> - Agent Plugins 1.0.0 is publicly released as an open, vendor-neutral standard for plugins that extend AI agents.
> - Both Skills and MCP servers are reusable across clients, but clients package and discover them in incompatible ways.
> - Agent Plugins defines a common format: a directory with a plugin.json manifest and fixed locations for components.

## 可移植部分放进一个包

> [en] Putting the Portable Parts in One Package

- 插件作者常把同一组件适配到多种客户端格式，底层内容相同，元数据和路径却不同。
- 目录包含 plugin.json、skills/<name>/SKILL.md（可附 scripts/ 和 references/）、mcp.json，以及客户端命名空间目录。
- 清单最少只需 $schema 和 name 两个字段，其余约定由目录的文件结构体现。
- 兼容客户端在插件根目录查找 plugin.json；支持 Skills 的客户端在 skills/ 下发现 Skill；支持 MCP 的客户端读取 mcp.json。
- 清单校验之后各组件独立校验，一个无效组件不会禁用其他组件。
- 对作者来说，同一组件需要处理的客户端特有约定更少；对客户端实现者来说，规范定义了一个小而确定的发现、校验和加载约定。

> [en]
> - Plugin authors frequently adapt the same component to multiple client formats where the underlying content is identical but metadata and paths differ.
> - The directory contains plugin.json, skills/<name>/SKILL.md (with optional scripts/ and references/), mcp.json, and client-namespaced directories.
> - The manifest requires as few as two fields—$schema and name—while the remaining conventions are expressed through directory layout.
> - Compatible clients look for plugin.json at the plugin root; clients supporting Skills discover them under skills/; clients supporting MCP read mcp.json.
> - After manifest validation, each component is validated independently so one invalid component does not disable others.
> - For authors, there are fewer client-specific conventions to juggle per component; for client implementers, the spec defines a small, deterministic contract for discovery, validation, and loading.

## 刻意保持很小

> [en] Intentionally Kept Small

- Agent Plugins 只定义插件的可移植约定，客户端行为由各客户端决定。
- 1.0 聚焦 Agent Skills 和 MCP 服务器，不重新定义它们，只定义客户端如何在一个可分发插件中一起找到这些组件。
- 命令、hook、Agent 等组件仍由客户端处理；技术指导委员会将来可能在语义趋同、确有可移植需求时考虑加入其他组件类型。

> [en]
> - Agent Plugins defines only the portable plugin contract, leaving client behavior up to each client.
> - Version 1.0 focuses on Agent Skills and MCP servers without redefining them, specifying only how clients find them together in a single distributable plugin.
> - Commands, hooks, agents, and similar components remain client-handled; the Technical Steering Committee may consider adding new component types in the future once semantics converge and a clear portability need emerges.

## 客户端保留灵活性

> [en] Clients Keep Their Flexibility

- 提供命名空间扩展机制，用于客户端特有的数据和文件。
- 扩展不属于可移植约定，其他客户端会忽略，客户端特有能力可以一直保持特有，直到有理由和共识去标准化。

> [en]
> - Provides a namespaced extension mechanism for client-specific data and files.
> - Extensions sit outside the portable contract and are ignored by other clients, letting client-specific capabilities remain distinct until there is reason and consensus to standardize them.

## 开放的多厂商项目

> [en] An Open, Multi-Vendor Project

- Vercel 发起，AWS、Anysphere、GitHub、Microsoft、OpenAI、Vercel 共同完善。
- 首届技术指导委员会：AWS、Cursor、Microsoft、OpenAI、Vercel。
- 项目采用开放许可，维护者、贡献流程和技术决策都公开，不由任何一家公司的产品路线决定方向。

> [en]
> - Initiated by Vercel and refined jointly by AWS, Anysphere, GitHub, Microsoft, OpenAI, and Vercel.
> - Inaugural Technical Steering Committee: AWS, Cursor, Microsoft, OpenAI, and Vercel.
> - Openly licensed, with public maintainers, contribution processes, and technical decisions rather than being steered by any single company's product roadmap.

## 开始使用

> [en] Getting Started

- 规范、JSON Schema、插件作者指南和客户端实现者指南在 agent-plugins.org；治理和贡献流程在 GitHub 上的规范仓库。
- 客户端实现者可参照规范中的一致性检查清单，了解发现和加载 Agent Plugins 的最低要求。
- 发布时支持的客户端：ChatGPT 和 Codex、Cursor、GitHub Copilot、Kiro、VS Code。插件作者打包一次，插件就能在这些客户端之间通用。

> [en]
> - The specification, JSON Schema, plugin authoring guide, and client implementation guide are hosted at agent-plugins.org, with governance and contribution processes in the spec repository on GitHub.
> - Client implementers can follow the conformance checklist in the spec for the minimum requirements to discover and load Agent Plugins.
> - Clients supported at launch: ChatGPT and Codex, Cursor, GitHub Copilot, Kiro, and VS Code—enabling authors to package once and work across all of them.
