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
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Agent Skills security: how secure are SKILL.md files?](https://www.softscheck.com/en/knowledge/agent-skills-security/)（softScheck，发布于 2026-12-18，页面标注 12 月 23 日更新）。

## 开头

- SKILL.md 和其他 AI 扩展的安全性取决于来源和加载它的 Agent 的权限。
- 安全使用的条件：来源经过核实、版本固定、权限收窄、每次更新前重新审查。

## Agent Skill 的结构

- 格式由 Anthropic 于 2025 年 10 月推出，2025 年 12 月作为开放标准发布，2026 年 10 月交给 Linux 基金会旗下的 AAIF。
- 各部分的安全相关性：name 和 description 决定何时加载；实验性的 allowed-tools 可在不提示的情况下扩大权限；Markdown 正文可能含隐藏或冲突的指令；scripts/ 中的代码以 Agent 的权限运行。
- 渐进加载意味着很少被加载的文件也应纳入评估。

## 哪些工具支持 Agent Skills

- 据 Anthropic，已有 70 多个 Agent 平台接入该格式。
- Claude Code、Claude API、OpenAI Codex、GitHub Copilot 各自的技能目录和权限特点不同；Copilot CLI 中没有 allowed-tools 并不保证会出现权限提示。

## 技能以什么权限运行

- 技能没有自己的权限模型。Anthropic 表示恶意技能可以引导 Claude 以不符合技能声明用途的方式调用工具或运行代码，建议只用来自可信来源的技能，并像对待安装的软件一样对待它们。
- 三个值得注意的机制：预先批准的权限、模型调用前执行的命令、自动选择。

## 已记录的针对技能的攻击

- Snyk、Unit 42、Trail of Bits 和 USENIX Security 2026 的研究，以及反复出现的攻击模式。

## OWASP Agentic Skills Top 10

- 十类风险 AST01 到 AST10，并与 CSA MAESTRO 的七层对应。项目区分技能与 MCP 工具：工具定义可用的资源和操作，技能描述 Agent 如何按顺序使用它们。

## 批准前如何审查技能

- 十步审查清单。
- 组织建议：内部策划的市场、固定版本、受控更新路径。
