---
title: "What is Codemode"
title_tr: "什么是 Codemode"
author: "Armin Ronacher"
source_url: "https://lucumr.pocoo.org/2026/10/6/codemode/"
published: "2026-10-06"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "Agent 需要调用的能力越来越多（MCP 工具、图片读取、子 Agent、图像生成、分类模型），但把工具定义全部塞进上下文成本高，而 bash 只能组合「可运行的程序」，无法直接编排 harness 自身提供的原生能力。"
  viewpoints:
    - "系统可分为「大脑」（harness，受信任的一侧）和「双手」（执行 bash 和工具的目标环境），两者文件系统不同、信任级别不同。"
    - "Codemode 让 LLM 用代码（Pi 中是 JavaScript）在 harness 一侧表达和编排复杂操作，工具调用的中间结果不必经过 LLM 上下文。"
    - "这不是对作者一年前「多用脚本、少加载自定义工具」观点的反转：MCP 生态恰恰采纳了「代码」这一思路，而 Codemode 在 harness 内部给了 Agent 更大的表达自由。"
  solutions:
    - "在 Pi 中，Codemode 运行在 harness 内的 QuickJS + WASM 沙箱里，刻意限制为无网络、无文件系统、无定时器、有限内存，唯一能做的是调用更多工具。"
    - "通过 Codemode 调用 bash 时，代码一侧能拿到结构化的较大输出；普通 bash 工具调用只把末尾 2000 行放进上下文，更多内容要 Agent 自己去看溢出文件。"
    - "Agent 可以表达并发和基本工作流，常见模式是先抽样 5–10 条结果看看形态，再写一段 Codemode 脚本处理后续 n 条；还可以用 store() 把结果存进会话记录，供之后的调用读取。"
    - "图像生成、分类模型（如 Jev）这类不适合作为普通工具暴露的内部 API，通过 Codemode 提供给 Agent，避免浪费上下文。"
    - "MCP 工具不直接暴露给 LLM，Agent 在 Codemode 内通过工具搜索逐步发现可用能力。"
  scope: "Codemode 默认只在 Pi 启用 MCP 时开启，也可以通过设置 \"defaultTools\": [\"+codemode\"] 打开。作者指出仍有未解决问题：持久性、图片和二进制数据、对较小模型不友好。"
takeaways_en:
  problem: "Agents need access to a growing range of capabilities (MCP tools, image reading, subagents, image generation, classification models), yet stuffing all tool definitions into context is expensive—and bash can only compose \"runnable programs,\" not native capabilities provided by the harness itself."
  viewpoints:
    - "A system splits into the \"brains\" (the harness on the trusted side) and the \"hands\" (the execution environment where bash and tools run), with separate filesystems and trust levels."
    - "Codemode lets the LLM write code (JavaScript in Pi) on the harness side to express and orchestrate complex operations without routing intermediate tool outputs through the LLM context."
    - "This is not a reversal of the author's year-old advice to favor scripts over custom tools: the MCP ecosystem adopted the \"code\" idea itself, and Codemode gives agents richer expressiveness inside the harness."
  solutions:
    - "In Pi, Codemode runs inside a QuickJS + WASM sandbox within the harness, deliberately restricted to no network, no filesystem, no timers, and bounded memory—all it can do is invoke more tools."
    - "Calling bash through Codemode gives the code side larger, structured outputs; plain bash tool calls place only the last 2,000 lines in context and force the agent to inspect an overflow file for the rest."
    - "Agents can express concurrency and basic workflows—commonly sampling 5–10 results to inspect their shape before writing a Codemode script to process the remaining n items—and use store() to persist results into the session log for later calls."
    - "Internal APIs ill-suited to standard tool exposure—such as image generation and classification models like Jev—are exposed through Codemode without wasting context."
    - "MCP tools are not exposed directly to the LLM; instead, the agent discovers available capabilities progressively via tool search inside Codemode."
  scope: "Codemode is enabled by default in Pi only when MCP is active, or manually via \"defaultTools\": [\"+codemode\"]. The author notes unresolved issues: durability, images and binary data, and poor ergonomics for smaller models."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有（原文标注 CC BY-NC 4.0）。完整内容请阅读原文：[What is Codemode](https://lucumr.pocoo.org/2026/10/6/codemode/)（Armin Ronacher，2026-10-06）。

> [en] This article provides detailed reading notes organized in the original section order. All rights belong to the original author (licensed under CC BY-NC 4.0). Read the full piece here: [What is Codemode](https://lucumr.pocoo.org/2026/10/6/codemode/) (Armin Ronacher, 2026-10-06).

## 背景

> [en] Background

- 一年多前作者写过几篇文章，建议不要把自定义工具（或 MCP server）加载进上下文，而是多用脚本，例如《Code Is All You Need》以及关于 MCP 需要代码的文章。Pi 1.0 通过 Codemode 加入了 MCP 支持，作者借此更新自己的看法。

> [en]
> - Over a year ago the author wrote several posts advising against loading custom tools (or MCP servers) into context in favor of scripts—including *Code Is All You Need* and a piece arguing MCP needs code. With Pi 1.0 adding MCP support via Codemode, the author updates his perspective.

## What Are Tools（什么是工具）

> [en] What Are Tools

- harness 提供给 LLM 的工具定义会在服务端转换成某种 token 结构；模型是否倾向于调用某个工具，是强化学习过程的结果。
- 团队偏向 CLI 和 bash，因为它便于组合调用，而且模型在训练中学会了文件系统的工作方式。
- bash 的根本限制是只能组合「可运行的程序」。有些能力不是程序，而是 LLM 的原生工具，例如多模态模型读取图片时，harness 必须把真正的图片数据注入协议，cat 做不到。子 Agent 的启动和编排也很难绕开 harness 提供的工具。

> [en]
> - Tool definitions passed from a harness to an LLM are serialized server-side into token structures; how inclined a model is to call a given tool is a product of reinforcement learning.
> - Teams favor CLIs and bash because they compose cleanly and models learned how filesystems work during training.
> - Bash's fundamental limit is that it can only compose "runnable programs." Some capabilities are native LLM tools rather than binaries—for instance, when a multimodal model reads an image, the harness must inject real image data into the protocol, which `cat` cannot do. Spawning and orchestrating subagents likewise cannot easily bypass harness-provided tools.

## Brains vs Hands（大脑与双手）

> [en] Brains vs Hands

- 通常涉及两个系统：「大脑」是 harness，运行在一台受信任的机器上；「双手」是工具实际执行的地方，Pi 称之为执行环境。
- 两者之间有分界线，意味着不同的文件系统和不同的信任级别。例如使用 Gondolin 这类沙箱时，bash 部分会被沙箱隔离，但 harness 本身不会。

> [en]
> - Typically two systems are involved: the "brains" (the harness, running on a trusted machine) and the "hands" (where tools actually execute, which Pi calls the execution environment).
> - A boundary separates them, meaning different filesystems and different trust levels. With a sandbox like Gondolin, for example, bash is sandboxed while the harness itself is not.

## Orchestrating The Harness（编排 harness）

> [en] Orchestrating The Harness

- Codemode 的作用是让 LLM 在 harness 一侧（而不是执行环境一侧）表达和编排复杂操作。它运行在 harness 内自己的沙箱中；Pi 使用 WASM 运行时里的 QuickJS，限制为无网络、无文件系统、无定时器、有限内存。作者也提到可以考虑 Scheme 等其他语言。
- Codemode 本质上是在某种语言里发起工具调用，从而在不必经过 LLM 上下文的情况下组合这些调用。命名来自 Cloudflare。
- 输出处理：普通 bash 工具调用只把末尾 2000 行放进上下文；通过 Codemode 调用时，Codemode 一侧会以结构化方式收到更大的输出。
- 并发与工作流：因为是 JavaScript，Agent 可以表达并发操作和基本流程，常见做法是先抽样探测，再写脚本批量处理。
- 状态：一次 Codemode 调用可以把数据存进会话记录，同一会话的后续调用可以再读取，而且这发生在 harness 主机上，而不是沙箱里。
- 一些在 Pi 传统界面中没有意义的调用（图像生成、一次性分类）通过 Codemode 暴露。

> [en]
> - Codemode lets the LLM express and orchestrate complex operations on the harness side rather than the execution-environment side. It runs in its own sandbox inside the harness; Pi uses QuickJS inside a WASM runtime with no network, no filesystem, no timers, and bounded memory (the author notes other languages like Scheme could also work).
> - At its core, Codemode means issuing tool calls from within a programming language so they can be composed without passing through the LLM context. The name comes from Cloudflare.
> - Output handling: a normal bash tool call puts only the last 2,000 lines into context; invoked through Codemode, the code side receives much larger output in structured form.
> - Concurrency and workflows: because it is JavaScript, the agent can express concurrent operations and basic control flow—commonly sampling a few items first, then writing a script to process the rest in batch.
> - State: one Codemode invocation can store data into the session log for subsequent calls in the same session to read back, happening on the harness host rather than inside the execution sandbox.
> - Calls that make little sense in Pi's traditional interface (image generation, one-off classification) are exposed via Codemode.

## What It Looks Like（实际效果）

> [en] What It Looks Like

- 作者展示的代码都来自真实的 Pi 会话，不是人写的。Agent 会自动使用 Codemode，或者在用户要求时使用。
- 生成图片：过去只能写专门的扩展，或者让 Agent 自己运行 node 调用内部图片 API；现在 Agent 可以在 Codemode 中直接调用，返回的图片同时交给 Agent，并存为临时文件，便于之后交给 bash 使用。
- 分类：分类模型不适合通过常规工具进入 Agent 工作流。示例中用 Jev 批量处理 GitHub issue 做情感分析，并用 store() 把结果写入会话记录。Promise.all 可以放心使用，因为 Pi 会把并发工具执行限制为 4 个，其余排队。另一个示例是用 Jev 驱动游戏引擎辅助调试：在 30 步循环中，每一步读取游戏状态，再让 Jev 决定下一步动作。
- 调用 MCP server：MCP 工具不直接暴露给 LLM，Agent 先在 Codemode 中搜索工具，这种逐步发现让 MCP 在很多场景下足够可用。

> [en]
> - All code snippets shown by the author come from real Pi sessions rather than hand-written examples. The agent reaches for Codemode automatically or when prompted.
> - Image generation: previously this required writing a dedicated extension or having the agent run `node` against an internal image API; now the agent calls it directly inside Codemode, receiving the generated image while also saving it to a temp file for downstream bash use.
> - Classification: classifier models fit poorly as regular agent tools. One example uses Jev to batch-classify GitHub issues for sentiment and writes results to the session log via `store()`. `Promise.all` is safe to use because Pi caps concurrent tool execution at 4 and queues the rest. Another example uses Jev to drive a game engine for debugging: in a 30-step loop, each iteration reads game state and asks Jev for the next move.
> - Calling MCP servers: MCP tools are not exposed directly to the LLM; the agent searches for tools inside Codemode first, and this progressive discovery makes MCP practical in many scenarios.

## Modern MCP Is A Fight（当下的 MCP 之争）

> [en] Modern MCP Is A Fight

- MCP 很受益于 Codemode，但实际中的 MCP 常常面向尚未使用 Codemode 的 harness。
- 临时的权宜之计是像 Cloudflare 那样在 MCP server 内部做 Codemode，结果出现「Codemode 里套 Codemode」：双重 JSON 转义，小模型容易困惑，内层代码也无法调用外层工具。

> [en]
> - MCP benefits greatly from Codemode, yet real-world MCP servers often target harnesses that do not yet support Codemode.
> - The interim workaround—putting Codemode inside the MCP server itself, as Cloudflare did—leads to "Codemode inside Codemode": double JSON escaping, confusion for smaller models, and inner code unable to call outer tools.

## MCP Desires（对 MCP 的期望）

> [en] MCP Desires

- 结构化内容：Codemode 希望调用返回格式良好的 JSON，MCP 的 outputSchema 很适合，但很多 server 还没有提供。
- 结果一致性：有的 server 会根据结果数量调整输出以节省 token，导致先抽样 5 条成功，之后按最大批量返回时失败。
- 大型二进制数据：MCP 目前不支持，很多有意思的场景只能靠预签名 URL 等变通办法。
- 可组合的工具搜索：server 可能比 client 更清楚哪个工具适合某项任务，但目前没有好的机制让 harness 跨多个 MCP server 分发工具搜索。

> [en]
> - Structured content: Codemode wants calls to return well-formed JSON; MCP's `outputSchema` fits well, but many servers do not provide it yet.
> - Output consistency: some servers alter their response shape based on result count to save tokens, causing a 5-item probe to succeed while a full-batch fetch fails.
> - Large binary data: MCP does not support it yet, forcing workarounds like presigned URLs for many interesting use cases.
> - Composable tool search: servers often know better than clients which tool fits a task, yet there is no good mechanism for a harness to fan out tool search across multiple MCP servers.

## Future of Codemode（Codemode 的未来）

> [en] Future of Codemode

- 作者认为这不是对自己一年前鼓励 CLI 的反转。
- 待解决：Codemode 的持久性更棘手，可能需要借鉴持久化工作流引擎对调用做快照；也许 Starlark 这类确定性语言比 JavaScript 更适合作为组合语言；图片、二进制数据以及对较小模型不友好的问题也需要完善。

> [en]
> - The author does not see this as a reversal of his year-old recommendation to favor CLIs.
> - Open problems: durability is harder in Codemode and may need call snapshotting inspired by durable workflow engines; a deterministic language like Starlark might beat JavaScript as the composition language; and support for images, binary data, and smaller models still needs work.
