---
title: "The Superpowers plugin is probably making your AI coding agent worse"
title_tr: "Superpowers 插件很可能正在让你的 AI 编程 Agent 变差"
author: "Randal S. Olson"
source_url: "https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/"
published: "2026-12-12"
lang: "en"
tags: ["Skills", "AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "作者过去不认同「新模型出来就删掉 Agent 指令和技能」的说法：AGENTS.md 和技能告诉 Agent 你希望它怎么工作，一个能让编程 Agent 先写计划、测试代码、审查补丁的插件，为什么要少用？Superpowers 是 Codex、Claude Code 等编程 Agent 常用的插件，提供一组技能并要求 Agent 遵循特定开发流程，例如编码前先写规格和实现计划。它长期是作者最喜欢的插件，于是他用 42 个真实编程 issue 检验这套额外结构是否有帮助。"
  viewpoints:
    - "装上 Superpowers 后，Sol 和 Terra 解决的 issue 变少，只有 Luna 变多。作者据此认为，Superpowers 可能更适合较小、较弱的编程模型；预算允许使用 Sol 级别或更强模型时，最好先放一边。"
    - "Superpowers 让 Agent 变慢并不意外：它要求严格的开发实践，Agent 花大量时间写文档、测试和审查。"
    - "使用 Sol 时，每个 issue 的 token 成本中位数从 0.75 美元升到 2.19 美元；三个模型的成本中位数都上升了，包含主会话和子 Agent。"
    - "作者的猜测是：Superpowers 的部分流程在告诉更强的模型如何做它们自己已经能决定的事。他没有单独测试每一步，因此无法指出是哪些步骤导致变慢或 Sol 解决率下降。"
  solutions:
    - "测试方法：从 Longtail-SWE 的 hard 分组选 30 个 issue，覆盖编程基准中较少出现的语言，并挑选强 Agent 有时能解、有时解不出的题；再加入 SWE-bench-Live 中 12 个 Python、TypeScript 和 Go 的 issue。全部 42 个 issue 在 Codex 中分别用 Sol、Terra、Luna，在装与不装 Superpowers 两种情况下运行；补丁必须通过所有必需检查才算解决。"
    - "引用结果：Sol 装上后解决率 54.8%，不装为 65.5%；Terra 从 56.0% 降到 53.6%；Luna 从 27.4% 升到 34.5%（这组数字见引用该测试的 Ajay Chavda 文章，原文以图表呈现）。"
    - "Gianni Massi 在 Claude Code 中用 Fable 5.2 重跑了这个基准，发现 Superpowers 让运行时间和估计成本翻了一倍多，报告的解决率没有提升。"
    - "建议：升级模型时，不要假定你依赖的指令和技能仍然有帮助，要重新测试。"
  scope: "作者是 OpenAI 的应用 AI 工程师，从事 LLM 评测。测试只针对 Superpowers 这一个插件和 Codex 中的三个模型。作者还提到 Anthropic 报告为新模型删掉了 Claude Code 系统提示词的 80% 以上，编码评测没有可测量的损失；并推测只规定「做什么」和「什么算好」、而不锁定「怎么做」的指令，会随着模型变强更持久。"
takeaways_en:
  problem: "The author previously disagreed with the advice to delete agent instructions and skills whenever a new model drops: AGENTS.md and skills tell an agent how you want it to work, so why stop using a plugin that makes a coding agent plan first, test code, and review patches? Superpowers is a popular plugin for coding agents like Codex and Claude Code that provides skills and enforces a structured development workflow—such as writing specs and an implementation plan before coding. Because it had long been his favorite plugin, he tested across 42 real programming issues whether that extra structure actually helps."
  viewpoints:
    - "With Superpowers installed, Sol and Terra solved fewer issues while only Luna solved more. Based on this, the author concludes Superpowers may suit smaller, weaker coding models better; if your budget allows Sol-tier or stronger models, you are better off setting it aside."
    - "It is no surprise that Superpowers slows agents down: it enforces strict development practices, so the agent spends substantial time writing docs, tests, and reviews."
    - "With Sol, median token cost per issue jumped from $0.75 to $2.19, and median cost rose across all three models—including both main sessions and subagents."
    - "The author hypothesizes that parts of Superpowers' workflow prescribe how stronger models should do things they can already decide for themselves, though he did not ablate individual steps to pinpoint which ones caused slowdowns or Sol's lower solve rate."
  solutions:
    - "Methodology: selected 30 issues from the hard split of Longtail-SWE covering less common benchmark languages where strong agents sometimes succeed and sometimes fail, plus 12 Python, TypeScript, and Go issues from SWE-bench-Live. All 42 issues were run in Codex across Sol, Terra, and Luna both with and without Superpowers; a patch counted as solved only if it passed all required checks."
    - "Reported numbers: Sol's solve rate dropped from 65.5% without Superpowers to 54.8% with it; Terra dropped from 56.0% to 53.6%; Luna rose from 27.4% to 34.5% (figures cited from Ajay Chavda's write-up referencing this benchmark, as the original post presents them in charts)."
    - "Gianni Massi re-ran the benchmark in Claude Code with Fable 5.2 and found Superpowers more than doubled runtime and estimated cost with no reported gain in solve rate."
    - "Recommendation: whenever you upgrade models, do not assume the instructions and skills you rely on still help—re-test them."
  scope: "The author is an applied AI engineer at OpenAI working on LLM evaluations. The study covers only the Superpowers plugin and three models in Codex. He also notes Anthropic's report of removing over 80% of Claude Code's system prompt for newer models with no measurable coding-eval loss, and speculates that instructions specifying \"what to do\" and \"what good looks like\" rather than locking down \"how to do it\" will stay durable as models improve."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[The Superpowers plugin is probably making your AI coding agent worse](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/)（Randal S. Olson，2026-12-12）。

> [en] Structured reading notes organized by the original sections; all rights belong to the original author. Read the full post: [The Superpowers plugin is probably making your AI coding agent worse](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/) (Randal S. Olson, 2026-12-12).

## 开头

> [en] Introduction

- 作者过去不认同新模型发布就删除指令和技能的建议。
- Superpowers 给编程 Agent 一组技能，并要求遵循特定开发流程，例如编码前先写规格和实现计划。
- 作者用 42 个真实编程 issue 检验这套结构是否有帮助。

> [en]
> - The author previously disagreed with the advice to strip out instructions and skills whenever a new model launches.
> - Superpowers gives coding agents a set of skills and enforces a specific development workflow, such as writing a spec and implementation plan before coding.
> - The author tested across 42 real programming issues whether that added structure helps.

## 我是怎么测试 Superpowers 插件的

> [en] How I tested the Superpowers plugin

- 30 个 issue 来自 Longtail-SWE 的 hard 分组，12 个来自 SWE-bench-Live（Python、TypeScript、Go）。
- 在 Codex 中用 Sol、Terra、Luna 三个模型，分别在装与不装 Superpowers 的情况下运行；补丁须通过所有必需检查才算解决。
- 基准仓库提供结果、方法和重跑说明。

> [en]
> - Selected 30 issues from the hard split of Longtail-SWE and 12 from SWE-bench-Live (Python, TypeScript, Go).
> - Evaluated Sol, Terra, and Luna in Codex both with and without Superpowers; a patch had to pass all required checks to count as solved.
> - A companion benchmark repository publishes the results, methodology, and reproduction instructions.

## Superpowers 让 Codex 更慢，也更不容易解决问题

> [en] Superpowers made Codex slower and less likely to solve issues

- Sol 和 Terra 装上后解决的 issue 更少，Luna 更多。作者认为它可能更适合较小的模型。
- 运行时间上升可以理解，因为流程要求写文档、测试和审查。
- Sol 每个 issue 的 token 成本中位数从 0.75 美元升到 2.19 美元，三个模型都上升。
- 他人在 Claude Code 中用 Fable 5.2 重跑，运行时间和估计成本翻倍多，解决率没有提升。
- 这些结果与作者长期的信念相反：严格的开发实践能让 Agent 做出更好的软件，即使更慢、更贵。

> [en]
> - Sol and Terra solved fewer issues with Superpowers installed, while Luna solved more—suggesting it may fit smaller models better.
> - Higher runtime is expected because the workflow requires writing docs, tests, and reviews.
> - Median token cost per issue for Sol rose from $0.75 to $2.19, and median cost increased across all three models.
> - An independent rerun in Claude Code with Fable 5.2 more than doubled runtime and estimated cost with no gain in solve rate.
> - These findings contradicted the author's long-held belief that disciplined development practices help agents build better software even at higher time and cost.

## 新模型出来时，重新测试你的指令

> [en] Re-test your instructions when new models ship

- 作者猜测部分流程在教更强的模型做它们已经会决定的事，但没有逐步拆开验证。
- 模型可能「长过」自己的指令，这一说法现在对作者更有说服力；他打算测试自己积累在技能和 AGENTS.md 中的规则。
- 作者还怀疑，告诉 Agent「怎么做」会压缩它以后找到更好解法的空间；聚焦「要做什么」和「什么算好」的指令可能更持久。
- 结论：升级模型时重新测试指令和技能。

> [en]
> - The author suspects parts of the workflow prescribe decisions stronger models already make well on their own, though he did not ablate individual steps.
> - The idea that models can "outgrow" their instructions now feels far more persuasive; he plans to benchmark the rules accumulated in his own skills and `AGENTS.md`.
> - He also suspects prescribing "how" narrows the space for future models to find better solutions, whereas instructions focused on "what to do" and "what good looks like" should age better.
> - Bottom line: re-test your instructions and skills whenever you upgrade models.
