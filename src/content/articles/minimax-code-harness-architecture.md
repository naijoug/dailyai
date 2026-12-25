---
title: "MiniMax Code 正式开源：拆解 Coding Agent 背后的 Harness 架构"
title_tr: "MiniMax Code Open-Sourced: Inside the Harness Architecture of a Coding Agent"
author: "MiniMax Code 团队"
source_url: "https://code.minimax.cn/docs/techblog/minimax-code-harness"
published: "2026-09-19"
lang: "zh"
tags: ["AI Engineering", "Agents", "Dev Tools", "Open Source"]
mode: "summary"
takeaways:
  problem: "一次用户请求会经过多次模型推理和工具执行。MiniMax Code 工程手记（一）沿着一个「修复函数边界条件、检查调用方、运行测试」的任务，拆解开源 Coding Agent 的 Harness 如何装配每轮能力、管理上下文、执行工具、提交历史，以及在多 Agent 协作中确认子任务结果。"
  viewpoints:
    - "一次 Turn 可以包含多次模型请求；Session 又可以跨越多个 Turn。本轮的可变对象随本轮创建，需要留给下一轮的信息由会话层保存。"
    - "每次请求模型前要同时满足两项约束：输入中的工具说明必须与本轮实际使用的能力匹配；整份请求必须放得进模型窗口。"
    - "工具返回了输出，只回答了部分问题；还要分别确认这个操作此刻能否执行，以及执行结果是否已经进入下一步可用的历史。"
    - "运行中的执行事件与 canonical history 要分开：前者描述正在发生的过程，后者是继续执行时使用的正式历史。"
  solutions:
    - "先固定本轮能力，再构造请求：Registry 在装配开始时同步快照扩展启用状态，中途变更等下次装配才生效；插件能力按版本租用，模型读过某一版工具说明后，插件更新不会把本轮能力悄悄换成另一版。"
    - "上下文预算：本地估算连同 system prompt 和工具定义计算 token 与序列化字节数，按窗口 C、输出上限 O、预留量 R、安全余量 S 计算输入上限 L 和更早的自动压缩阈值 T。示例中窗口 131,072、输出上限 16,384 时，L = 112,640，T = 98,304。"
    - "压缩分两级：ToolResultArchiver 先把较大的旧工具输出换成归档凭据，原文保留在本地；不够时再走 LLM checkpoint，并校验、重新测量。最终仍超限则返回失败。生成 checkpoint 的请求本身过长时，按工具交互闭包缩减历史。"
    - "usage anchor 辅助判断何时压缩，绑定会话、provider、模型、prompt/工具指纹等；换模型、改工具或替换历史后要重新校验。压缩前后候选仍用 fresh estimate 分别测量。"
    - "工具开始前重新检查执行资格：检查重复 tool-call ID，解析委派调用的实际目标，权限通过后再确认匹配的活动 Turn 仍在 running，避免旧轮次的回调接管新一轮。"
    - "工具返回后按固定顺序提交正式历史：捕获语义快照、持久化并回读、校验并取得 revision、等待必需的投影、返回确认。重试以 sessionId + operationId 加语义指纹识别，但 replay registry 在进程内，不提供跨进程的 exactly-once 保证；远端副作用仍需目标服务的幂等键或补偿。"
    - "多 Agent：后台任务记录独立 task ID、父任务、状态和输出引用。子任务结果的「已消费」确认推迟到主任务这一轮 completed 并完成终态提交之后，避免主任务读完结果后失败、下次继续时失去提醒。重启后找不到有效执行者的任务结算为 lost。"
  scope: "面向想理解 Coding Agent Harness 内部取舍的开发者。文中默认值和组件名来自 MiniMax Code 当前实现。"
takeaways_en:
  problem: "A single user request passes through multiple rounds of model inference and tool execution. MiniMax Code Engineering Notes (Part 1) traces a task—\"fix a function's edge case, inspect callers, and run tests\"—to unpack how the open-source coding agent's harness assembles per-turn capabilities, manages context, executes tools, commits history, and confirms sub-task results in multi-agent workflows."
  viewpoints:
    - "A single Turn can span multiple model requests, while a Session spans multiple Turns. Mutable objects for the current turn are instantiated per turn; state that must survive to the next turn is stored at the session layer."
    - "Every model request must satisfy two constraints simultaneously: the tool specifications in the prompt must match the exact capabilities active for that turn, and the entire request must fit inside the model's context window."
    - "A tool returning output only answers part of the question; the harness must separately verify whether the action is still eligible to execute right now and whether its result has been durably committed into history for the next step."
    - "In-flight execution events and canonical history must be kept separate: the former describes work in progress, while the latter is the authoritative record used to continue execution."
  solutions:
    - "Pin per-turn capabilities before building requests: the Registry synchronously snapshots extension enablement at the start of assembly so mid-turn changes wait for the next assembly; plugin capabilities are leased by version so a plugin update never silently swaps out a tool version the model already read."
    - "Context budgeting: a local measurer estimates tokens and UTF-8 serialized bytes including the system prompt and tool schemas, computing the input limit L and earlier auto-compaction threshold T from window C, max output O, reserve R, and safety margin S (e.g., for C = 131,072 and O = 16,384, L = 112,640 and T = 98,304)."
    - "Two-stage compaction: ToolResultArchiver first replaces large older tool outputs with archive handles while keeping raw payloads on disk; when insufficient, an LLM checkpoint runs, validates, and re-measures—failing if still over budget. If the checkpoint request itself is too large, history is pruned along tool-call/result closures."
    - "A usage anchor helps decide when to compact, bound to session, provider, model, and prompt/tool fingerprints and re-validated after model, tool, or history changes; pre- and post-compaction candidates are still measured with fresh local estimates."
    - "Re-verify execution eligibility right before running a tool: reject duplicate tool-call IDs, resolve delegated calls to their real target, and after permissions pass confirm the matching active Turn is still running so stale callbacks cannot hijack a newer turn."
    - "Commit tool results to canonical history in a fixed sequence: capture a semantic snapshot, persist and read back, verify and obtain a revision, await required projections, and acknowledge. Retries deduplicate by sessionId + operationId plus semantic fingerprint, though the in-process replay registry offers no cross-process exactly-once guarantee; remote side effects still require idempotency keys or compensation."
    - "Multi-agent coordination: background tasks track independent task IDs, parent tasks, states, and output references. Marking a sub-task result as \"consumed\" is deferred until the parent turn completes and commits its terminal state, avoiding lost reminders if the parent fails after reading; tasks lacking a live executor after restart settle as lost."
  scope: "For developers who want to understand the internal engineering trade-offs of a coding agent harness. Defaults and component names reflect MiniMax Code's current implementation."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[MiniMax Code 正式开源：拆解 Coding Agent 背后的 Harness 架构](https://code.minimax.cn/docs/techblog/minimax-code-harness)（MiniMax Code 团队，2026-09-19，日期取自 MiniMax Code 研究列表页）。

> [en] Reading notes organized in the original section order. All rights belong to the original author. Read the full article: [MiniMax Code Open-Sourced: Inside the Harness Architecture of a Coding Agent](https://code.minimax.cn/docs/techblog/minimax-code-harness) (MiniMax Code Team, 2026-09-19, date from the MiniMax Code research listing page).

## 1. 一个任务进入 MiniMax Code 后，发生了什么

> [en] 1. What Happens When a Task Enters MiniMax Code

- 以「修复某个函数的边界条件，检查相关调用方，再运行测试」为例：一次用户请求会经过多次模型推理和工具执行。
- 三个入口（交互式 mcode、脚本用的 mcode exec、兼容客户端用的 mcode acp）都经由 CliService 和 local applications 使用同一套进程内 runtime。
- Session 保存跨轮次的工作状态，包括对话历史、会话配置和任务关系；runtime 接纳本次执行，创建有独立身份、取消信号和最终状态的 Turn。
- 循环中 runtime 准备模型请求；模型提出工具调用后，runtime 检查并执行，把结果提交到历史，供后续请求使用。
- 一次 Turn 可以包含多次模型请求，Session 可以跨越多个 Turn。PiTurnRunner 可以复用，但每次 runTurn() 都新建 Agent、事件桥、事件队列和历史游标。

> [en]
> - Taking "fix a function's edge case, check callers, and run tests" as an example: a single user request goes through multiple rounds of model inference and tool execution.
> - All three entry points (interactive mcode, scriptable mcode exec, and client-compatible mcode acp) route through CliService and local applications into the same in-process runtime.
> - Session holds cross-turn state—conversation history, session config, and task relationships—while the runtime admits each execution by creating a Turn with its own identity, cancellation signal, and terminal status.
> - Inside the loop, the runtime prepares a model request; when the model proposes tool calls, the runtime validates and executes them, then commits results to history for subsequent requests.
> - One Turn can encompass multiple model requests, and a Session can span multiple Turns. PiTurnRunner is reusable, yet every runTurn() instantiates a fresh Agent, event bridge, event queue, and history cursor.

## 2. 每次请求模型之前，Harness 要准备什么

> [en] 2. What the Harness Prepares Before Every Model Request

### 先固定本轮能力，再构造请求

> [en] Pin Per-Turn Capabilities Before Building the Request

- 扩展 Registry 正常流转为 new → initializing → ready，初始化失败进入 failed；扩展只能在自己的初始化窗口内注册能力。
- assembleTurn() 在第一个 await 之前同步快照扩展启用状态，中途 setEnabled() 要等下次装配才生效；每轮 hooks 用本轮 ctx 创建独立闭包，防止并发装配串用上下文。
- 插件能力按版本租用：Turn capability lifecycle 为新接纳的执行取得带 revision 的能力视图，捕获视图与登记在途执行在同一个同步临界段内完成。
- 固定的是能力视图，工具访问的文件和远端服务仍会变化。

> [en]
> - The extension Registry transitions through new → initializing → ready (or failed on error), and extensions may only register capabilities during their initialization window.
> - assembleTurn() synchronously snapshots extension enablement before its first await, so mid-turn setEnabled() calls take effect only on the next assembly; per-turn hooks capture that turn's ctx in isolated closures to prevent concurrent assemblies from leaking context.
> - Plugin capabilities are leased by version: the turn capability lifecycle acquires a revisioned capability view for each admitted execution, capturing the view and registering the in-flight execution in the same synchronous critical section.
> - Only the capability view is pinned—files and remote services accessed by tools can still change underneath.

### 文件和测试输出越来越多，下一次请求还能否发出

> [en] As Files and Test Outputs Pile Up, Can the Next Request Still Go Out?

- 本地 footprint measurer 连同 system prompt、工具定义一起估算 token，并计算 UTF-8 序列化字节数；本地估算与 provider 的精确计数可能有差异。
- 预算为输出和后续执行留空间。设窗口为 C、输出上限为 O、预留量 R、安全余量 S，当前共享默认值 R = 16,384、S = 2,048。输入上限 L 和更早触发的自动压缩阈值 T 由这几个量算出；示例中 C = 131,072、O = 16,384 时，L = 112,640、T = 98,304。
- ToolResultArchiver 根据输出水位、候选大小、近期轮次保护和预期收益选择归档对象，先生成不改状态的计划再实际归档；较大的旧输出可换成归档凭据，原文保留在本地。
- 归档候选要满足 token 或字节至少一项减少，并落在输入和字节限制内。
- 归档不够时走 LLM checkpoint，校验并重新测量；仍超限则返回 POST_ADMISSION_FAILED。判断压缩是否完成，要看包含 prompt 和工具定义的下一次请求是否满足限制。
- 生成 checkpoint 的请求本身也可能太长，降级路径会处理工具输出、媒体和中间历史，缩减时保留 tool call 与 result 的对应关系。即使体积合规，压缩仍可能丢失任务信息。
- usage anchor 从符合条件的 assistant usage 建立，加上后续增量估算，与当前本地估算取较大值；它绑定多项身份信息，换模型、改工具或替换历史后要重新校验。历史锚点不能替代对当前候选的验证。

> [en]
> - A local footprint measurer estimates tokens alongside the system prompt and tool definitions while measuring UTF-8 serialized bytes, noting that local estimates may differ from a provider's exact token count.
> - Budgeting reserves headroom for output and subsequent steps: given window C, output cap O, reserve R, and safety margin S (shared defaults R = 16,384 and S = 2,048), the harness computes input limit L and an earlier auto-compaction threshold T (for C = 131,072 and O = 16,384, L = 112,640 and T = 98,304).
> - ToolResultArchiver selects archival candidates based on output watermark, payload size, recent-turn protection, and expected savings, generating a dry-run plan before replacing large older outputs with archive handles while keeping raw content locally on disk.
> - Archival candidates must reduce either tokens or bytes and land within both input and byte limits.
> - If archiving isn't enough, an LLM checkpoint runs, validates, and re-measures, returning POST_ADMISSION_FAILED if still over limit; compaction counts as complete only when the next full request—prompt and tool definitions included—fits within bounds.
> - When the checkpoint-generation request itself is too large, a fallback path trims tool outputs, media, and middle history while preserving tool-call/result pairing—though even size-compliant compaction can still drop useful task details.
> - A usage anchor is built from eligible assistant usage plus incremental estimates, taking the max against the current local estimate; bound to multiple identity fields, it re-validates on model, tool, or history changes and never replaces fresh validation of the current candidate.

## 3. 模型提出操作后，Harness 如何执行并记录结果

> [en] 3. How the Harness Executes and Records Model-Proposed Actions

### 工具开始前，重新检查执行资格

> [en] Re-Verify Execution Eligibility Before Running a Tool

- 控制链先检查本轮是否有重复的 tool-call ID；带 host tool_ref 的委派调用要解析实际执行目标，再经过 safety/plugin 前置逻辑、工具策略和扩展 hooks，进入权限判断，避免权限只查了包装工具。
- 工具等待用户批准期间任务可能被取消，所以权限通过后还要尝试 openToolResultTail()，只有匹配的活动 Turn 仍处于 running 才会成功。
- Turn 控制器核对 sessionId、turnId、leaseId、接纳序列、执行原因和 signal 身份，旧轮次的回调不能接管新一轮。
- 文件系统和网络访问还受启用的 sandbox 后端约束；当前 V2 默认注册 macOS srt-macos 后端。

> [en]
> - The control chain first checks for duplicate tool-call IDs in the turn; delegated calls carrying a host tool_ref resolve to their actual execution target before passing through safety/plugin pre-checks, tool policies, extension hooks, and permission checks—ensuring permissions aren't evaluated only on a wrapper tool.
> - Because a task can be canceled while awaiting user approval, passing permissions is followed by openToolResultTail(), which succeeds only if the matching active Turn is still in the running state.
> - The Turn controller verifies sessionId, turnId, leaseId, admission sequence, execution reason, and signal identity so stale callbacks from an old turn cannot hijack a new one.
> - Filesystem and network access are further bounded by the active sandbox backend, with V2 currently registering the macOS srt-macos backend by default.

### 工具返回后，把结果提交成正式历史

> [en] Commit Tool Results into Canonical History

- 如果进程在历史提交前退出，磁盘上的文件与恢复后读到的历史可能不同，因此运行中的执行事件与 canonical history 分开。
- Host 通过统一的 committed-history writer 处理普通追加、替换、压缩和 reconcile。
- 提交顺序：捕获语义快照并校验身份；执行持久化写入并在同一会话操作 lane 中回读；校验回读结果并取得 revision；等待必需的 HistoryCommitted 投影；返回 acknowledgement。
- 重试用 sessionId + operationId 标识操作并比较语义指纹；相同身份携带不同内容会触发冲突处理。replay registry 有容量限制、保存在进程内，不提供跨进程保证。
- 工具结果携带追加输入时，先 claim，等历史提交后再 ack；尚未消费的用户 steer 有重新排队的路径。
- 用量统计和诊断按 best effort 处理，失败不阻断历史确认。远端写入成功但响应丢失，仍需要目标服务的幂等键或业务补偿。
- 本轮退出时，Host 确认 runner 终态、处理历史 reconcile、运行 turn_end handlers，最后提交并确认 Turn 终态。

> [en]
> - If the process exits before history commits, files on disk can diverge from recovered history—which is why live execution events are separated from canonical history.
> - The Host routes appends, replacements, compactions, and reconciliations through a single unified committed-history writer.
> - Commit sequence: capture a semantic snapshot and verify identity; persist and read back within the same session operation lane; validate the read-back and obtain a revision; await required HistoryCommitted projections; return acknowledgement.
> - Retries key on sessionId + operationId and compare semantic fingerprints, triggering conflict handling if identical IDs carry different payloads; the bounded, in-process replay registry does not provide cross-process guarantees.
> - When tool results carry appended inputs, they are claimed first and acknowledged only after history commits, while unconsumed user steers have a requeue path.
> - Usage accounting and diagnostics run best-effort so failures never block history confirmation; if a remote write succeeds but the response is lost, downstream idempotency keys or business compensation are still required.
> - On turn exit, the Host confirms the runner's terminal state, runs history reconciliation and turn_end handlers, and finally commits and acknowledges the Turn's terminal status.

## 4. 任务交给多个 Agent 后，这套流程怎么扩展

> [en] 4. How This Flow Scales Across Multiple Agents

- 主 Agent 修改函数，子 Agent 检查调用方或补充调查；子 Agent 有自己的会话和执行过程。
- 后台任务记录独立 task ID、所属会话、父任务、状态和输出引用；状态包括 queued、running、stopping、succeeded、failed、canceled 和 lost。
- 子任务完成、通知送达和读取结果可能发生在不同时间，主任务也可能读完结果后失败。deliveredAt 记录交付状态，自动完成通知不会将其设置为已消费。
- Host 只有在成功读取终态任务输出后才记录消费候选；读取 running 任务的进展不会抑制后续完成通知。等主任务这一轮 completed 并完成终态提交，才确认候选已被消费。
- 如果读取返回时就永久标记已消费，主任务随后失败，下次继续执行可能失去再次收到提醒的机会。
- Turn 已提交后，消费确认或后续 settlement 仍可能失败，此时记录诊断，不回头把已提交的 Turn 改成失败；它们没有组成覆盖所有组件的原子事务。
- runtime 重启后检查任务执行者，找不到有效执行者的任务结算为 lost。

> [en]
> - The primary agent modifies the function while subagents inspect callers or run side investigations, each with its own session and execution lifecycle.
> - Background tasks track an independent task ID, owning session, parent task, state, and output reference across states: queued, running, stopping, succeeded, failed, canceled, and lost.
> - Sub-task completion, notification delivery, and result consumption can happen at different times, and the parent may fail after reading a result; deliveredAt tracks delivery, and automatic completion notices never mark it consumed.
> - The Host records a consumption candidate only after successfully reading output from a terminal task (reading progress on a running task does not suppress later completion notices), confirming consumption only once the parent turn reaches completed and commits its terminal state.
> - Permanently marking a result consumed on read would risk losing the reminder on resume if the parent fails right afterward.
> - If consumption confirmation or subsequent settlement fails after the Turn has committed, the harness logs diagnostics rather than retroactively failing an already-committed Turn—these steps do not form a cross-component atomic transaction.
> - After a runtime restart, tasks whose live executor can no longer be found settle as lost.

## 写在最后

> [en] Closing Note

- 一次代码任务要顺利完成，需要模型拿到合适的上下文，也需要工具执行、历史提交和子任务交付按约定衔接。MiniMax Code 开源了这些环节的实现。

> [en]
> - Getting a coding task cleanly across the finish line requires giving the model the right context while coordinating tool execution, history commits, and sub-task delivery under clear contracts—and MiniMax Code has open-sourced its implementation of all of these pieces.
