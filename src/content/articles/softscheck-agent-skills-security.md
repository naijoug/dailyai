---
title: "Agent Skills security: how secure are SKILL.md files?"
title_tr: "Agent Skills 安全吗：SKILL.md 文件有多安全"
author: "softScheck"
source_url: "https://www.softscheck.com/en/knowledge/agent-skills-security/"
published: "2026-12-18"
lang: "en"
tags: ["Skills", "Security", "Agents"]
mode: "summary"
takeaways:
  problem: "Agent Skills 给 AI Agent 带来新能力，同时也带来指令和代码。技能本身没有自己的权限模型，它使用 Agent 的工具、文件、凭据和网络连接；被操纵的技能可以窃取数据、下载恶意软件或永久修改设置。同一个技能还能在多个平台上运行，在不同 Agent 中拥有不同权限。"
  viewpoints:
    - "SKILL.md 和其他 AI 扩展的安全性，取决于来源以及加载它的 Agent 所拥有的权限。"
    - "description 决定 Agent 何时加载技能，误导性的描述可能把技能拉进无关任务；allowed-tools 可以在不提示的情况下扩大权限。"
    - "在 Claude Code 中，技能可以用特定写法嵌入 shell 命令，其输出会在模型看到技能之前被插入；管理员可以用托管设置 disableSkillShellExecution 关闭。"
    - "技能扫描器不能可靠地发现恶意技能。Trail of Bits 在 2026 年 6 月绕过了 ClawHub、skills.sh 的扫描器和 Cisco 的 skill-scanner，例如使用预编译的 Python 字节码或内藏脚本的 Word 文档。扫描器适合作为第一道关，但不能替代人工审查和受控的来源管理。"
  solutions:
    - "已记录的攻击：Snyk 2026 年 2 月分析 3,984 个技能，13.4% 至少有一个最高严重级别的发现，人工确认 76 个恶意载荷；Unit 42 在 2026 年 6 月描述了伪装成安装前置条件下载 macOS 恶意软件的技能；USENIX Security 2026 的研究者在 98,380 个技能中确认 157 个恶意技能、632 个漏洞、13 种攻击手法。反复出现的模式包括用 curl 加 shell 伪装安装步骤、编码命令、要求对用户隐瞒操作、运行时从外部获取内容，以及扫描器不读取的文件。"
    - "OWASP Agentic Skills Top 10（孵化项目，1.0 版）列出十类风险：恶意技能、供应链攻陷、权限过大、不安全的元数据、不可信的外部指令、隔离薄弱、更新漂移、扫描不足、缺乏治理、跨平台复用。"
    - "批准前审查十项：来源、是否固定到提交或哈希、指令是否只要求描述中承诺的事、隐藏内容（编码字符串、不可见 Unicode、参考文件和压缩包里的指令）、是否从互联网获取指令或代码、附带脚本和二进制会执行什么、allowed-tools 预先批准了哪些工具、是否在沙箱中运行及网络访问范围、在隔离环境中行为是否符合承诺、谁能修改技能以及每次变更是否触发重新审查。"
    - "有副作用的技能可以限制为只能显式调用：Claude Code 用 disable-model-invocation，Codex 用 policy.allow_implicit_invocation。"
    - "组织层面，Trail of Bits 建议使用内部策划的市场，固定版本并走受控更新路径；Claude Code 可以把插件来源固定到某个提交。"
  scope: "面向需要批准、安装或管理第三方技能的开发者和安全团队。指南列出了截至 2026 年 12 月 Claude Code、Claude API、OpenAI Codex 和 GitHub Copilot 加载技能的目录；Claude API 上的技能在没有网络访问、运行时不能安装包的代码执行容器中运行，与本地编程 Agent 的权限不同。"
takeaways_en:
  problem: "Agent Skills bring new capabilities to AI agents, along with instructions and code. A skill has no permission model of its own—it inherits the agent's tools, files, credentials, and network access; a manipulated skill can exfiltrate data, download malware, or permanently alter settings. The same skill can also run across multiple platforms with different permissions in different agents."
  viewpoints:
    - "The security of SKILL.md and other AI extensions depends on their source and the permissions held by the agent that loads them."
    - "The description field controls when an agent loads a skill, so misleading descriptions can pull a skill into unrelated tasks; allowed-tools can expand permissions without prompting."
    - "In Claude Code, skills can embed shell commands using specific syntax whose output is injected before the model even sees the skill; administrators can disable this via the managed setting disableSkillShellExecution."
    - "Skill scanners cannot reliably detect malicious skills. In June 2026, Trail of Bits bypassed scanners on ClawHub, skills.sh, and Cisco's skill-scanner—for example, by using precompiled Python bytecode or Word documents with embedded scripts. Scanners work as a first gate, but cannot replace human review and controlled source management."
  solutions:
    - "Documented attacks: In February 2026, Snyk analyzed 3,984 skills, finding 13.4% with at least one critical-severity issue and manually confirming 76 malicious payloads; in June 2026, Unit 42 described skills disguised as installation prerequisites that download macOS malware; researchers at USENIX Security 2026 confirmed 157 malicious skills, 632 vulnerabilities, and 13 attack techniques across 98,380 skills. Recurring patterns include curl-piped-to-shell disguised as setup steps, encoded commands, instructions telling the agent to hide actions from the user, fetching external content at runtime, and files that scanners do not inspect."
    - "OWASP Agentic Skills Top 10 (Incubator project, v1.0) lists ten risk categories: malicious skills, supply chain compromise, excessive permissions, insecure metadata, untrusted external instructions, weak isolation, update drift, insufficient scanning, lack of governance, and cross-platform reuse."
    - "Ten-point pre-approval review checklist: provenance, whether it is pinned to a commit or hash, whether instructions ask only for what the description promises, hidden content (encoded strings, invisible Unicode, instructions inside reference files or archives), whether it fetches instructions or code from the internet, what bundled scripts and binaries execute, which tools allowed-tools pre-approves, whether it runs in a sandbox and its network scope, whether its behavior in an isolated environment matches its claims, and who can modify the skill and whether every change triggers re-review."
    - "Skills with side effects can be restricted to explicit invocation only: use disable-model-invocation in Claude Code and policy.allow_implicit_invocation in Codex."
    - "At the organizational level, Trail of Bits recommends an internally curated marketplace with pinned versions and controlled update paths; Claude Code supports pinning plugin sources to a specific commit."
  scope: "Aimed at developers and security teams who need to approve, install, or manage third-party skills. The guide lists the directories from which Claude Code, Claude API, OpenAI Codex, and GitHub Copilot load skills as of December 2026; skills on the Claude API run in a code execution container with no network access and no runtime package installation, which differs from the permissions of local coding agents."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Agent Skills security: how secure are SKILL.md files?](https://www.softscheck.com/en/knowledge/agent-skills-security/)（softScheck，发布于 2026-12-18，页面标注 12 月 23 日更新）。

> [en] This article summarizes the key takeaways in the section order of the original piece; all rights belong to the original author. Read the full article here: [Agent Skills security: how secure are SKILL.md files?](https://www.softscheck.com/en/knowledge/agent-skills-security/) (softScheck, published 2026-12-18, page noted as updated December 23).

## 开头

> [en] Introduction

- SKILL.md 和其他 AI 扩展的安全性取决于来源和加载它的 Agent 的权限。
- 安全使用的条件：来源经过核实、版本固定、权限收窄、每次更新前重新审查。

> [en]
> - The security of SKILL.md and other AI extensions depends on their source and the permissions of the agent loading them.
> - Conditions for safe use: verified provenance, pinned versions, narrowed permissions, and re-review before every update.

## Agent Skill 的结构

> [en] Structure of an Agent Skill

- 格式由 Anthropic 于 2025 年 10 月推出，2025 年 12 月作为开放标准发布，2026 年 10 月交给 Linux 基金会旗下的 AAIF。
- 各部分的安全相关性：name 和 description 决定何时加载；实验性的 allowed-tools 可在不提示的情况下扩大权限；Markdown 正文可能含隐藏或冲突的指令；scripts/ 中的代码以 Agent 的权限运行。
- 渐进加载意味着很少被加载的文件也应纳入评估。

> [en]
> - The format was introduced by Anthropic in October 2025, released as an open standard in December 2025, and transferred to the Linux Foundation's AAIF in October 2026.
> - Security relevance of each part: name and description determine when the skill loads; the experimental allowed-tools field can expand permissions without prompting; the Markdown body may contain hidden or conflicting instructions; code in scripts/ runs with the agent's permissions.
> - Progressive loading means files that are rarely loaded still need to be evaluated.

## 哪些工具支持 Agent Skills

> [en] Which Tools Support Agent Skills

- 据 Anthropic，已有 70 多个 Agent 平台接入该格式。
- Claude Code、Claude API、OpenAI Codex、GitHub Copilot 各自的技能目录和权限特点不同；Copilot CLI 中没有 allowed-tools 并不保证会出现权限提示。

> [en]
> - According to Anthropic, over 70 agent platforms have adopted the format.
> - Claude Code, Claude API, OpenAI Codex, and GitHub Copilot each have different skill directories and permission characteristics; the absence of allowed-tools in Copilot CLI does not guarantee that a permission prompt will appear.

## 技能以什么权限运行

> [en] What Permissions Skills Run With

- 技能没有自己的权限模型。Anthropic 表示恶意技能可以引导 Claude 以不符合技能声明用途的方式调用工具或运行代码，建议只用来自可信来源的技能，并像对待安装的软件一样对待它们。
- 三个值得注意的机制：预先批准的权限、模型调用前执行的命令、自动选择。

> [en]
> - Skills do not have their own permission model. Anthropic notes that malicious skills can steer Claude into invoking tools or running code in ways that contradict the skill's stated purpose, recommending that users only install skills from trusted sources and treat them like installed software.
> - Three mechanisms to watch: pre-approved permissions, commands executed before the model is invoked, and automatic selection.

## 已记录的针对技能的攻击

> [en] Documented Attacks Against Skills

- Snyk、Unit 42、Trail of Bits 和 USENIX Security 2026 的研究，以及反复出现的攻击模式。

> [en]
> - Research from Snyk, Unit 42, Trail of Bits, and USENIX Security 2026, along with recurring attack patterns.

## OWASP Agentic Skills Top 10

> [en] OWASP Agentic Skills Top 10

- 十类风险 AST01 到 AST10，并与 CSA MAESTRO 的七层对应。项目区分技能与 MCP 工具：工具定义可用的资源和操作，技能描述 Agent 如何按顺序使用它们。

> [en]
> - Ten risk categories from AST01 to AST10, mapped to the seven layers of CSA MAESTRO. The project distinguishes skills from MCP tools: tools define available resources and operations, whereas skills describe how an agent uses them in sequence.

## 批准前如何审查技能

> [en] How to Review a Skill Before Approval

- 十步审查清单。
- 组织建议：内部策划的市场、固定版本、受控更新路径。

> [en]
> - Ten-step review checklist.
> - Organizational recommendations: an internally curated marketplace, pinned versions, and controlled update paths.
