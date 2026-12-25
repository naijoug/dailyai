---
title: "How Uber Evals 1 Million Agent Skill Invocations a Month"
title_tr: "Uber 如何评估每月一百万次 Agent Skill 调用"
author: "Andrew Mager、Jason Varbedian、Uday Kiran Medisetty（Uber）"
source_url: "https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/"
published: "2026-11-23"
lang: "en"
tags: ["Skills", "AI Engineering", "Agents"]
mode: "summary"
takeaways:
  problem: "Skill 是 Uber 软件工厂的基础构件之一。Uber 的共享 Skill 市场从 2025 年 10 月的 1 个 Skill 增长到一年后的 5,000 多个，数千人写过 Skill，Agent 在一个月内调用 Skill 超过 100 万次。企业规模下，Skill 的管理、质量、效率和分发都带来挑战。文章面向正在全公司推广 Agent 的团队，分享如何改进 AI 赋能，以及如何借助 Agent 本身来做。"
  viewpoints:
    - "Skill 就是一个工作流，可以短到编辑一个 Linear issue，也可以长到完整的根因分析。它是一个目录，SKILL.md 包含名称、描述和指令正文，还可以附带脚本和参考文件。Agent 分三阶段加载：始终加载名称和描述（约 100 token）；运行时加载正文（控制在 500 行以内）；按需加载脚本和参考文件。"
    - "存放 Skill 的最佳位置是 Git 仓库，因为版本控制本身就为每个 Skill 提供了所有者、审查和历史。"
    - "市场分为三层，Skill 逐层升级时期望的质量和效率也更高：领域层由团队自己指定审查人，一次同行批准加 CI 检查即可发布；核心层是广泛使用的 Skill，由团队推荐、测试和维护，平台团队审查每次变更；常驻层约 100 个通用 Skill 对所有人开启。"
    - "在大多数情况下，Skill 让会话更成功、成本更低。收益最大的是给 Agent 提供它难以自行找到或理解的东西的 Skill，例如访问内部文档或运行数仓查询的方法。"
    - "随着使用增长和模型进步，重点从编写 Skill 转向 Skill 质量和评估。尚未解决的问题是评估那些很少运行、却很重要、又难以评判的工作流。"
  solutions:
    - "一个安装入口服务所有 Agent：内部 CLI aifx 屏蔽各 Agent 在 Skill 定义和安装上的差异，按公司默认、团队或项目、仓库、工作目录、用户、本地覆盖六层合并配置，后面的层只能添加插件，不能移除前面层添加的插件。工程师在 Claude Code、Codex 和 OpenCode 之间切换时保留同一套 Skill。"
    - "发现：提供 find-skills Skill 来查找、下载并运行合适的 Skill；用评估结果和运行次数对 Skill 分类和排序，生成质量分；借助内部上下文图，员工可以问「我的同事在用哪些我没用的 Skill」。"
    - "度量：通过 hook 用 OpenTelemetry 收集使用事件，记录 Skill、版本，以及是 Agent 自行选择还是用户直接输入命令，不包含提示词文本和文件内容。每个 Skill 计算 12 项指标，包括用户数、留存、成本、延迟和错误，作者可在 Skill Workshop 中查看。"
    - "质量：Skill Workshop 从规格出发，规格记录 Skill 的目标、输出、必需或禁止的工具操作，以及目标 Agent 和模型，再由它编译出 SKILL.md 和测试提示词，模型或 Agent 变化时重新编译。另有 lint 检查，例如步骤编号且每步只有一个目标并带有至少软性的验证方式、每步给出具体命令并在下一步前检查结果、包含错误恢复表（「重试」不算）。"
    - "评估集建议约 5% 为带固定输入、期望输出和工具 mock 的黄金用例，80% 为按轨迹评分的真实提示词，15% 由作者评判。轨迹指 Agent 是否按正确顺序使用了正确的 Skill 和工具。评估在后台 Agent 平台、托管沙箱和远程开发机三种环境运行，干净环境能发现依赖作者本机路径、缓存文档或操作系统工具的问题。通过率在 70% 到 90% 的评估有时比 100% 通过的更有用，因为 100% 可能意味着评估漏掉了有意义的变化。"
    - "消融：在隔离环境中用相同输入，分别在有 Skill、无 Skill 和只保留部分 Skill 的情况下回放真实提示词，由盲评选出更好的答案。模型变强后，更多文字可能降低表现，因此也会测试删减 Skill 中的文字。"
    - "降低成本：用代码代替 LLM，把不变的步骤放进脚本；让 Skill 在使用更便宜模型的子 Agent 中运行，一个链路追踪 Skill 的单次调用成本下降 46%；结果小且总是需要时，在加载 Skill 时就运行脚本，一个搜索 Skill 从四轮降到三轮，平均成本下降 32%；把轮询移出主会话。受 Cloudflare Code Mode 启发，把常见工具调用流程移入通过网关调用工具的脚本，并禁止在 Skill 和插件中使用会安装工具服务器的 .mcp.json。"
    - "让 Agent 自己报 bug：常驻 Skill log-papercut 让每个 Agent 都能提交结构化报告，写明尝试了什么、期望什么、实际发生了什么、怎样能修复。三个月内 Agent 提交了数千条，已修复数百条。"
  scope: "面向在企业内部大规模推广 Agent 和 Skill 的平台团队。文末提到后续方向包括：对 Skill 内容做 A/B 测试以便灰度重要 Skill 的变更、按模型编译 Skill、收集和处理 Skill 运行轨迹、Skill 推荐和任务路由。人工信号方面，在自动软件维护工厂 Fawkes 中，PR 收到评论、反复修改或未被接受时，这些信号会用于改进生成它们的 Skill，被阻塞的 PR 会进入评估集。"
takeaways_en:
  problem: "Skills are a foundational building block of Uber's software factory. Uber's shared Skill marketplace grew from 1 Skill in October 2025 to over 5,000 a year later, authored by thousands of people, with agents invoking Skills over 1 million times per month. At enterprise scale, managing Skill governance, quality, efficiency, and distribution poses real challenges. This article is aimed at teams rolling out agents company-wide, sharing how to improve AI enablement—and how to use agents themselves to do it."
  viewpoints:
    - "A Skill is simply a workflow—as short as editing a Linear issue or as long as a full root-cause analysis. It is a directory where SKILL.md holds the name, description, and instruction body, optionally accompanied by scripts and reference files. Agents load it in three stages: always loading the name and description (~100 tokens); loading the body at runtime (kept under 500 lines); and loading scripts and reference files on demand."
    - "The best home for Skills is a Git repository, because version control natively gives every Skill ownership, review, and history."
    - "The marketplace has three tiers, with higher quality and efficiency expectations as Skills move up: the Domain tier lets teams appoint their own reviewers and ship with one peer approval plus CI checks; the Core tier holds widely used Skills recommended, tested, and maintained by teams with platform-team review on every change; the Always-On tier enables ~100 general-purpose Skills for everyone."
    - "In most cases, Skills make sessions more successful and less expensive. The biggest gains come from Skills that give agents what they struggle to discover or understand on their own, such as how to access internal docs or run data warehouse queries."
    - "As usage scales and models improve, the focus shifts from authoring Skills to Skill quality and evaluation. The open problem is evaluating workflows that run rarely yet matter greatly and are hard to judge."
  solutions:
    - "One installer for every agent: the internal CLI aifx abstracts away differences across agents in Skill definition and installation, merging config across six layers—company default, team/project, repo, working directory, user, and local override—where later layers can only add plugins and never remove ones added earlier. Engineers keep the exact same set of Skills when switching among Claude Code, Codex, and OpenCode."
    - "Discovery: a find-skills Skill locates, downloads, and runs the right Skill; eval results and run counts classify and rank Skills to produce a quality score; via an internal context graph, employees can ask \"which Skills are my teammates using that I am not\"."
    - "Measurement: hooks emit usage events via OpenTelemetry capturing the Skill, version, and whether it was chosen by the agent or invoked directly by the user, without prompt text or file contents. Twelve metrics are computed per Skill—including users, retention, cost, latency, and errors—viewable by authors in Skill Workshop."
    - "Quality: Skill Workshop starts from a spec recording the Skill's goals, outputs, required or forbidden tool actions, and target agents/models, then compiles SKILL.md and test prompts, recompiling when models or agents change. Additional lint checks enforce numbered steps with one goal and at least soft verification per step, concrete commands with result checks before advancing, and an error-recovery table (\"retry\" does not count)."
    - "Eval suite mix: roughly 5% golden cases with fixed inputs, expected outputs, and mocked tools; 80% real prompts graded by trajectory; and 15% author-judged cases. Trajectories check whether the agent used the right Skills and tools in the right order. Evals run across three environments—background agent platform, managed sandboxes, and remote dev machines—where clean environments catch dependencies on an author's local paths, cached docs, or OS tools. Evals passing at 70%–90% are sometimes more useful than 100%, since 100% can mean the eval misses meaningful regressions."
    - "Ablations: replay real prompts with identical inputs in isolated environments with the Skill, without the Skill, and with only parts of the Skill, using blind judging to pick the better answer. As models grow stronger, extra text can hurt performance, so removing text from Skills is also tested."
    - "Cost reduction: replace LLM reasoning with code by moving invariant steps into scripts; run Skills inside subagents on cheaper models (cutting per-call cost of a distributed-tracing Skill by 46%); run scripts at Skill load time when outputs are small and always needed (dropping a search Skill from four turns to three and cutting average cost by 32%); move polling out of the main session. Inspired by Cloudflare Code Mode, move common tool-call sequences into scripts that call tools through a gateway, and ban .mcp.json files that install tool servers inside Skills and plugins."
    - "Let agents file their own bugs: the always-on Skill log-papercut lets any agent submit a structured report stating what it tried, what it expected, what actually happened, and how to fix it. Agents filed thousands of reports in three months, leading to hundreds of fixes."
  scope: "Targeted at platform teams rolling out agents and Skills across an enterprise. Future directions noted at the end include A/B testing Skill content for gradual rollouts of critical changes, compiling Skills per model, collecting and processing Skill trajectories, and Skill recommendation and task routing. For human signals, in the automated software maintenance factory Fawkes, PR comments, repeated revisions, or rejections feed back into improving the Skills that generated them, and blocked PRs enter the eval set."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[How Uber Evals 1 Million Agent Skill Invocations a Month](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)（Andrew Mager、Jason Varbedian、Uday Kiran Medisetty，Uber，2026-11-23）。

> [en] This article summarizes the key takeaways in the section order of the original piece; all rights belong to the original authors. Read the full article here: [How Uber Evals 1 Million Agent Skill Invocations a Month](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) (Andrew Mager, Jason Varbedian, Uday Kiran Medisetty, Uber, 2026-11-23).

## 企业规模下的 Skills

> [en] Skills at Enterprise Scale

- 共享市场从 1 个增长到 5,000 多个 Skill，单月调用超过 100 万次。
- Skill 是一个工作流，原文引用「企业的原子单位是工作流」。
- 三阶段加载：名称和描述约 100 token；正文少于 500 行；脚本和参考按需加载。

> [en]
> - The shared marketplace grew from 1 to over 5,000 Skills, with more than 1 million invocations per month.
> - A Skill is a workflow; the article quotes that "the atomic unit of the enterprise is the workflow."
> - Three-stage loading: name and description (~100 tokens); body under 500 lines; scripts and references loaded on demand.

## 分发 Skills

> [en] Distributing Skills

- 统一放在 Git 仓库，天然有所有者、审查和历史。
- 三层：领域层（团队指定审查人，一次同行批准加 CI）、核心层（平台团队审查每次变更）、常驻层（约 100 个对所有人开启，覆盖 PR、代码审查、工具访问、数据分析和聊天）。
- aifx：一个命令行工具为所有 Agent 提供登录、Skill 和工具；支持按插件或单个 Skill 安装；六层配置合并，后面的层只增不减；支持按工程师、数据科学家等角色设置默认 Skill。

> [en]
> - Stored centrally in a Git repository, providing built-in ownership, review, and history.
> - Three tiers: Domain tier (team-designated reviewers, one peer approval plus CI), Core tier (platform team reviews every change), and Always-On tier (~100 Skills enabled for everyone covering PRs, code review, tool access, data analysis, and chat).
> - aifx: a single CLI providing login, Skills, and tools across all agents; supports installing by plugin or individual Skill; six-layer config merging where later layers are additive-only; supports role-based default Skills for engineers, data scientists, and more.

## Skill 发现

> [en] Skill Discovery

- find-skills Skill 查找并下载合适的 Skill。
- 用评估和运行次数分类排序，生成质量分。
- 通过上下文图查询同事在用而自己没用的 Skill。

> [en]
> - The find-skills Skill searches for and downloads appropriate Skills.
> - Skills are categorized and ranked using evals and run counts to generate a quality score.
> - Employees can query the context graph to find Skills their teammates use that they do not.

## 度量 Skill 使用

> [en] Measuring Skill Usage

- hook 通过 OpenTelemetry 上报事件，记录 Skill、版本和触发方式，不含提示词和文件内容。
- 每个 Skill 12 项指标，展示在 Skill Workshop 的 Skill 页面上。

> [en]
> - Hooks report events via OpenTelemetry, recording the Skill, version, and trigger method without capturing prompts or file contents.
> - Twelve metrics per Skill are displayed on each Skill's page in Skill Workshop.

## 永无止境的 Skill 质量之战

> [en] The Never-Ending Battle for Skill Quality

- Skill 需要在多种上下文、需要人工判断的领域和多种 Agent 环境中工作。
- Skill Workshop 覆盖编写、测试、发布和根据真实运行改进的各阶段，直到更好的模型让 Skill 不再必要而退役。
- 先写规格，保持 Skill 的意图，便于在模型和框架变化时重新编译。
- lint 规则：步骤编号、单一目标、可验证；具体命令并检查结果；错误恢复表。

> [en]
> - Skills must operate across varied contexts, domains requiring human judgment, and multiple agent environments.
> - Skill Workshop spans authoring, testing, publishing, and iterating from real runs—all the way to retirement once better models make a Skill unnecessary.
> - Write the spec first to preserve the Skill's intent, making it easy to recompile as models and frameworks evolve.
> - Lint rules: numbered steps with a single goal and verification; concrete commands with result checks; and an error-recovery table.

### 评估

> [en] Evaluation

- 评估集构成：约 5% 黄金用例、80% 真实提示词按轨迹评分、15% 作者评判。
- 三种运行环境，干净环境暴露「在我机器上能跑」的依赖。
- 70% 到 90% 通过率的评估可能更有用。
- 判断是否通过需要决定什么重要，LLM 评判在有人工标注集时效果最好。
- 轨迹评估看 Agent 试图做什么、为什么，例如是否查询了表、读了文档、检查了错误恢复说明；结果分和轨迹分一起用于评估 Skill 变更。

> [en]
> - Eval suite composition: ~5% golden cases, 80% real prompts graded by trajectory, and 15% author-judged cases.
> - Three execution environments, where clean environments expose "works on my machine" dependencies.
> - Evals with a 70%–90% pass rate can be more informative than 100%.
> - Determining pass/fail requires deciding what matters; LLM judges work best when backed by a human-labeled dataset.
> - Trajectory evaluation inspects what the agent tried to do and why—such as querying tables, reading docs, or consulting error-recovery instructions; outcome scores and trajectory scores are combined to assess Skill changes.

### 少即是多：消融

> [en] Less Is More: Ablations

- 在隔离环境中对比有无 Skill 以及只保留部分 Skill 的结果，盲评选出更好答案。
- 大多数情况下 Skill 让会话更成功、成本更低，收益最大的是提供内部文档访问或数仓查询能力的 Skill。

> [en]
> - Compare outcomes with the Skill, without it, and with partial versions in isolated environments, using blind judging to select the better answer.
> - In most cases, Skills increase session success and lower cost, with the largest gains coming from Skills that enable internal documentation access or data warehouse queries.

## Skill 效率

> [en] Skill Efficiency

- 数仓查询 Skill 的消融：不用 Skill 的会话工具调用多 13%，工具错误多六倍，耗时长 31%，使用 Skill 的答案赢得 87% 的比较。
- Skill 的指令、工具调用和结果进入上下文，之后每一轮都要再次为其付费。
- 成本测量：用 Skill 调用前后的累计成本快照相减，得到单次调用成本。
- 降本手段：代码代替 LLM；在更便宜模型的子 Agent 中运行；加载时运行脚本；把轮询移到后台 Agent。
- Code Mode：默认 MCP 安装会把每个工具的完整描述加载进每次调用，超过 100 个工具时这些定义在用户输入前就占 5 万到 7 万 token。改为脚本通过网关调用工具后，成功率、延迟和成本都有改善。Code Mode Skill 成为公司其他 Skill 按名称引用的包。

> [en]
> - Ablation of a data warehouse query Skill: sessions without the Skill made 13% more tool calls, hit 6x more tool errors, and took 31% longer, while answers using the Skill won 87% of comparisons.
> - A Skill's instructions, tool calls, and results enter the context window, meaning every subsequent turn pays for them again.
> - Cost measurement: subtract cumulative cost snapshots taken before and after a Skill invocation to obtain per-invocation cost.
> - Cost-reduction levers: replace LLM calls with code; run inside a subagent using a cheaper model; execute scripts on Skill load; move polling to background agents.
> - Code Mode: default MCP installations load full descriptions of every tool into every call—with 100+ tools, those definitions consume 50,000–70,000 tokens before the user even types anything. Switching to scripts that call tools via a gateway improved success rates, latency, and cost, and Code Mode Skills became reusable packages referenced by name from other company Skills.

## 持续改进与 Agent 自己报 bug

> [en] Continuous Improvement and Agents Filing Their Own Bugs

- Skill 失效的原因很多：模型升级、工具参数变化、Agent 框架变化。
- Agent 知道自己在和某个奇怪的错误斗争，有时能绕过，但会浪费 token 和上下文。
- log-papercut 常驻 Skill 让 Agent 报告遇到的阻力，报告按 Skill 汇总到一个看板。
- 处理流程：分组、分诊、根因分析、修复、评估、批准，上线后度量和回归检查后再关闭。
- 典型修复：PR Skill 把提交信息写入共享临时文件，两个并发会话互相改了对方的 PR；部署 Skill 让 Agent 传秒级时间戳而 API 需要毫秒；配置查询 Skill 在键不存在时返回另一个属性且不报错；PR Skill 在没有 CI 的仓库上等待检查，反复遇到同样的 404 直到超时。
- 人工信号：PR 的评论、修改和未接受情况用于改进 Skill，被阻塞的 PR 进入评估集。

> [en]
> - Skills break for many reasons: model upgrades, tool parameter changes, and agent framework updates.
> - Agents know when they are fighting a weird error and can sometimes work around it, but at the cost of wasted tokens and context.
> - The always-on log-papercut Skill lets agents report friction they encounter, aggregating reports by Skill onto a single dashboard.
> - Workflow: grouping, triage, root-cause analysis, fix, evaluation, approval, and closing only after post-launch metrics and regression checks.
> - Representative fixes: a PR Skill writing commit messages to a shared temp file caused concurrent sessions to overwrite each other's PRs; a deploy Skill told the agent to pass timestamps in seconds when the API expected milliseconds; a config-lookup Skill silently returned a different property when a key was missing; a PR Skill waited for checks on repos without CI, hitting repeated 404s until timing out.
> - Human signals: PR comments, revisions, and rejections feed back into Skill improvements, and blocked PRs are added to the eval set.

## 结论与摘要

> [en] Conclusion and Summary

- 重点从写 Skill 转向质量和评估。
- 一种格式、一个仓库服务所有 Agent；Skill 不只给工程师用；先写规格；少即是多；从轨迹改进 Skill；Agent 自己报 bug。

> [en]
> - The focus is shifting from authoring Skills to quality and evaluation.
> - One format and one repo for all agents; Skills are not just for engineers; start with a spec; less is more; improve Skills from trajectories; let agents file their own bugs.
