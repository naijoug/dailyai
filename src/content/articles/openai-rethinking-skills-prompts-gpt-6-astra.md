---
title: "Rethinking skills and prompts for GPT-6 Astra"
title_tr: "为 GPT-6 Astra 重新思考 Skills 和提示词"
author: "Eric Provencher（OpenAI）"
source_url: "https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra"
published: "2026-09-11"
lang: "en"
tags: ["Skills", "Models", "AI Engineering"]
mode: "summary"
takeaways:
  problem: "编程 Agent 进步很快，最佳实践也在快速变化。模型能力更强后，过去需要大量手把手引导和脚手架的事情不再需要。过去一年使用 Codex 等 Agent 的人，往往为了引导模型得到好结果积累了大量指令，这些指令可能是 Skills、AGENTS.md 或任务提示词。每次模型发布都值得重新审视这些假设，到了 GPT-6 Astra 更是如此。"
  viewpoints:
    - "很多人默认在项目里打包大量 Skill，每个 Skill 的名称和描述都会载入模型上下文，让模型知道何时使用。但很多描述太长，Skill 太多时 Codex 会缩短描述以适应上下文，模型看到的每个描述都变少，更难选对 Skill。"
    - "更糟的是，描述之间可能互相矛盾，或过分强调 Skill 的使用时机，导致模型加载对当前任务并没有帮助的指令。"
    - "渐进式披露是有用 Skill 的关键标志之一：读取 Skill 会占用上下文，让会话更接近压缩，还可能引入与当前任务无关的指引。"
    - "很多 Skill 被写成详尽的行程表或菜谱。模型理解细微差别和歧义的能力已经更强，过去有帮助的过度具体指引，现在反而可能妨碍结果。"
    - "仓库里的 Skill 也会引导其他贡献者的 Agent，而这些 Agent 可能使用不同的模型。对 Sol 或 Luna 有帮助的指引，可能过度约束 GPT-6 Astra。"
  solutions:
    - "Skill 描述应尽量短，同时说清模型何时应该使用。反例：描述一个迁移 Skill 时写「处理数据库、查询、模型或持久化时使用」，会让模型只要碰到数据库相关内容就使用它。正例：「在新增或修改迁移，或审查迁移上线方案时使用」。OpenAI 已更新 $skill-creator 的指引来缓解这些常见失败模式。"
    - "包含多个工作流的 Skill，把根文档做成最小的路由器，指向辅助文档和脚本，给模型足够的指引知道去哪里找，而不强迫它读取当下无关的内容。"
    - "经常复查 AGENTS.md 中的每条指令是否仍然需要。反例：「每次编辑前阅读 architecture.md、database.md 和 deployment.md」，对修一个错别字来说过度。正例：按需使用，服务边界看 architecture.md，改 schema 看 database.md，准备部署时看 deployment.md。"
    - "以前的模型需要鼓励才会运行测试、检查工作，GPT-6 Astra 会自己做，同样的指令可能导致不必要的测试。它很周全，但对任务该做到哪一步可能更犹豫，可以在 AGENTS.md 中为已知安全的流程授权，例如说明本地测试使用一次性测试数据、没有生产访问权限，可以运行测试、修复由请求改动引起的失败并重跑受影响的测试，不必每步都请求批准。"
    - "重新审视决策边界的措辞：过去为防止模型越界而加入的强硬「先询问」措辞，Astra 可能过于认真对待，在你其实愿意让它继续的地方停下来。"
    - "明确完成标准：Astra 可能在完成第一版实现后就回来请你审查，而工作还没做完。如果任务包括让实现跑起来、检查结果、修复失败，就把这些写进请求；「第一版实现后停下来审查」的要求会让模型更早停下。"
  scope: "面向使用 Codex 和 GPT-6 Astra 的开发者，讨论 Skills、AGENTS.md、决策边界和持续执行。作者最后建议：新模型是清理这些积累指令的好机会，不必手动逐条检查，可以让 GPT-6 Astra 按文章讨论的内容做一次审查。"
takeaways_en:
  problem: "Coding agents are improving rapidly, and best practices shift just as fast. As models get stronger, much of the hand-holding and scaffolding once needed becomes unnecessary. Developers using agents like Codex over the past year have accumulated large sets of instructions across Skills, AGENTS.md, and task prompts to steer models toward good results. Every new model release is worth revisiting those assumptions—especially GPT-6 Astra."
  viewpoints:
    - "Many teams bundle numerous Skills into a repo by default, loading each Skill's name and description into model context so the model knows when to invoke it. When descriptions are verbose and there are too many Skills, Codex truncates descriptions to fit context, leaving the model with less signal per Skill and making selection harder."
    - "Worse, descriptions can contradict one another or over-emphasize when a Skill applies, causing the model to load instructions that do not help the current task."
    - "Progressive disclosure is a key hallmark of a useful Skill: reading a Skill consumes context, pushes the session closer to compaction, and can introduce guidance irrelevant to the current task."
    - "Many Skills are written as exhaustive itineraries or step-by-step recipes. Because models are much better at handling nuance and ambiguity, overly prescriptive instructions that once helped can now hurt results."
    - "Skills checked into a repository also guide other contributors' agents, which may run different models—guidance that helps Sol or Luna may over-constrain GPT-6 Astra."
  solutions:
    - "Keep Skill descriptions as short as possible while clearly stating when to use them. Bad example for a migration Skill: \"Use when working with databases, queries, models, or persistence,\" which triggers on any database work. Good example: \"Use when creating or modifying migrations, or reviewing a migration rollout plan.\" OpenAI has updated $skill-creator guidance to mitigate these failure modes."
    - "For Skills spanning multiple workflows, make the root document a minimal router pointing to supporting docs and scripts—giving the model enough direction to find what it needs without forcing it to read irrelevant material."
    - "Regularly audit whether every instruction in AGENTS.md is still needed. Bad example: \"Read architecture.md, database.md, and deployment.md before every edit,\" which is overkill for fixing a typo. Good example: point conditionally—architecture.md for service boundaries, database.md for schema changes, deployment.md when preparing a deploy."
    - "Older models needed encouragement to run tests and check their work, whereas GPT-6 Astra does this on its own so the same prompts can trigger unnecessary test runs. Because it is thorough yet can hesitate over how far to take a task, explicitly authorize known-safe workflows in AGENTS.md—e.g., noting that local tests use disposable test data with no production access, and authorizing running tests, fixing failures caused by requested changes, and re-running affected tests without asking for approval at every step."
    - "Revisit how decision boundaries are worded: strict \"ask first\" phrasing added to keep earlier models from overstepping may be taken too literally by Astra, causing it to stop where you would rather it keep going."
    - "Define clear completion criteria: Astra may return for review after a first-pass implementation even though work remains. If the task includes running the implementation, checking results, and fixing failures, state that explicitly in the request—asking it to \"stop for review after the first implementation\" will make it halt earlier."
  scope: "Written for developers using Codex and GPT-6 Astra, covering Skills, AGENTS.md, decision boundaries, and sustained execution. The author closes with a practical tip: a new model release is a good chance to prune accumulated instructions, and instead of auditing line by line manually, you can ask GPT-6 Astra to review them against the guidance in this post."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Rethinking skills and prompts for GPT-6 Astra](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra)（Eric Provencher，OpenAI Developers，2026-09-11）。

> [en] Structured reading notes organized by the original sections; all rights belong to the original author. Read the full post: [Rethinking skills and prompts for GPT-6 Astra](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) (Eric Provencher, OpenAI Developers, 2026-09-11).

## 开头

> [en] Introduction

- 模型更强后，过去需要的大量引导不再必要。
- 一年下来积累的指令分布在 Skills、AGENTS.md 和任务提示词中，都在影响模型如何完成工作。
- 每次模型发布都值得重新审视这些假设，GPT-6 Astra 尤其如此。

> [en]
> - As models grow stronger, much of the heavy hand-holding previously required is no longer necessary.
> - A year's worth of accumulated instructions spread across Skills, `AGENTS.md`, and task prompts all shape how the model does its work.
> - Every model release is a good moment to revisit those assumptions—especially GPT-6 Astra.

## 更好的 Skills

> [en] Better Skills

- Skill 本质上是存成 Markdown 文件的提示词，也可以打包资源和脚本，最适合针对特定工作流或特定应用的指引。
- 描述过长、Skill 过多时，Codex 会缩短描述，模型更难选对。
- 描述互相矛盾或过度强调使用时机，会让模型加载无助于任务的指令。
- $skill-creator 的指引已更新。
- 描述要短，并说清适用时机。数据库迁移 Skill 的反例和正例对比。
- 渐进式披露：多工作流 Skill 的根文档应是最小路由器，指向辅助文档和脚本。
- 避免写成详尽菜谱；考虑仓库 Skill 会被使用不同模型的其他贡献者的 Agent 读取。

> [en]
> - A Skill is essentially a prompt stored in a Markdown file that can also bundle resources and scripts, best suited for workflow-specific or app-specific guidance.
> - When descriptions are too long and there are too many Skills, Codex truncates them, making it harder for the model to pick the right one.
> - Contradictory descriptions or over-eager triggering language cause the model to load instructions that do not help with the task.
> - `$skill-creator` guidance has been updated accordingly.
> - Keep descriptions concise and explicit about when to apply—illustrated by good vs. bad examples for a database migration Skill.
> - Progressive disclosure: for multi-workflow Skills, keep the root doc as a minimal router pointing to supporting docs and scripts.
> - Avoid exhaustive step-by-step recipes, and remember that repo Skills are read by other contributors' agents running different models.

## 保持 AGENTS.md 更新

> [en] Keeping AGENTS.md up to date

- AGENTS.md 在模型处理仓库时始终生效，应经常检查每条指令是否仍然需要。
- 每次编辑前要求读一堆文档或完整仓库地图，对小修小补来说过度；Astra 能自己判断需要读什么。
- 按任务需要指向文档，并保持文档更新。
- 以前鼓励运行测试的指令，现在可能导致不必要的测试。
- Astra 对推进任务可能偏谨慎，可以为安全的流程明确授权。

> [en]
> - `AGENTS.md` is always active when the model works in a repository, so regularly audit whether every instruction is still needed.
> - Requiring the model to read a stack of docs or a full repo map before every edit is overkill for small fixes; Astra can decide what it needs to read on its own.
> - Point to docs conditionally based on the task, and keep those docs up to date.
> - Legacy prompts that nudge the model to run tests can now cause unnecessary test runs.
> - Because Astra can be cautious about pushing ahead, explicitly authorize safe workflows.

## 决策边界

> [en] Decision boundaries

- 注意边界的描述方式。过去为防止其他模型未经许可擅自行动而加入的强硬措辞，可能让 Astra 在本可继续的地方停下。
- Astra 的判断力更好，不会在不确定安全时执行任务，措辞应据此调整。

> [en]
> - Pay attention to how boundaries are phrased: strict language added to keep earlier models from acting without permission may cause Astra to stop where it could safely proceed.
> - Astra has stronger judgment and will not act when unsure whether it is safe, so wording should be adjusted accordingly.

## 持续执行

> [en] Sustained execution

- 习惯了 GPT-5.6 Sol 长时间持续执行的人，可能觉得 Astra 在何时停下上更犹豫，完成第一版实现后就回来请人审查。
- 开始前定义完成标准；把运行实现、检查结果、修复失败写进请求。
- 要求第一版后停下审查，会让模型更早停止，应确认这是否真的是你需要做的决定。
- 希望它在第一轮之后继续探索时，说明要探索什么、在哪里停止。

> [en]
> - Developers used to GPT-5.6 Sol's long autonomous runs may find Astra more hesitant about when to stop, returning for human review right after a first-pass implementation.
> - Define completion criteria upfront; explicitly include running the implementation, checking results, and fixing failures in the prompt.
> - Asking it to stop for review after the first pass will make it halt earlier—make sure that is truly a decision you need to make.
> - When you want it to keep exploring past the first round, specify what to explore and where to stop.

## 结尾

> [en] Closing

- 新模型是清理指令的好机会，可以让 GPT-6 Astra 按文章内容做审查。

> [en]
> - A new model release is a great opportunity to clean up instructions—and you can ask GPT-6 Astra to audit them using this post's guidance.
