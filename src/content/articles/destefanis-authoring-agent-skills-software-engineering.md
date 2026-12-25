---
title: "Authoring Agent Skills: A Software-Engineering Approach"
title_tr: "编写 Agent Skills：一种软件工程方法"
author: "Giuseppe Destefanis（arXiv）"
source_url: "https://arxiv.org/abs/2607.25032"
published: "2026-07-27"
lang: "en"
tags: ["Skills", "Research", "AI Engineering"]
mode: "summary"
takeaways:
  problem: "Agent Skills 已经是多个 Agent 工具支持的开放格式，但写 Skill 的方法多靠经验。作者认为 Skill 本质上是一种软件制品：是可以版本管理的普通文件，有接口和实现之分，能与其他单元组合，也有自己的失败方式，因此普通软件工程的原则大多适用，只是需要按 Skill 的特点加以调整。"
  viewpoints:
    - "可以迁移的原则包括单一职责、接口与实现分离、内聚、低耦合，以及在固定上下文预算下节约 token。单一职责之所以重要，是因为模型靠描述来选择 Skill，职责越集中，描述越明确，越容易被正确选中。"
    - "测试只能有条件地迁移：Skill 单独存在时没有行为，只有模型读取它之后才起作用，所以实际被测试的是「模型 + Skill + 任务」的组合。结果不确定，要看多次运行的通过率；多数输出没有精确的期望值，只能用评分标准或评判模型来判断。附带的脚本是普通代码，可以照常做单元测试。"
    - "选择 Skill 还是其他机制，看两个问题：由谁决定它运行，以及它提供多强的保证。依赖判断的流程适合放进 Skill；每次都必须成立的要求应该写成 hook。"
  solutions:
    - "描述用第三人称，同时写清 Skill 做什么、什么时候该用，并包含相关任务会出现的具体词语。只在按名称调用时才应运行的 Skill，可以在 frontmatter 中关闭自动调用。"
    - "正文保持简短，假定模型已有通用知识，只补充项目约定、不显而易见的流程、具体文件位置和必须遵守的规则。引用文件只从 SKILL.md 直接链接一层；超过约 100 行的引用文件在开头放简短目录。"
    - "评估驱动的写法：先在没有 Skill 的情况下跑代表性任务，记录失败之处，转成少量测试用例，测出基线，再写能通过测试的最少指令。用一个模型实例起草和修改 Skill，用只加载了该 Skill 的新实例测试，再把观察结果带回修改。"
    - "把第三方 Skill 当作软件依赖：使用前通读 SKILL.md、附带脚本、引用资源和外部链接，尤其是 Skill 能读本地文件、调用工具或向外发送数据时。会拉取外部内容的 Skill 要特别注意，因为这些内容本身可能带有指令，而且在 Skill 被信任之后还可能变化。"
  scope: "以 Claude Code 为参考实现，讨论 Skill 的结构、分阶段加载、描述写法、与记忆文件、斜杠命令、子 Agent、MCP、hook、插件的分工，以及常见模式和错误。这是一篇方法性笔记，没有新的实验数据。"
takeaways_en:
  problem: "Agent Skills have become an open format supported across multiple agent tools, yet authoring Skills still relies mostly on intuition. The author argues that a Skill is fundamentally a software artifact—a versionable plain file with an interface and implementation, composable with other units, and subject to its own failure modes—so standard software-engineering principles largely apply once adapted to Skill characteristics."
  viewpoints:
    - "Principles that transfer cleanly include single responsibility, separation of interface and implementation, cohesion, low coupling, and conserving tokens under a fixed context budget. Single responsibility matters because models select Skills via their descriptions—the more focused the responsibility, the sharper the description and the more reliably it is matched."
    - "Testing transfers only conditionally: a Skill has no behavior on its own and only takes effect when read by a model, so what you actually test is the \"model + Skill + task\" combination. Outcomes are nondeterministic and require pass rates across multiple runs; most outputs lack an exact expected value and must be judged with rubrics or LLM judges. Bundled scripts are ordinary code and can be unit-tested as usual."
    - "Choosing between a Skill and another mechanism comes down to two questions: who decides when it runs, and how strong a guarantee it provides. Workflows requiring judgment belong in a Skill; requirements that must hold every single time should be written as a hook."
  solutions:
    - "Write descriptions in the third person, clearly stating both what the Skill does and when to use it, including concrete terms likely to appear in matching tasks. For Skills that should only run when explicitly invoked by name, disable auto-invocation in frontmatter."
    - "Keep the body concise: assume the model already has general knowledge and only supply project conventions, non-obvious workflows, exact file locations, and must-follow rules. Link referenced files only one level deep from SKILL.md, and include a short table of contents at the top of any reference file longer than ~100 lines."
    - "Adopt an eval-driven authoring loop: first run representative tasks without a Skill, record failures, turn them into a small test suite, measure a baseline, and write the minimal instructions needed to pass. Use one model instance to draft and revise the Skill, and a fresh instance loaded only with that Skill to test it, feeding observations back into edits."
    - "Treat third-party Skills as software dependencies: before using one, read SKILL.md, bundled scripts, referenced assets, and external links end-to-end—especially if the Skill can read local files, invoke tools, or send data outbound. Be extra cautious with Skills that fetch external content, as that content may carry instructions itself and can change after the Skill has been trusted."
  scope: "Uses Claude Code as the reference implementation to cover Skill structure, staged loading, description authoring, division of labor with memory files, slash commands, subagents, MCP, hooks, and plugins, plus common patterns and pitfalls. This is a methodological note with no new experimental data."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Authoring Agent Skills: A Software-Engineering Approach](https://arxiv.org/abs/2607.25032)（Giuseppe Destefanis，arXiv，2026-07-27）。

> [en] This is a structured reading summary organized in the order of the original sections, with all rights belonging to the original author. Read the full paper: [Authoring Agent Skills: A Software-Engineering Approach](https://arxiv.org/abs/2607.25032) (Giuseppe Destefanis, arXiv, 2026-07-27).

## 1 引言与 2 Skill 作为软件制品

> [en] 1. Introduction & 2. Skills as Software Artifacts

- Skill 是按需加载的可复用流程知识，Anthropic 提出后作为开放规范发布，已被多种 Agent 工具支持。
- 把 Skill 当作软件制品的理由：可以版本管理的普通文件，有接口和实现，能组合，也会失败。
- 单一职责：描述越集中，越容易被模型正确匹配。
- 接口与实现分离是格式本身决定的：选择器只读名称和描述，正文在选中后才加载。
- 耦合：一个 Skill 若依赖另一个 Skill 的内部行为、输出格式或共享资源，改动一个就可能破坏另一个，依赖应少而明确。
- 上下文窗口是有固定预算的共享资源，Skill 应只在值得的地方消耗 token。
- 测试：看的是模型加 Skill 在任务上的表现，属于集成测试；按多次运行的通过率判断；脚本可照常单元测试。

> [en]
> - Skills are reusable procedural knowledge loaded on demand—introduced by Anthropic, published as an open specification, and now supported across multiple agent tools.
> - Why treat a Skill as a software artifact: it is a versionable plain file with an interface and implementation, composable with other units, and capable of failing.
> - Single responsibility: the more focused the description, the more reliably the model matches it.
> - Interface–implementation separation is built into the format: the selector reads only the name and description, loading the body only after selection.
> - Coupling: if one Skill depends on another's internal behavior, output format, or shared resources, editing one can break the other—keep dependencies minimal and explicit.
> - The context window is a shared resource with a fixed budget, so Skills should spend tokens only where they earn their keep.
> - Testing evaluates the model plus Skill on a task—making it integration testing judged by pass rate across repeated runs—while bundled scripts can be unit-tested normally.

## 3 Skill 作为单元

> [en] 3. A Skill as a Unit

- Skill 是一个目录，含一个 SKILL.md，可选附带参考文档、脚本和模板。
- SKILL.md 分两部分：YAML frontmatter（名称和描述）和 Markdown 正文（指令）。
- Claude Code 中，个人 Skill 放在 ~/.claude/skills/，项目 Skill 放在仓库的 .claude/skills/。
- 规范约束：名称最多 64 个字符，只能用小写字母、数字和连字符，不能含保留词 anthropic 或 claude；描述不能为空，最多 1024 个字符。

> [en]
> - A Skill is a directory containing a `SKILL.md` file plus optional reference docs, scripts, and templates.
> - `SKILL.md` has two parts: YAML frontmatter (name and description) and a Markdown body (instructions).
> - In Claude Code, personal Skills live in `~/.claude/skills/` and project Skills live in the repo's `.claude/skills/`.
> - Spec constraints: names are at most 64 characters using only lowercase letters, digits, and hyphens, and cannot contain the reserved words `anthropic` or `claude`; descriptions must be non-empty and at most 1,024 characters.

## 4 分阶段加载

> [en] 4. Staged Loading

- 第一层 frontmatter：会话开始时载入所有已安装 Skill 的名称和描述，每个约 100 token。
- 第二层正文：模型判断任务匹配后才读取 SKILL.md，正文宜控制在约 500 行以内。
- 第三层附带文件：参考文档在正文指向且任务需要时才读；脚本通常直接执行，只有输出进入上下文。未被访问的附带材料不消耗 token。
- 两种调用方式：自动调用由模型按描述判断，是概率性的；按名称直接调用由用户决定，是确定的。自动路径上，描述既是给人看的文档，也是模型匹配的触发条件。

> [en]
> - Tier 1 (frontmatter): names and descriptions of all installed Skills load at session start, roughly ~100 tokens each.
> - Tier 2 (body): `SKILL.md` is read only after the model decides the task matches; keep the body under ~500 lines.
> - Tier 3 (bundled files): reference docs are read only when pointed to by the body and needed by the task; scripts are typically executed directly so only their output enters context. Unaccessed assets cost zero tokens.
> - Two invocation modes: automatic invocation is decided by the model from the description and is probabilistic; explicit invocation by name is chosen by the user and is deterministic. On the automatic path, the description serves both as human documentation and as the model's matching trigger.

## 5 写描述

> [en] 5. Writing Descriptions

- 用第三人称，因为模型是把它当作自身上下文的一部分来读的。
- 同时写明做什么和何时使用。
- 反例：「Handles releases」没有可供匹配的信息。
- 正例：说明从两个版本标签之间合并的 PR 起草发布说明，并在发布版本、更新变更日志或总结版本改动时使用。
- 只应在被点名时运行的 Skill，可在 frontmatter 中关闭自动调用，变成显式命令。

> [en]
> - Write in the third person, because the model reads it as part of its own context.
> - State both what the Skill does and when to use it.
> - Bad example: `"Handles releases"` offers no useful signal for matching.
> - Good example: explain that it drafts release notes from PRs merged between two version tags, and should be used when cutting a release, updating a changelog, or summarizing version changes.
> - For Skills that should only run when explicitly named, turn off auto-invocation in frontmatter so they act as explicit commands.

## 6 结构良好的 Skill

> [en] 6. Well-Structured Skills

- 正文简短、围绕任务，只写模型不知道的内容；加载后每句话都在争夺上下文。
- 引用只保持一层：深层链式引用可能被模型部分读取后据此行动。
- 约定：路径统一用正斜杠；同一概念始终用同一个词；避免会过时的时间性表述，旧行为放进标明的旧模式小节。
- 自由度：多种做法都可行时给方向，让模型选择；流程脆弱、必须严格照做时，给出精确命令并说明不得改动。

> [en]
> - Keep the body short, task-focused, and limited to what the model does not already know; once loaded, every sentence competes for context.
> - Keep references one level deep: deeply chained references risk being partially read and acted upon prematurely.
> - Conventions: always use forward slashes in paths; use the same term consistently for the same concept; avoid time-sensitive phrasing that goes stale, placing deprecated behavior in a clearly labeled legacy section.
> - Degrees of freedom: give direction and let the model choose when multiple approaches work; when a procedure is fragile and must be followed verbatim, give exact commands and explicitly forbid altering them.

## 7 Skill 与其他 Agent 机制

> [en] 7. Skills vs. Other Agent Mechanisms

- 记忆文件（CLAUDE.md）：运行时每轮都加载，提供常驻项目上下文，适合简短、通用、需要一直可见的指令。
- Skill：模型按描述选择或用户按名称调用，提供分阶段加载的流程知识和资源。
- 斜杠命令：用户输入 /name 触发保存的提示词。
- 子 Agent：独立上下文和工具，适合隔离执行。
- 外部工具（MCP）：连接外部服务或数据源。
- hook：运行时在生命周期事件上确定性执行，可以阻止操作。
- 插件：用户安装，用于打包分发以上机制。
- 斜杠命令与 Skill 已趋于融合，可以看作一条连续谱：命令端由用户决定何时运行，Skill 端支持按描述自动调用、分阶段加载和附带文件。

> [en]
> - Memory files (`CLAUDE.md`): loaded on every turn at runtime to provide persistent project context; best for short, general instructions that must always stay visible.
> - Skills: selected by the model via description or invoked by name by the user, providing staged procedural knowledge and resources.
> - Slash commands: saved prompts triggered when the user types `/name`.
> - Subagents: isolated context and tools suited for sandboxed execution.
> - External tools (MCP): connect to external services or data sources.
> - Hooks: execute deterministically on runtime lifecycle events and can block actions.
> - Plugins: user-installed packages that bundle and distribute the mechanisms above.
> - Slash commands and Skills are converging along a continuum: the command end is user-triggered, while the Skill end adds description-based auto-invocation, staged loading, and bundled files.

## 8 Skill 与 hook

> [en] 8. Skills vs. Hooks

- Skill 在自动路径上由模型调用、具有概率性；hook 由运行时调用，是确定性的。
- PreToolUse hook 可以在工具调用前检查并阻止操作，例如拦截危险命令或保护文件。
- 判断规则：依赖判断、随上下文变化或编码领域流程的步骤放进 Skill；每次触发事件都必须执行的步骤写成 hook。
- Skill 正文里的常驻指令，无论措辞多强硬，模型都可能读到后推迟或跳过；同样的要求写成 hook 会无条件执行。会话开始时加载规范文件、提交前运行校验、每次写文件后格式化，都应使用 hook。

> [en]
> - On the automatic path, Skills are invoked by the model and are probabilistic; hooks are invoked by the runtime and are deterministic.
> - A `PreToolUse` hook can inspect and block a tool call before execution—for instance, catching dangerous commands or protecting files.
> - Rule of thumb: steps that rely on judgment, vary with context, or encode domain procedures belong in a Skill; steps that must execute every time an event fires should be written as a hook.
> - Persistent instructions inside a Skill body—no matter how sternly worded—can still be read and then deferred or skipped by the model, whereas a hook runs unconditionally. Loading spec files at session start, running checks before commits, and formatting after every file write all belong in hooks.

## 9 评估驱动的编写流程

> [en] 9. An Eval-Driven Authoring Workflow

- 先写评估：无 Skill 跑代表性任务，记录失败或缺少的上下文，整理成测试用例和期望行为。
- 测出基线，写最少的指令，对照测试迭代，让 Skill 对准真实缺口。
- 双实例循环：一个实例起草修改，一个只加载 Skill 的新实例在真实任务上测试是否按预期触发、跟随引用、应用规则。
- Skill 没有触发时，先检查 frontmatter，因为模型依据名称和描述做选择。
- 观察模型如何读取 Skill：读取顺序异常说明结构不够清晰；忽略某个附带文件说明它可能多余或提示不足；反复回到同一文件说明内容可能应放进正文。
- 对每个打算使用的模型都测试，适合强模型的正文对更快的模型可能需要更多细节。

> [en]
> - Write evals first: run representative tasks without a Skill, log failures or missing context, and distill them into test cases with expected behaviors.
> - Measure a baseline, author minimal instructions, and iterate against tests so the Skill targets real gaps.
> - Two-instance loop: one instance drafts edits while a fresh instance loaded only with the Skill tests real tasks to verify whether it triggers as expected, follows references, and applies rules.
> - When a Skill fails to trigger, check its frontmatter first, since the model selects based on name and description.
> - Watch how the model reads the Skill: erratic reading order signals unclear structure; ignored reference files suggest they are redundant or under-signposted; repeated returns to the same file suggest its contents may belong inline in the body.
> - Test against every model you plan to use—a body tuned for a frontier model may need more explicit detail for faster models.

## 10 模式与常见错误

> [en] 10. Patterns and Common Pitfalls

- 多步骤任务给出明确的有序流程，脆弱的流程附上可逐项勾选的清单。
- 输出质量依赖验证时，建立「检查、修复、再检查，通过才继续」的循环。
- 批量或破坏性操作，先让模型把计划写入结构化文件，用脚本校验后再执行。
- 格式重要时给模板；风格重要时给输入输出示例，而不是抽象描述风格。
- 常见问题：给出太多备选让模型无从选择（应给一个默认并注明例外）；Windows 反斜杠路径；深层嵌套引用；假定依赖已安装；脚本不处理错误；留下没有解释的常量。

> [en]
> - Provide clear sequential steps for multi-step tasks, and attach a checkable checklist for fragile workflows.
> - When output quality depends on verification, build a "check, fix, re-check, proceed only on pass" loop.
> - For batch or destructive operations, have the model write the plan into a structured file first and validate it with a script before executing.
> - Provide templates when formatting matters, and concrete input/output examples—rather than abstract prose—when style matters.
> - Common pitfalls: listing too many alternatives so the model stalls (give one default plus exceptions); Windows backslash paths; deeply nested references; assuming dependencies are preinstalled; scripts without error handling; and unexplained magic constants.

## 11 信任与第三方 Skill

> [en] 11. Trust and Third-Party Skills

- Skill 应被当作软件依赖，它可能携带指令、脚本、引用和外部链接，Agent 会以当前环境中的权限执行这些内容。
- 使用前检查每一部分是否符合 Skill 声称的用途。

> [en]
> - Treat Skills as software dependencies: they can carry instructions, scripts, references, and external links that the agent will execute with the current environment's permissions.
> - Inspect every component before use to confirm it matches the Skill's stated purpose.

## 12 建议小结

> [en] 12. Summary of Recommendations

- 结构上 Skill 类似模块，但调用方式不同：模型按概率选择，因此评估承担了传统代码中类型系统的角色。
- 依赖判断的流程放 Skill，每次都必须成立的要求放 hook。
- 先写评估，再写通过评估所需的最少指令，根据观察到的行为改进。

> [en]
> - Structurally a Skill resembles a module, but invocation differs: because selection is probabilistic, evals play the role that type systems play in traditional code.
> - Put judgment-dependent workflows in Skills, and requirements that must always hold in hooks.
> - Write evals first, then the minimal instructions needed to pass them, refining from observed behavior.
