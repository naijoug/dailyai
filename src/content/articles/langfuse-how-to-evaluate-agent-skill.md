---
title: "How to evaluate an agent skill"
title_tr: "如何评测一个 Agent 技能"
author: "Lotte Verheyden（Langfuse）"
source_url: "https://langfuse.com/blog/2026-12-01-how-to-evaluate-an-agent-skill"
published: "2026-12-01"
lang: "en"
tags: ["Skills", "AI Engineering", "Agents"]
mode: "summary"
takeaways:
  problem: "Agent 技能能以结构化方式给 Agent 细致的指令，但怎么评测一个技能？人们容易像评测系统提示词那样评测技能，而技能不是提示词，技能评测也不是提示词评测。"
  viewpoints:
    - "区别之一是渐进披露：提示词始终在 Agent 上下文里；技能开始时只有 frontmatter 在上下文中，Agent 认为有用时才加载 SKILL.md 和其他文件。因此不能默认 Agent 已经知道技能内容。"
    - "区别之二是行为更复杂：把内容放进技能，本身就说明它复杂到无法塞进一段始终完整在上下文中的长文本。"
    - "评测前要把两个问题分开：Agent 自己选择时会不会选中正确的技能；技能被使用时是否真的有帮助。"
    - "每次编辑技能都要测两件事：技能路由（所有技能可用，检查是否选中正确技能、没有互相干扰）和技能质量或提升（强制使用技能，对比不使用技能或上一版本）。"
  solutions:
    - "路由评测：数据集每条包含提示词加环境，以及应当被加载的技能文件作为期望输出；把技能与 trace 关联后，用基于代码的评测器检查 trace 中记录的技能和文件。"
    - "技能层面的触发与共存：检验 description 是否足够清楚，让 Agent 该加载时加载、不该加载时不加载。技能库越大越重要，新增技能可能悄悄把原本路由到旧技能的提示词抢走。"
    - "技能内部路由：较大的技能把核心规则和路由索引放在 SKILL.md，把工作流放到 references/，这些子文件是否被加载需要逐一测试。"
    - "质量评测看两类指标：结果与轨迹质量（能否构建、测试是否通过、是否出现预期代码模式、工作区是否干净、有无附带写入、是否使用技能指定的 CLI 或 SDK、步骤顺序、输出格式），按约束逐项打分；轨迹效率与成本（工具错误率、绕路率，以及仅统计通过的运行的 token 成本、轮数和耗时）。"
    - "建议顺序：先读 trace；先加路由评测，技能根本没被加载时其他指标都是噪声；再加入由错误分析得出的结果与轨迹评测；模型升级后重新跑「不使用技能」的基线，因为新模型会吸收旧技能，由此判断哪些技能可以去掉。"
  scope: "面向维护技能库、需要判断技能是否有效的团队。Langfuse 以自家 Langfuse 技能为例；文中提到在自家 CLI 技能迭代中，跟踪 CLI 错误率发现了 25% 的幻觉参数率和影响 90% 运行的「No server URL found」重试循环，两处都用对 SKILL.md 的两行修改修好。"
takeaways_en:
  problem: "Agent skills give agents detailed instructions in a structured way, but how do you evaluate a skill? People tend to evaluate skills the same way they evaluate system prompts—yet a skill is not a prompt, and skill evaluation is not prompt evaluation."
  viewpoints:
    - "First difference: progressive disclosure. Prompts stay in the agent's context from the start, whereas for skills only the frontmatter is initially in context—the agent loads SKILL.md and other files only when it decides they are useful. You therefore cannot assume the agent already knows a skill's contents."
    - "Second difference: more complex behavior. Putting instructions into a skill already implies the behavior is too complex to cram into a single long text kept permanently in context."
    - "Separate two questions before evaluating: when the agent chooses on its own, does it pick the right skill? And when the skill is actually used, does it genuinely help?"
    - "Every time you edit a skill, test two things: skill routing (make all skills available and check whether the right skill is selected without interference) and skill quality or lift (force the skill to be used and compare against no skill or the previous version)."
  solutions:
    - "Routing evals: each dataset item pairs a prompt plus environment with the skill files expected to be loaded; after linking skills to traces, use a code-based evaluator to check which skills and files were recorded in the trace."
    - "Skill-level triggering and coexistence: test whether the description is clear enough for the agent to load the skill when it should and skip it when it shouldn't. This matters more as a skill library grows, since a new skill can quietly steal prompts that previously routed to an existing one."
    - "Intra-skill routing: larger skills keep core rules and a routing index in SKILL.md while placing workflows in references/; whether each subfile gets loaded when needed must be tested individually."
    - "Quality evals track two metric groups: outcome and trajectory quality (whether it builds, tests pass, expected code patterns appear, workspace stays clean, no collateral writes, whether the specified CLI or SDK is used, step ordering, output format), scored per constraint; and trajectory efficiency and cost (tool error rate, detour rate, plus token cost, turns, and latency measured only on passing runs)."
    - "Recommended sequence: read traces first; add routing evals first since other metrics are noise if the skill is never loaded; then add outcome and trajectory evals derived from error analysis; re-run the \"no skill\" baseline after model upgrades because newer models absorb older skills, telling you which skills can be retired."
  scope: "For teams maintaining a skill library who need to judge whether skills actually work. Langfuse uses its own Langfuse skills as an example; during iterations on its CLI skill, tracking CLI error rates uncovered a 25% hallucinated-flag rate and a \"No server URL found\" retry loop affecting 90% of runs—both fixed with two-line edits to SKILL.md."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[How to evaluate an agent skill](https://langfuse.com/blog/2026-12-01-how-to-evaluate-an-agent-skill)（Lotte Verheyden，Langfuse，2026-12-01）。

> [en] Reading notes organized in the original section order. All rights belong to the original author. Read the full article: [How to evaluate an agent skill](https://langfuse.com/blog/2026-12-01-how-to-evaluate-an-agent-skill) (Lotte Verheyden, Langfuse, 2026-12-01).

## 为什么技能评测不是提示词评测

> [en] Why Skill Evaluation Is Not Prompt Evaluation

- 渐进披露：提示词从第一轮起就在上下文中；技能第一轮只有 frontmatter，Agent 决定使用时才加载 SKILL.md，之后需要时再读参考文件。
- 行为更复杂：技能承载的是一段长提示词装不下的复杂行为，评测重点随之改变。

> [en]
> - Progressive disclosure: prompts are in context from turn one; skills start with only their frontmatter in context, loading SKILL.md only when the agent decides to use it, and reading reference files later as needed.
> - More complex behavior: skills carry complex behaviors that cannot fit in a single long prompt, shifting what evaluation needs to focus on.

## 把技能路由和技能质量分开

> [en] Separate Skill Routing from Skill Quality

- 两个问题：Agent 自己选时是否选对技能；使用技能后是否真的有帮助。
- 路由评测让所有技能可用；质量评测强制使用技能，与不使用技能或上一版本对比。

> [en]
> - Two distinct questions: does the agent pick the right skill when choosing on its own, and does using the skill actually help?
> - Routing evals make all skills available; quality evals force the skill to be used and compare against no skill or the previous version.

## 评测技能路由

> [en] Evaluating Skill Routing

- 数据集条目把提示词和环境与应加载的技能文件配对；运行 Agent 得到 trace，再用代码评测器比对 trace 里记录的技能和文件。
- 技能层面：description 是否让技能在该触发时触发。新增技能会与已有技能争夺注意力，可能改变已有技能的路由。
- 技能内部：references/ 下的子文件是否在需要时被加载，要单独测试。

> [en]
> - Dataset items pair a prompt and environment with the skill files expected to be loaded; run the agent to collect traces, then use a code-based evaluator to compare against the skills and files recorded in the trace.
> - Skill level: test whether the description triggers the skill when it should. Newly added skills compete with existing skills for attention and can alter routing for older skills.
> - Intra-skill level: test separately whether subfiles under references/ are loaded when needed.

## 评测技能质量

> [en] Evaluating Skill Quality

- 强制使用技能，与基线对比，把技能质量与路由隔离开。
- 结果与轨迹质量指标示例：构建通过、测试通过、预期代码模式、工作区干净、无附带写入、遵循工具、步骤顺序（如破坏性操作前先 dry run）、输出格式。
- 技巧：按约束逐项打分，避免一个笼统分数；Agent 可以迭代的流程用 pass@k，生产迁移或合规审查这类场景用 pass^k。
- 效率与成本：强模型常常能从糟糕的指令中恢复，质量指标可能掩盖严重摩擦。要看工具错误率、绕路率（如放弃技能推荐的 CLI 改用 curl），以及只统计通过运行的 token、轮数和耗时。
- 生产中还可以统计路由错误的成本，找出最值得先修的路由失败。

> [en]
> - Force the skill to be used and compare against a baseline to isolate skill quality from routing.
> - Example outcome and trajectory quality metrics: builds cleanly, tests pass, expected code patterns, clean workspace, no collateral writes, tool adherence, step ordering (e.g., dry run before destructive operations), and output format.
> - Tips: score each constraint individually rather than using a single aggregate score; use pass@k for workflows where the agent can iterate, and pass^k for high-stakes scenarios like production migrations or compliance reviews.
> - Efficiency and cost: strong models often recover from poor instructions, so quality metrics alone can mask severe friction. Track tool error rate, detour rate (e.g., abandoning the recommended CLI for curl), and measure tokens, turns, and latency only across passing runs.
> - In production, you can also measure the cost of routing errors to prioritize which routing failures to fix first.

## 如何安排顺序，避免被指标牵着走

> [en] How to Sequence Evals Without Letting Metrics Drive You

- 先确保 trace 记录了技能使用情况：有哪些技能可用、何时加载、具体加载了哪些文件。
- 顺序：读 trace；先加路由评测；再加结果和轨迹评测；模型升级后重跑不使用技能的基线，决定去掉哪些技能。

> [en]
> - First ensure traces capture skill usage: which skills were available, when they were loaded, and exactly which files were read.
> - Sequence: read traces first; add routing evals next; then add outcome and trajectory evals; after model upgrades, re-run the no-skill baseline to decide which skills to remove.
