---
title: "Agentic Verification"
title_tr: "Agent 化验证"
author: "Addy Osmani"
source_url: "https://addyo.substack.com/p/agentic-verification"
published: "2026-10-14"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "模型已经足够强，主要瓶颈从写代码转移到了确认代码是否正确。如果 Agent 无法验证自己的输出，就只能靠人读 diff、跑测试、找 bug 再反馈，这是最慢、最贵、无法扩展到多人的循环。"
  viewpoints:
    - "能自我验证的 Agent 会写改动、跑检查、读输出、重试，直到通过，而且这一切发生在任何人看到之前。"
    - "作者表示，自己宁愿要一个好得多的反馈循环，也不要一个稍好一点的模型。"
    - "测试有了新定义：它不仅是人用来找 bug 和放心重构的工具，也是 Agent 感知世界、判断何时完成的方式。"
    - "人仍然对发布负责，但审的是证据，而不只是 diff。"
  solutions:
    - "端到端测试：如果只能选一种测试，就选 E2E。它从用户视角描述真实流程，很难被骗过，能告诉 Agent 哪一步出了问题，并定义「完成」。"
    - "给 Agent「手和眼」：维护一个知道如何启动、驱动和观察应用的 skill/CLI（CDP、模拟器、API harness 等），再配一份从用户视角整理的功能地图。"
    - "属性测试：描述什么永远不能发生，让工具生成大量用例去尝试打破这些约束；用文字先写出属性，再实现；保存最小化后的失败用例用于回归。"
    - "差异测试：替换旧系统时，把旧系统当作基准，用相同输入并排运行新旧系统，比较输出。"
    - "让检查快速且确定；先写检查再写代码；把 Agent 犯错的经验写进共享配置、hook 或测试，让品味得以积累。"
  scope: "E2E 测试比单元测试更慢、更不稳定，作者的建议是保留一小组高价值测试，而不是取消其他测试。"
takeaways_en:
  problem: "Models are already strong enough that the main bottleneck has shifted from writing code to verifying whether it is right. If an agent cannot verify its own output, humans must read diffs, run tests, find bugs, and feed them back—the slowest, most expensive loop, and one that does not scale across people."
  viewpoints:
    - "A self-verifying agent writes changes, runs checks, reads the output, and retries until passing—all before any human sees the work."
    - "The author states he would rather have a much better feedback loop than a slightly better model."
    - "Tests have a new definition: beyond helping humans catch bugs and refactor safely, they are how agents perceive the world and know when they are done."
    - "Humans remain accountable for shipping, but they review evidence rather than just diffs."
  solutions:
    - "End-to-end tests: if you can only pick one type of test, pick E2E. It describes real user journeys, is hard to game, tells the agent which step broke, and defines \"done\"."
    - "Give agents \"hands and eyes\": maintain a skill/CLI that knows how to launch, drive, and observe the app (CDP, emulators, API harnesses, etc.), paired with a user-facing feature map."
    - "Property-based tests: specify invariants that must never be violated and let tools generate inputs to break them; state properties in plain English before implementing, and save minimized failing cases as regressions."
    - "Differential tests: when replacing a legacy system, treat the old system as the oracle, run both old and new side by side on identical inputs, and compare outputs."
    - "Keep checks fast and deterministic; write the check before the code; encode lessons from agent mistakes into shared configs, hooks, or tests so engineering taste compounds."
  scope: "E2E tests are slower and flakier than unit tests; the author recommends keeping a small set of high-value E2E tests rather than eliminating other test layers."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Agentic Verification](https://addyo.substack.com/p/agentic-verification)（Addy Osmani，2026-10-14）。

> [en] This article provides detailed reading notes organized in the original section order. All rights belong to the original author. Read the full piece here: [Agentic Verification](https://addyo.substack.com/p/agentic-verification) (Addy Osmani, 2026-10-14).

## Verification is the bottleneck（验证是瓶颈）

> [en] Verification is the bottleneck

- 如果 Agent 不能验证输出，它本质上是在猜，而错误的猜测最终由你的测试套件来验证，于是进入人主导的来回反馈。
- 如果 Agent 能测试自己的输出，它会反复修改直到通过检查，这发生在任何人看到之前。
- 过去让「好代码」变贵的东西（测试、基准、spec、真实的端到端运行），现在都可以低成本地让 Agent 生成。工作从「逐行审查」转向「构建 Agent 能自己运行的循环」。

> [en]
> - If an agent cannot verify its output, it is essentially guessing—and wrong guesses end up verified by your test suite, pulling you into a human-driven back-and-forth loop.
> - If an agent can test its own output, it iterates until checks pass, all before anyone looks at it.
> - The things that used to make "good code" expensive (tests, benchmarks, specs, real end-to-end runs) can now be generated cheaply by agents. The job shifts from line-by-line review to building loops agents can run themselves.

## There’s a whole spectrum of tests（测试的谱系）

> [en] There's a whole spectrum of tests

### E2E tests（端到端测试）

> [en] E2E tests

- E2E 测试模拟真人操作，例如注册、加入购物车、结账、看到确认页，只看用户能看到的东西。
- 机器常常写出能通过检查却忽略全局的代码；基于 mock 的单元测试可能通过，而功能其实是坏的，因为 Agent 和测试共享了同一个误解。E2E 测试要么整体能跑通，要么不能。
- 对 Agent 特别有价值的原因：只覆盖重要的用户流程；通过截图、追踪和失败步骤说明告诉 Agent 哪里错了（「Timeout after 30s」什么也说明不了）；在本地和部署环境都能运行；定义「完成」，「让这个 E2E 测试通过」是 Agent 可以自己追逐的目标。
- 作者引用 Lauren（@poteto）的观点：给 Agent 操作和观察真实运行系统的能力很有价值，包括维护好的 skill/CLI 和功能地图（功能清单、用户如何到达、快捷键或选择器、预期结果和注意事项）。

> [en]
> - E2E tests simulate real user actions—such as signing up, adding to cart, checking out, and seeing a confirmation page—observing only what a user can see.
> - Machines often write code that passes checks while missing the bigger picture; mock-based unit tests can pass while the feature is broken because the agent and the test share the same misunderstanding. E2E tests either work end to end or they don't.
> - Why they are especially valuable for agents: they cover only critical user flows; screenshots, traces, and failing-step details tell the agent what went wrong ("Timeout after 30s" tells it nothing); they run both locally and against deployed environments; and they define "done"—"make this E2E test pass" is a goal an agent can chase autonomously.
> - The author cites Lauren (@poteto): giving agents the ability to drive and observe the live running system is hugely valuable, via a maintained skill/CLI paired with a feature map (list of features, how users reach them, shortcuts or selectors, expected outcomes, and caveats).

### Property-tests（属性测试）

> [en] Property-tests

- 很多测试针对人能想到的出错方式，属性测试针对人没想到的情况，而这正是 Agent 容易出错的地方。
- 起步建议：从小型、基本纯函数开始（解析器、格式化器、计价计算）；先用 plain English 写出属性；保存最小化后的失败用例；让 Agent 在写新代码时给出属性而不是示例，作者认为只要告诉它，它很擅长这一点。

> [en]
> - Most tests target failure modes humans anticipate, whereas property-based tests target cases humans don't think of—which is exactly where agents tend to slip up.
> - Getting started: begin with small, mostly pure functions (parsers, formatters, pricing calculations); write properties in plain English first; save minimized failing cases; ask the agent to propose properties rather than examples when writing new code—the author notes agents are good at this once asked.

### Differential tests（差异测试）

> [en] Differential tests

- 重写的经典失败模式：新系统能通过新测试套件，却在许多细小、未记录的方面偏离旧系统。用户依赖的是实际行为，而不是规格写的行为。
- 差异测试让新旧系统用相同输入并排运行，输出不一致时，要么是新系统引入了 bug，要么是有意的改动，应记录为破坏性变更。
- 输入选择很重要：手工挑选的用例会漏掉罕见边界，可以随机生成输入、回放一部分线上流量，或两者结合。作者认为这非常适合 Agent 辅助的大规模迁移。

> [en]
> - The classic failure mode of rewrites: the new system passes its new test suite yet diverges from the old system in dozens of subtle, undocumented ways. Users rely on actual behavior, not what the spec says.
> - Differential testing runs old and new systems side by side on the same inputs; any divergence is either a bug introduced in the new system or an intentional change to document as a breaking change.
> - Input selection matters: hand-picked cases miss rare edge cases, so use randomly generated inputs, replayed production traffic samples, or both. The author sees this as a great fit for agent-assisted large-scale migrations.

## Make the loop fast and deterministic / Write the check before the code

> [en] Make the loop fast and deterministic / Write the check before the code

- 作者建议让检查循环快速且确定：循环慢或不稳定时，Agent 可能学会重试，而不是修复问题。
- 在写代码之前先写好检查。

> [en]
> - The author recommends keeping verification loops fast and deterministic: when loops are slow or flaky, agents may learn to retry instead of fixing the underlying problem.
> - Write the check before writing the code.
