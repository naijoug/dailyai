---
title: "sqlite-utils 4.0rc2, mostly written by Claude Fable (for about $149.25)"
title_tr: "sqlite-utils 4.0rc2：大部分由 Claude Fable 写成（约 149.25 美元）"
author: "Simon Willison"
source_url: "https://simonwillison.net/2026/Jul/5/sqlite-utils-fable/"
published: "2026-07-05"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools", "Open Source"]
mode: "summary"
takeaways:
  problem: "sqlite-utils 4.0 是不兼容的大版本，Simon Willison 希望稳定版足够可靠，不想把本可以提前发现的破坏性变更留到以后。他让 Claude Fable 在发布稳定版前做一次最终审查，结果发现了自己尚未遇到的严重问题。"
  viewpoints:
    - "发布前让编码 Agent 做一次专门的最终审查，能找出维护者自己没遇到的发布阻塞问题。"
    - "编码 Agent 处理较难的任务时，常常要连续工作 10 到 15 分钟，反而给了人同时做别的事的空间。"
    - "先审阅文档改动，是建立对变更初步理解的好办法。"
    - "让一个模型审查另一个模型的工作确实有效，作者已经习惯让 Anthropic 最好的模型审查 OpenAI 的工作，反之亦然。"
  solutions:
    - "用 Claude Code for web 在手机上发起审查，初始报告列出 5 个被归类为发布阻塞的问题，最严重的是 delete_where() 从不提交并污染连接，导致后续写入在关闭时丢失。"
    - "经过 37 次提示、34 个提交、30 个文件中 +1,321 / -190 行改动，逐条处理反馈，并顺带做了若干设计改进；最重要的改动围绕事务处理，新 RC 补充了新事务模型的完整文档。"
    - "审阅文档时发现对 Python 3.12+ autocommit 连接的说明，进一步确认这会导致几乎整个测试套件失败，于是和模型一起确保这种差异不会破坏库的行为。"
    - "最后用 Codex Desktop 和 GPT-5.5 xhigh 做交叉审查，发现两个值得调查的问题：db.query() 在拒绝非查询语句前已经提交了写入；INSERT ... RETURNING 只有在生成器被完全消费后才提交。作者把结果贴给新的 Fable 会话复现确认并修复。"
  scope: "一篇个人开源库发布过程的实战记录。费用是作者按未补贴价格估算的。"
takeaways_en:
  problem: "sqlite-utils 4.0 is a breaking major release, and Simon Willison wanted the stable release to be solid enough that avoidable breaking changes wouldn't have to be deferred later. He asked Claude Fable to run a final pre-release review, which uncovered serious bugs he had not yet encountered himself."
  viewpoints:
    - "Having a coding agent perform a dedicated final review before shipping can surface release-blocking bugs the maintainer never hit."
    - "On harder tasks, coding agents often work continuously for 10 to 15 minutes, which actually creates room for humans to multitask."
    - "Reviewing documentation changes first is an effective way to build an initial mental model of a large diff."
    - "Having one model review another model's work genuinely pays off—the author now routinely has Anthropic's top model review OpenAI's work and vice versa."
  solutions:
    - "Kicked off the review from his phone via Claude Code for web; the initial report flagged 5 issues classified as release blockers, most critically that delete_where() never committed and dirtied the connection so subsequent writes vanished on close."
    - "Worked through the feedback item by item over 37 prompts, 34 commits, and +1,321 / -190 lines across 30 files, making several design improvements along the way—most importantly around transaction handling, with full documentation for the new transaction model in the new RC."
    - "While reviewing the docs, spotted a note about Python 3.12+ autocommit connections and confirmed it broke nearly the entire test suite, then worked with the model to ensure the difference would not break library behavior."
    - "Ran a cross-review using Codex Desktop and GPT-5.5 xhigh, uncovering two issues worth investigating: db.query() committed writes before rejecting non-query statements, and INSERT ... RETURNING only committed after its generator was fully consumed. Pasted the findings into a fresh Fable session to reproduce, confirm, and fix."
  scope: "A field report from shipping a personal open-source library release. Cost is the author's estimate at unsubsidized API rates."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[sqlite-utils 4.0rc2, mostly written by Claude Fable (for about $149.25)](https://simonwillison.net/2026/Jul/5/sqlite-utils-fable/)（Simon Willison，2026-07-05）。

> [en] Structured reading notes organized by the original sections; all rights belong to the original author. Read the full post: [sqlite-utils 4.0rc2, mostly written by Claude Fable (for about $149.25)](https://simonwillison.net/2026/Jul/5/sqlite-utils-fable/) (Simon Willison, 2026-07-05).

## 发布前的最终审查

> [en] Final pre-release review

- 作者此前写过 sqlite-utils 4.0rc1。由于 Claude Fable 在 Max 订阅中只剩几天可用，他想看看它能否帮助自己得到一个真正放心的 4.0 稳定版；他尽量遵守 SemVer，希望不兼容的大版本越少越好。
- 他在手机上用 Claude Code for web 发出提示：「Final review before shipping a stable 4.0 release - very important to spot any last minute things that would be a breaking change if we fix them later」（引文）。
- 初始报告列出 5 个被 Fable 归类为发布阻塞的问题。最严重的是 delete_where() 通过裸的 execute() 执行 DELETE，没有 atomic() 包装，连接停留在事务中，之后的 atomic() 走 savepoint 分支也不再提交。作者给出的复现：删除、随后插入的一行和新建的表，在重新打开数据库后全部消失。
- 作者称这是很严重的 bug，庆幸没有发布；不过即使发布了，这也是可以在 4.0.1 修复的 bug，而不是必须升到 5.0 的设计缺陷。

> [en]
> - The author had previously shipped `sqlite-utils` 4.0rc1. With only a few days of Claude Fable access left on his Max plan, he wanted to see if it could help produce a rock-solid 4.0 stable release, following SemVer closely to minimize breaking major versions.
> - From his phone via Claude Code for web, he prompted: "Final review before shipping a stable 4.0 release - very important to spot any last minute things that would be a breaking change if we fix them later" (quote).
> - The initial report listed 5 issues Fable classified as release blockers. The most severe: `delete_where()` ran a raw `execute()` for `DELETE` without an `atomic()` wrapper, leaving the connection stuck in an open transaction so subsequent `atomic()` calls took the savepoint branch and never committed. In his repro, the deletion, a later inserted row, and a newly created table all vanished upon reopening the database.
> - He called it a serious bug he was relieved not to ship—though even if released, it would have been fixable in 4.0.1 rather than requiring a 5.0 breaking change.

## 逐条处理反馈

> [en] Working through the feedback item by item

- 经过 37 次提示、34 个提交、30 个文件中 +1,321 / -190 行改动，反馈被逐条处理，过程中还做了若干设计改进。
- 作者观察到，较难的任务反而更有机会同时做别的事，因为 Agent 有时要连续工作 10 到 15 分钟。他去看了 Half Moon Bay 的独立日游行，偶尔用手机查看进展并给 Fable 下一步提示。
- 最终审查改在笔记本上进行，通过 GitHub 的 PR 界面完成。

> [en]
> - Over 37 prompts, 34 commits, and +1,321 / -190 lines across 30 files, each finding was resolved along with several design improvements.
> - He observed that harder tasks actually make multitasking easier because the agent often runs continuously for 10 to 15 minutes—he watched the Half Moon Bay Fourth of July parade, occasionally checking in from his phone to nudge Fable forward.
> - Final review moved to his laptop via the GitHub PR interface.

## 事务模型与文档审查

> [en] Transaction model and documentation review

- 最重要的改动围绕事务处理，这是前一个 RC 的标志性新特性。新 RC 加入了新事务模型的完整文档：所有写数据库的方法都在自己的事务中运行，并在返回前提交；用 db.execute() 执行的写 SQL 也一样。
- 只有两种情况需要考虑事务：要把多个写操作组成一组，用 db.atomic()；或者自己用 db.begin() 管理事务，此时库不会提交用户开启的事务。
- 作者说，先审阅文档改动是建立对变更初步理解的好办法。审阅时他注意到文档提到不支持 Python 3.12+ 的 autocommit 连接，结果这意味着几乎整个测试套件都会失败，于是和模型一起确保这种差异不会破坏库的行为。

> [en]
> - The most significant changes centered on transaction handling, the headline feature of the prior RC. The new RC added complete docs for the new transaction model: every method that writes to the database runs in its own transaction and commits before returning, including write SQL executed via `db.execute()`.
> - Users only need to think about transactions in two cases: grouping multiple writes with `db.atomic()`, or managing transactions manually with `db.begin()`, in which case the library never commits a user-opened transaction.
> - He notes that reviewing doc changes first is a great way to build an initial grasp of a diff. Doing so caught a note claiming Python 3.12+ autocommit connections were unsupported—which turned out to break nearly the entire test suite—prompting him and the model to ensure the library handles that difference cleanly.

## And a final review by GPT-5.5（GPT-5.5 的最终审查）

> [en] And a final review by GPT-5.5

- 作者以前觉得让一个模型审查另一个模型的工作有点荒谬，但发现它确实有效，现在习惯让两家最好的模型互相审查。
- 他给 Codex Desktop 和 GPT-5.5 xhigh 的提示只是：「Review changes since the last RC. Also confirm that the changelog is up-to-date.」（引文）
- 审查发现两个问题：db.query() 先调用 execute() 自动提交写入，之后才检查并拒绝非查询语句，所以 db.query("update ...") 抛出 ValueError 时更新已经提交；INSERT ... RETURNING 的提交放在返回生成器的末尾，不迭代或只用 next() 时事务保持打开，写入可能在关闭时回滚，与文档承诺不符。
- 作者把结果贴进新的 Fable 会话，模型做实验确认了两个问题并修复。作者也提到，审查这些代码帮助他更好地理解了 SQLite 事务语义的边界情况。

> [en]
> - The author used to think having one model review another's work sounded absurd, but found it genuinely works and now regularly cross-reviews between Anthropic's and OpenAI's top models.
> - His prompt to Codex Desktop with GPT-5.5 xhigh was simply: "Review changes since the last RC. Also confirm that the changelog is up-to-date." (quote).
> - The review surfaced two bugs: `db.query()` called `execute()` (auto-committing writes) before rejecting non-query statements, so `db.query("update ...")` raised `ValueError` after the update had already committed; and `INSERT ... RETURNING` placed its commit at the end of the returned generator, leaving the transaction open and risking rollback on close if callers didn't iterate or only called `next()`, contradicting the docs.
> - Pasting the findings into a new Fable session led the model to confirm both bugs experimentally and fix them. He adds that reviewing these diffs deepened his own understanding of SQLite's transaction edge cases.

## For an estimated (unsubsidized) cost of $149.25（费用估算）

> [en] For an estimated (unsubsidized) cost of $149.25

- 原文最后估算这次工作按未补贴价格计算的成本约为 149.25 美元。

> [en]
> - The post concludes by estimating the total cost of this effort at roughly $149.25 at unsubsidized pricing.
