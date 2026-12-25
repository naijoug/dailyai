---
title: "Long-horizon agents and durable execution"
title_tr: "长周期 Agent 与持久化执行"
author: "Kiran Prakash (martinfowler.com)"
source_url: "https://martinfowler.com/articles/durable-execution-agents.html"
published: "2026-11-10"
lang: "en"
tags: ["AI Engineering", "Agents"]
mode: "summary"
takeaways:
  problem: "企业里的长周期 Agent（例如自动补货）一次任务可能持续数天或数周，大部分时间在等待人的审批、供应商回复和货物到达，期间进程可能崩溃、情况可能变化。普通的 Agent 循环无法在故障后可靠地从中断处继续。"
  viewpoints:
    - "大多数 Agent 都围绕同一个循环构建：目标、工具、状态，以及每轮选择下一步工具的模型；循环外的代码常被称为 harness。"
    - "持久化执行是一种编程模型：运行时记录每个与外部世界交互的步骤的结果，故障后程序重新运行，已完成的步骤被跳过，状态从记录中重建。"
    - "这个定义建立在三个概念上：步骤（step）、日志（log）和重放（replay），分别对应分布式系统中的既有模式。"
    - "这类 Agent 本质上是分布式系统，要面对分布式系统的许多同类问题，以及由不确定性带来的新问题；领域专业知识和软件架构比以往更重要。"
  solutions:
    - "把所有与外部世界的交互（LLM 调用、ERP 调用、给供应商的消息）都放进步骤，步骤之间的代码只读写本地状态。"
    - "运行时在进入下一步之前，把步骤的输入和输出写入持久日志（借鉴预写日志）；崩溃后从头重放，已有记录的步骤直接返回日志中的结果。"
    - "用 Temporal 实现时，整个 Agent 循环作为 workflow（@workflow.run），模型和工具调用作为 activity（workflow.execute_activity），等待用 workflow.wait_condition。"
    - "等待期间不占用进程和内存：等待的计时器和结束等待的消息都会被记录，因此等待和步骤一样能在崩溃后存活。"
  scope: "示例是 Stock Replenisher 补货 Agent，作者在 Temporal 和 Cloudflare Workflows 上各实现了一版，文章代码来自 Temporal 版本。作者强调，实践中大量工作花在梳理常常互相矛盾、并非为 Agent 访问设计的记录系统上，需要集成模式和数据产品思维。"
takeaways_en:
  problem: "Long-horizon enterprise agents (such as automated stock replenishment) run tasks that can span days or weeks, spending most of their time waiting for human approvals, supplier replies, and deliveries—during which processes may crash and conditions may change. Ordinary agent loops cannot reliably resume from where they left off after a failure."
  viewpoints:
    - "Most agents are built around the same core loop: a goal, tools, state, and a model choosing the next tool each turn; the surrounding code is often called the harness."
    - "Durable execution is a programming model in which the runtime records the outcome of every step that interacts with the outside world; after a crash, the program re-runs, completed steps are skipped, and state is reconstructed from the log."
    - "This definition rests on three concepts—step, log, and replay—each mapping to established patterns in distributed systems."
    - "Such agents are fundamentally distributed systems facing many of the same distributed-systems challenges plus new ones introduced by non-determinism; domain expertise and software architecture matter more than ever."
  solutions:
    - "Place every interaction with the outside world (LLM calls, ERP calls, messages to suppliers) inside a step, while code between steps only reads and writes local state."
    - "Before advancing, the runtime persists each step's inputs and outputs to a durable log (inspired by write-ahead logs); after a crash, execution replays from the start and already-recorded steps return their logged results directly."
    - "When implemented with Temporal, the entire agent loop is a workflow (@workflow.run), model and tool calls are activities (workflow.execute_activity), and waiting uses workflow.wait_condition."
    - "Waiting consumes neither processes nor memory: both wait timers and incoming messages that end a wait are logged, so waits survive crashes just like steps."
  scope: "The running example is the Stock Replenisher agent, implemented by the author on both Temporal and Cloudflare Workflows, with article code taken from the Temporal version. The author emphasizes that much practical effort goes into wrangling often-contradictory systems of record never designed for agent access, requiring integration patterns and data-product thinking."
---
本文为细读要点，按原文主要小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Long-horizon agents and durable execution](https://martinfowler.com/articles/durable-execution-agents.html)（Kiran Prakash，martinfowler.com，2026-11-10）。

> [en] These are detailed reading notes organized in Chinese following the main section order of the original article; all rights remain with the original author. For the full text, please read the original: [Long-horizon agents and durable execution](https://martinfowler.com/articles/durable-execution-agents.html) (Kiran Prakash, martinfowler.com, 2026-11-10).

## Work that takes weeks（持续数周的工作）

> [en] Work that takes weeks

- 运行示例 Stock Replenisher 是一个为制造商维护零件库存的补货 Agent。零件低于安全库存时，它获取报价、选择供应商、请采购经理批准价格、下单，并跟进直到货物到达。
- 整个过程可能持续数天或数周，大部分时间在等待；期间供应商可能在下单后涨价、提出问题或完全不回复。
- Agent 循环的四个部分：目标、工具、状态和模型。每一轮模型选择工具，外围代码运行工具并用结果更新状态，这部分代码常被称为 harness。
- 两类模型：分类模型（文中为 TypeSafe 的 Jev）更快、更便宜，适合选择下一步工具；生成模型（文中为 Claude）负责阅读供应商邮件和起草回复。

> [en]
> - The running example, Stock Replenisher, is a replenishment agent maintaining parts inventory for a manufacturer. When a part drops below safety stock, it requests quotes, selects a supplier, asks a purchasing manager to approve the price, places the order, and follows up until delivery.
> - The whole process can span days or weeks, spent mostly waiting; along the way, suppliers may raise prices after an order, ask questions, or never reply.
> - Four parts of the agent loop: goal, tools, state, and model. Each turn the model picks a tool, and surrounding code—commonly called the harness—runs the tool and updates state with the result.
> - Two classes of models: a classification model (TypeSafe's Jev in the article) is faster and cheaper for selecting the next tool, while a generative model (Claude) reads supplier emails and drafts replies.

## Durable execution（持久化执行）

> [en] Durable execution

- Temporal、Restate、Inngest、DBOS 和 Cloudflare Workflows 都实现了持久化执行。作者用其中两个构建了 Stock Replenisher。
- 步骤：代表程序与外部世界交互的调用，包括 LLM 调用、ERP 调用、给供应商发消息。示例中 decider.decide 和每个工具的 execute 是步骤，allowed 和 apply 不是。

> [en]
> - Temporal, Restate, Inngest, DBOS, and Cloudflare Workflows all implement durable execution. The author built Stock Replenisher on two of them.
> - Steps: calls representing interaction with the outside world, including LLM calls, ERP calls, and messages sent to suppliers. In the example, decider.decide and each tool's execute are steps, whereas allowed and apply are not.

### Prior Art: Write-Ahead Log（前身：预写日志）

> [en] Prior Art: Write-Ahead Log

- 数据库在应用变更前先把变更写入日志，崩溃后通过读日志恢复。持久化执行对程序的步骤做同样的事。
- 崩溃后程序从头重放：已记录输出的步骤直接从日志返回结果，步骤之间的代码重新运行以重建状态，第一个没有记录的步骤才会真正执行。

> [en]
> - Databases write changes to a log before applying them and recover from crashes by reading the log. Durable execution does the same for a program's steps.
> - After a crash, the program replays from the beginning: steps with logged outputs return those results directly from the log, code between steps re-runs to rebuild state, and only the first unlogged step actually executes.

### Making the loop durable（让循环持久化）

> [en] Making the loop durable

- 在 Temporal 中，整个循环的 run 方法用 @workflow.run 标注，成为一个 workflow；故障后 Temporal 重新运行它，并从日志重建状态。
- 每个与外部交互的步骤通过 workflow.execute_activity 执行，Temporal 以 activity_id 为名记录输入和输出。循环中有两类 activity：模型选择下一个工具，以及工具本身。
- workflow.wait_condition 会挂起 workflow，直到条件成立（例如收件箱里出现消息）或超时。等待也会被记录，所以等待期间进程不必一直运行。
- 重放重建状态的方式类似事件溯源：保存导致状态变化的事件，按顺序应用即可重建。
- 示例记录了一次补货：Agent 获取报价、起草采购订单、请求经理批准；等待期间进程崩溃并停了一天。恢复后，崩溃前的步骤都没有重新执行，没有重新询价、没有重复下单、没有再次请求经理；批准到达后 Agent 下了单。

> [en]
> - In Temporal, the loop's run method is decorated with @workflow.run to become a workflow; after a failure, Temporal re-runs it and rebuilds state from the log.
> - Each externally interacting step runs via workflow.execute_activity, with Temporal recording inputs and outputs keyed by activity_id. The loop has two kinds of activities: the model selecting the next tool, and the tools themselves.
> - workflow.wait_condition suspends the workflow until a condition holds (such as an incoming inbox message) or a timeout elapses. Waits are also logged, so no process needs to stay running while waiting.
> - Rebuilding state via replay resembles event sourcing: persist the events that drive state changes and reapply them in order to reconstruct state.
> - The example traces a replenishment run: the agent fetched quotes, drafted a purchase order, and requested manager approval; while waiting, the process crashed and stayed down for a day. Upon recovery, no pre-crash steps re-ran—no duplicate quotes, orders, or approval requests—and once approval arrived, the agent placed the order.

### Waiting for people and systems（等待人和系统）

> [en] Waiting for people and systems

- 在实体-workflow 模式下，每个 SKU 有自己的 workflow，并在该 SKU 仍有库存期间一直存在。拥有数千种零件的制造商会有数千个 Agent，其中绝大多数在任何时刻都处于空闲或等待。如果等待占用进程或内存，成本会随 SKU 数量和等待时长增长，而不是随实际完成的工作增长。
- 这种等待类似 Erlang 的 receive ... after Timeout，区别在于 Erlang 的邮箱和等待不是持久的。
- 唤醒也有成本：重建 workflow 需要重放日志，成本随日志长度增长。作者测量到，唤醒一个 workflow 不到三秒，CPU 消耗为几十毫秒；仍在内存中的 workflow 唤醒只需毫秒级。

> [en]
> - Under the entity-workflow pattern, each SKU has its own workflow that lives as long as the SKU remains stocked. A manufacturer with thousands of parts will have thousands of agents, almost all idle or waiting at any given moment. If waiting consumed processes or memory, costs would scale with SKU count and wait time rather than actual work performed.
> - This waiting resembles Erlang's receive ... after Timeout, except Erlang's mailbox and waits are not durable.
> - Waking up still has a cost: reconstructing a workflow requires replaying its log, scaling with log length. The author measured cold wakeups under three seconds with tens of milliseconds of CPU, while workflows still resident in memory wake in milliseconds.

## Conclusion（结论）

> [en] Conclusion

- 在企业中构建有用的长周期 Agent 涉及艰难取舍，例如 Agent 决定取消已确认订单时，应优先考虑成本还是供应商关系，这需要领域专业知识和判断。
- 实践中大部分精力花在梳理记录系统上，例如不允许 Agent 写入的 ERP。作者认为，只要企业依赖多样的软件运转，这些集成约束就会长期存在，需要用架构思维和集成模式来应对。
- Agent 的决策质量取决于给它的上下文。把关键领域信息表示为可发现、可安全访问的数据产品，有助于 Agent 承担更有野心的任务，这需要面向人和 Agent 的自动化治理与成熟的数据管理。

> [en]
> - Building useful long-horizon enterprise agents involves hard trade-offs—such as prioritizing cost versus supplier relationships when canceling a confirmed order—that demand domain expertise and judgment.
> - In practice, most effort goes into wrangling systems of record, such as ERPs that disallow agent writes. As long as enterprises run on diverse software, these integration constraints will persist and require architectural thinking and integration patterns.
> - An agent's decision quality depends on the context it receives. Exposing key domain information as discoverable, safely accessible data products enables agents to tackle more ambitious work, backed by automated governance and mature data management for humans and agents alike.
