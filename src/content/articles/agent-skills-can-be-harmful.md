---
title: "Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents"
title_tr: "Agent Skills 可能有害：LLM Agent 中由 Skill 引发的失败的实证研究"
author: "Gen Dong、Yanjie Gao、Liqun Li、Tianyin Xu、Yu Hua、Fan Yang（arXiv）"
source_url: "https://arxiv.org/abs/2608.11888"
published: "2026-08-12"
lang: "en"
tags: ["Skills", "Research", "AI Engineering"]
mode: "summary"
takeaways:
  problem: "Agent Skills 已成为给 LLM Agent 扩展可复用指引的常用机制，能影响规划、工具使用、问题求解和验证。已有研究对 Skill 的效果结论不一：有的提升成功率，有的没有效果，有的增加 token 和耗时，甚至降低成功率。论文要回答：当 Skill 导致任务失败或成本上升时，具体是怎么发生的。"
  viewpoints:
    - "方法是差分分析：把加载了目标 Skill 的运行，与同一任务上不加载 Skill、或加载语义相近 Skill 的参照运行对比，把失败或退化归因到具体 Skill。作者从技能分享网站检索语义相近的公开 Skill，把可比较的配对从 826 组扩展到 20,664 组。"
    - "在 SkillsBench 和 SWE-Skills-Bench 上得到 307 个由 Skill 引发的案例：125 个功能失败，182 个效率退化。"
    - "功能失败很少是因为加载了明显不相关的 Skill；更常见的是看似相关的 Skill 让 Agent 错误实现或遗漏了任务要求的实现要素。"
    - "效率退化不能只用提示词长度解释。主要来源是「过度流程」：Skill 把验证清单和构建步骤变成了每次都必须执行的工作。"
  solutions:
    - "Skill 作者应把任务的强制要求与示例、默认值、可复用模板和可选流程分开写，避免 Agent 把可复用的指引误当成任务特有的义务。"
    - "Agent 平台应把任务指定的路径、集成点、包状态和工作目录当作受保护的约束，再接受 Skill 引导的环境改动或路径替换。"
    - "Skill 包应保持始终加载的指令简短，把示例、模板、长清单和背景材料放到按需加载的引用文件中。"
    - "根据任务不确定性、改动大小和预算来决定验证范围和流程深度，而不是默认要求穷尽式流程。"
    - "把加载 Skill 当作一个有成本、需要验证的配置决策，配合兼容性检查、成本预测，以及同时比较正确性和成本的成对评估。"
  scope: "基于两个带确定性验证器的基准，覆盖软件工程、医疗、制造、网络安全、自然科学、金融和数学等领域。作者还构建了 SkillTriage，一个按分类法做归因的 LLM 工具，用于对已确认的失败配对做事后归因；它不用于建立分类法。结论可能受任务分布、Agent 框架、模型和 Skill 生态影响。"
takeaways_en:
  problem: "Agent Skills have become a popular mechanism for extending LLM agents with reusable guidance that shapes planning, tool use, problem solving, and verification. Prior studies report mixed effects: some skills raise success rates, some have no impact, and others add tokens and latency or even lower success rates. This paper investigates how skill-induced task failures and cost regressions actually happen."
  viewpoints:
    - "The methodology uses differential analysis: comparing runs that load a target skill against reference runs on the same task with no skill or a semantically similar skill, isolating failures or regressions to specific skills. Retrieving semantically similar public skills from skill-sharing registries expanded comparable pairs from 826 to 20,664."
    - "Across SkillsBench and SWE-Skills-Bench, the study identifies 307 skill-induced cases: 125 functional failures and 182 efficiency regressions."
    - "Functional failures rarely stem from loading obviously irrelevant skills; far more often, a seemingly relevant skill causes the agent to misimplement or omit required task elements."
    - "Efficiency regressions cannot be explained by prompt length alone. The dominant driver is \"over-processing\": skills turn verification checklists and build procedures into mandatory work on every run."
  solutions:
    - "Skill authors should separate mandatory task requirements from examples, defaults, reusable templates, and optional workflows so agents do not mistake reusable guidance for task-specific obligations."
    - "Agent platforms should treat task-specified paths, integration points, package state, and working directories as protected constraints before accepting skill-driven environment edits or path substitutions."
    - "Skill packages should keep always-loaded instructions concise and move examples, templates, long checklists, and background material into on-demand reference files."
    - "Scale verification scope and process depth to task uncertainty, change size, and budget instead of prescribing exhaustive workflows by default."
    - "Treat loading a skill as a costly configuration decision that requires verification, backed by compatibility checks, cost estimation, and paired evaluations measuring both correctness and cost."
  scope: "Based on two benchmarks with deterministic verifiers spanning software engineering, healthcare, manufacturing, cybersecurity, natural sciences, finance, and mathematics. The authors also build SkillTriage, a taxonomy-guided LLM tool for post-hoc attribution of confirmed failure pairs (not used to construct the taxonomy). Findings may vary with task distributions, agent frameworks, models, and skill ecosystems."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents](https://arxiv.org/abs/2608.11888)（Gen Dong 等，arXiv，2026-08-12）。

> [en] This article provides detailed reading notes organized in the original section order. All rights belong to the original authors. Read the full paper here: [Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents](https://arxiv.org/abs/2608.11888) (Gen Dong et al., arXiv, 2026-08-12).

## I 引言与 II 背景

> [en] I. Introduction and II. Background

- Skill 会影响 Agent 的规划、工具使用、问题求解和验证；既有研究结果好坏参半。
- 目标：把任务失败和成本退化归因到具体加载的 Skill。

> [en]
> - Skills shape an agent's planning, tool use, problem solving, and verification; prior empirical findings have been mixed.
> - Goal: attribute task failures and cost regressions to the specific skill loaded.

## III 方法

> [en] III. Methodology

- 研究对象：SkillsBench（84 个任务、11 个领域）和 SWE-Skills-Bench（490 个基于仓库的软件工程任务实例），都使用确定性验证器。
- 原始基准主要衡量 Skill 效用，缺少同一任务上另一个成功的 Skill 作为对照。
- 从 smithery.ai 和 skillsmp.com 检索公开 Skill，按名称和描述的嵌入相似度（余弦相似度至少 0.7）保留最多 5 个候选。候选 Skill 仍按正常接口提供，Agent 可以自行决定是否加载。
- 加上原始 Skill，每个任务最多 6 个 Skill 变体，可比较配对从 826 组增加到 20,664 组。
- 人工标注功能失败和效率退化，并筛选数据集。

> [en]
> - Study subjects: SkillsBench (84 tasks across 11 domains) and SWE-Skills-Bench (490 repository-based software engineering task instances), both using deterministic verifiers.
> - The original benchmarks primarily measure skill utility and lack an alternative successful skill on the same task as a control.
> - Public skills were retrieved from smithery.ai and skillsmp.com, retaining up to 5 candidates by embedding similarity of name and description (cosine similarity >= 0.7). Candidate skills were exposed through the normal interface so the agent could still decide whether to load them.
> - Including the original skill, each task had up to 6 skill variants, expanding comparable pairs from 826 to 20,664.
> - Functional failures and efficiency regressions were manually annotated and filtered to curate the dataset.

## IV 功能失败的根因

> [en] IV. Root Causes of Functional Failures

- 125 个功能失败分四类：适用性不匹配、环境不匹配、任务实现错误、产物位置错误。
- 任务实现错误最多，86 个（68.8%），其中「错误实现必需元素」和「遗漏必需元素」合计 82 个。
- 产物位置错误 24 个（19.2%）：Agent 做出了看似合理的产物，却写到或集成到了任务指定位置之外。
- 环境不匹配 13 个（10.4%）：Skill 依赖在任务环境中失败的依赖或运行时（5 个），或间接导致 Agent 改变包解析、工作目录、版本或工具状态，使自检环境与评估环境不一致（8 个）。
- 适用性不匹配只有 2 个（1.6%）：Skill 的元数据给出误导性的适用范围信号。
- 发现 1：失败很少源于明显不相关的 Skill，切题的 Skill 更常导致必需实现元素出错。建议把强制要求与示例、默认值、模板、可选流程分开。
- 发现 2：相当一部分失败发生在执行边界，即 Skill 改变了验证器看到的环境状态或产物位置。建议把任务指定路径、集成点、包状态和工作目录作为受保护约束。

> [en]
> - The 125 functional failures fall into four categories: applicability mismatch, environment mismatch, task implementation errors, and artifact misplacement.
> - Task implementation errors dominate with 86 cases (68.8%), of which "misimplemented required elements" and "omitted required elements" account for 82 combined.
> - Artifact misplacement accounts for 24 cases (19.2%): the agent produces a plausible artifact but writes or integrates it outside the task-specified location.
> - Environment mismatch accounts for 13 cases (10.4%): either the skill relies on dependencies or runtimes that fail in the task environment (5 cases), or it indirectly leads the agent to alter package resolution, working directory, versions, or tool state so self-checks diverge from the evaluation environment (8 cases).
> - Applicability mismatch accounts for only 2 cases (1.6%), where skill metadata signals a misleading scope.
> - Finding 1: failures rarely come from obviously irrelevant skills; on-topic skills more often cause errors in required implementation elements. Separate mandatory requirements from examples, defaults, templates, and optional workflows.
> - Finding 2: a substantial share of failures occur at execution boundaries, where a skill alters the environment state or artifact location seen by the verifier. Treat task-specified paths, integration points, package state, and working directories as protected constraints.

## V 效率退化的根因

> [en] V. Root Causes of Efficiency Degradation

- 过度流程占 182 个效率退化中的 114 个（62.6%）：Skill 改变执行轨迹，增加了探索、实现、调试或验证工作，把可选活动变成必做步骤。其中过度验证 67 个（36.8%），重型实现流程 30 个（16.5%），过度探索 17 个（9.3%）。
- 上下文膨胀 46 个（25.3%）：几乎全部来自必须加载的 Skill 正文（43 个），附带材料只占 3 个。
- 依赖处理 22 个（12.1%）：任务最终通过，但 Skill 让 Agent 使用脆弱或不兼容的依赖，需要安装、配置、修复或调试。
- 发现 3：上下文开销几乎都来自必须加载的正文，应把示例、模板、长清单和背景材料移到按需加载的引用。
- 发现 4：效率退化主要由过度流程造成，而不是提示词长度本身；其中最大来源是过度验证和重型实现流程。建议根据任务不确定性、改动大小和预算调整验证范围和流程深度。

> [en]
> - Over-processing accounts for 114 of 182 efficiency regressions (62.6%): the skill reshapes execution trajectories to add exploration, implementation, debugging, or verification work, turning optional steps into mandatory ones—specifically over-verification (67 cases, 36.8%), heavyweight implementation workflows (30 cases, 16.5%), and over-exploration (17 cases, 9.3%).
> - Context bloat accounts for 46 cases (25.3%): almost all stem from the always-loaded skill body (43 cases), with bundled materials accounting for just 3.
> - Dependency handling accounts for 22 cases (12.1%): the task eventually passes, but the skill steers the agent toward brittle or incompatible dependencies requiring installation, configuration, fixes, or debugging.
> - Finding 3: context overhead comes almost exclusively from always-loaded body text; move examples, templates, long checklists, and background material into on-demand references.
> - Finding 4: efficiency regressions are driven primarily by over-processing rather than prompt length itself, led by over-verification and heavyweight implementation procedures. Adapt verification scope and process depth to task uncertainty, change size, and budget.

## VI 自动归因

> [en] VI. Automated Attribution

- SkillTriage：对已确认的目标与参照配对，预测高层类别和子类别，并给出对比证据。
- 与人工标签对比评估，不用于建立分类法或替代人工验证。

> [en]
> - SkillTriage takes confirmed target-versus-reference pairs, predicts top-level categories and subcategories, and outputs comparative evidence.
> - It is evaluated against human labels and is neither used to construct the taxonomy nor to replace manual verification.

## VII 讨论

> [en] VII. Discussion

- 未来方向一：Skill 与任务的兼容性检查，提取任务要求的字段、API、路径、输出格式、领域规则和环境约束，在 Skill 引入冲突的默认值、示例、路径或包状态假设时发出警告。
- 未来方向二：成本感知的 Skill 打包与选择，估计边际上下文成本，把任务相关示例和清单移到按需加载，预先估计额外的探索、实现、验证或依赖修复工作。
- 未来方向三：预算感知的执行策略，根据任务不确定性、仓库规模、改动风险和剩余预算调整验证范围和流程深度。

> [en]
> - Future direction 1: skill-to-task compatibility checking—extract required fields, APIs, paths, output formats, domain rules, and environment constraints from the task, and warn when a skill introduces conflicting defaults, examples, paths, or package-state assumptions.
> - Future direction 2: cost-aware skill packaging and selection—estimate marginal context overhead, push task-specific examples and checklists to on-demand loading, and forecast extra exploration, implementation, verification, or dependency-repair work upfront.
> - Future direction 3: budget-aware execution policies—adjust verification scope and workflow depth based on task uncertainty, repository size, change risk, and remaining budget.

## IX 结论

> [en] IX. Conclusion

- 307 个确认案例：125 个功能失败，182 个效率退化。
- Skill 加载应被视为有成本、需验证的配置决策。

> [en]
> - 307 confirmed cases: 125 functional failures and 182 efficiency regressions.
> - Loading a skill should be treated as a costly configuration decision that requires verification.
