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
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[The Superpowers plugin is probably making your AI coding agent worse](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent/)（Randal S. Olson，2026-12-12）。

## 开头

- 作者过去不认同新模型发布就删除指令和技能的建议。
- Superpowers 给编程 Agent 一组技能，并要求遵循特定开发流程，例如编码前先写规格和实现计划。
- 作者用 42 个真实编程 issue 检验这套结构是否有帮助。

## 我是怎么测试 Superpowers 插件的

- 30 个 issue 来自 Longtail-SWE 的 hard 分组，12 个来自 SWE-bench-Live（Python、TypeScript、Go）。
- 在 Codex 中用 Sol、Terra、Luna 三个模型，分别在装与不装 Superpowers 的情况下运行；补丁须通过所有必需检查才算解决。
- 基准仓库提供结果、方法和重跑说明。

## Superpowers 让 Codex 更慢，也更不容易解决问题

- Sol 和 Terra 装上后解决的 issue 更少，Luna 更多。作者认为它可能更适合较小的模型。
- 运行时间上升可以理解，因为流程要求写文档、测试和审查。
- Sol 每个 issue 的 token 成本中位数从 0.75 美元升到 2.19 美元，三个模型都上升。
- 他人在 Claude Code 中用 Fable 5.2 重跑，运行时间和估计成本翻倍多，解决率没有提升。
- 这些结果与作者长期的信念相反：严格的开发实践能让 Agent 做出更好的软件，即使更慢、更贵。

## 新模型出来时，重新测试你的指令

- 作者猜测部分流程在教更强的模型做它们已经会决定的事，但没有逐步拆开验证。
- 模型可能「长过」自己的指令，这一说法现在对作者更有说服力；他打算测试自己积累在技能和 AGENTS.md 中的规则。
- 作者还怀疑，告诉 Agent「怎么做」会压缩它以后找到更好解法的空间；聚焦「要做什么」和「什么算好」的指令可能更持久。
- 结论：升级模型时重新测试指令和技能。
