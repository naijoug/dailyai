---
title: "Build once, run on any agent: A practical guide to agent skills"
title_tr: "一次构建，在任意 Agent 上运行：Agent Skills 实践指南"
author: "Andrea Griffiths（GitHub）"
source_url: "https://github.blog/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/"
published: "2026-11-12"
lang: "en"
tags: ["Skills", "Dev Tools", "Agents"]
mode: "summary"
takeaways:
  problem: "团队想把可复用的判断写成 Agent Skill，并让同一套 Skill 在不同 Agent 客户端上运行。难点包括：Skill 的职责和触发时机不清；大型流程中的判断分散在多个人头脑中；项目细节被写死在 Skill 里导致难以移植；多个客户端需要维护多份相同指令；以及如何确保 Skill 的要求真的被执行。"
  viewpoints:
    - "Skill 最适合有明确任务、输入和输出的场景。以检查 AI 生成的改动是否符合原始请求为例，如果同一个 Agent 评估自己的工作，它的解释可能影响审查结果，所以 Proof Agent 使用独立的验证者检查改动并为其发现提供证据。核心规则是：自我验证不算验证。"
    - "当让数据管道正确运行的判断分散在四个人头脑中时，这四个人就是路线图，每次改动都依赖他们的时间和知识。Data Forge 展示了如何把部分判断固化为相互协作的 Skill。"
    - "Skill 适合有边界、可重复、受益于可复用判断的工作，例如清单、发布、迁移或指标管道。如果工作流需要稳定接口、共享状态、审计记录、长时间运行的控制，或在模型之外强制执行的权限，应用系统更合适。"
    - "在仓库中发现的模式不一定是应该保留的规则，发现的细节应可审查，在需要业务判断的地方让人确认或修改。"
  solutions:
    - "定义一个任务及其适用时机：Proof Agent 的 frontmatter 描述写明用途是对抗性验证 AI 生成的工作，启动独立验证者检查错误说法、损坏的代码和安全问题；SKILL.md 中的「何时验证」部分说明何时调用，其余指令说明验证者检查什么、发现中应包含什么证据。"
    - "多 Skill 协作：forge-init 先发现源表、命名约定等细节，写入解析后的清单；forge-builder 协调整个流程直到 PR，借助 forge-dbx 查询数据平台，借助 forge-lint 应用团队标准；人在过程中审查提议的决策，最终 PR 包含管道代码、schema 变更和测试。每个 Skill 职责明确，共享项目上下文，某一步变化时只改一个 Skill。"
    - "把项目配置留在 Skill 之外：清单描述项目、指标存储和平台，其他 Skill 从清单读取，不必各自假设。检验可移植性可以问：另一个团队能否用自己的清单使用这些 Skill 而不重写？"
    - "在 Skill 之间共享执行路径：forge-dbx 为其他 Skill 提供统一的数据平台访问方式，根据清单选择 Databricks 或 DuckDB 适配器。清单可以选择引擎，但安装 CLI 和授予数据库访问权限仍是环境和用户的设置责任。"
    - "在流程中放入检查和审批点：Data Forge 工作流分七个阶段，每个阶段都有人工检查点；进入下一阶段前检查上一阶段是否完成，执行 schema 变更前请求批准。Proof Agent 的 GitHub Actions 工作流把原始请求和代码改动交给验证者，但不给它编码 Agent 自己的评估；验证者返回 PASS、FAIL 或 PARTIAL，并必须引用改动文件中的证据。"
    - "为每个客户端打包，再验证安装：以 skills/*/SKILL.md 为唯一来源，用打包脚本生成 Claude Code 的 .claude-plugin/plugin.json、Cursor 的 .cursor-plugin/plugin.json 和 GitHub Copilot 的 .github/agents/*.agent.md，脚本提供可在 CI 中使用的检查模式。安装后检查客户端是否能在目标任务中识别该 Skill、加载引用、使用所需工具，并返回 Skill 要求的证据。"
  scope: "面向希望编写可跨 Agent 复用 Skill 的团队，示例为 Proof Agent 和 Data Forge。作者的三条实践：把业务上下文放在一个文件里；让相关 Skill 用同一种方式访问平台；用指令引导工作，用检查验证结果。如果某项检查必须阻止合并或部署，应在仓库规则中配置这一要求。"
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Build once, run on any agent: A practical guide to agent skills](https://github.blog/ai-and-ml/github-copilot/build-once-run-on-any-agent-a-practical-guide-to-agent-skills/)（Andrea Griffiths，GitHub Blog，2026-11-12）。

## 定义一个任务及其适用时机

- Skill 有明确的任务、输入和输出时效果最好。
- Proof Agent：由独立验证者检查 AI 生成的工作，核心规则是自我验证不算验证。
- 「何时验证」部分说明调用时机，其余指令说明检查内容和所需证据。

## 协调多个 Skill 完成更大的工作流

- 判断分散在多人头脑中时，流程依赖这些人的时间和知识。
- 支持台管道示例：forge-init 发现项目细节并写入清单，其他 Skill 读取清单获取上下文。
- forge-builder 从 issue 协调到 PR，使用 forge-dbx 和 forge-lint，人工审查提议的决策。
- 职责分离、共享上下文，改一步只需改一个 Skill。
- Skill 适合有边界、可重复的工作；需要稳定接口、共享状态、审计记录、长时控制或模型外权限时，应用更合适。

## 把项目配置留在 Skill 之外

- 清单描述项目、指标存储和平台（引擎、管道框架等），避免把项目名称、数据库、约定写死在 Skill 中。
- 区分发现的项目细节和团队标准：forge-init 可以发现现有 schema 和代码模式，forge-lint 提供生成代码前要遵守的规则。
- 发现的模式不自动等于规则，应让人确认。
- 可移植性检验：别的团队能否换上自己的清单直接使用。

## 在 Skill 之间共享执行路径

- forge-dbx 提供统一的数据平台访问，按清单选择适配器。
- 清单选择引擎，主机提供访问权限；安装 CLI 和授权属于环境设置。

## 在工作流中放入检查和审批点

- Data Forge 七个阶段，每阶段有人工检查点，schema 变更前需要批准。
- Proof Agent：验证者不看编码 Agent 的自评，返回 PASS、FAIL 或 PARTIAL 并引用证据。
- GitHub Action 只做 diff 的静态审查，不执行代码或测试。演示中 block-on-fail 设为 false，发现仅作建议；默认情况下 FAIL 会使检查失败，若该检查是必需的就会阻止合并。
- 测试结果和合并要求应保留在仓库的 CI 检查和规则中。

## 为每个客户端打包，再验证安装

- 多客户端可能意味着同步多份相同指令，用打包脚本从 skills/*/SKILL.md 生成各客户端文件，并用检查模式接入 CI。
- 客户端的模型、工具、凭据和权限可能不同，安装后要验证识别、加载引用、使用工具和返回证据。

## 构建 Agent Skills 的三条实践

- 业务上下文放在一个文件中。
- 相关 Skill 用一致的方式访问平台。
- 指令引导工作，检查验证结果；需要阻止合并或部署时在仓库规则中配置。
- 从你厌倦反复解释的任务开始，写下它需要什么、在哪里停止、审查者会看到什么，再换一个 Agent 试用并改进。
