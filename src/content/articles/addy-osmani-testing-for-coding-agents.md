---
title: "Testing for coding agents"
title_tr: "面向编码 Agent 的测试"
author: "Addy Osmani"
source_url: "https://addyo.substack.com/p/testing-for-coding-agents"
published: "2026-12-20"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "没有验证检查时，Agent 会在代码看起来正确时就停下，于是由人发现 bug、描述 bug、等待下一次尝试。Agent 越多，逐个仔细审查 diff 越不可行。"
  viewpoints:
    - "提升 Agent 表现最有效的做法，是给它一种检查自己工作的方式，让它能自我纠正；能运行的自动化验证越多，能交给 Agent 的工作就越多。"
    - "Claude Code 团队约 90% 的代码由 Claude 编写和审查；没有验证循环时一次只能运行一两个 Claude，有了之后可以运行几十个。"
    - "测试套件的质量决定了你能安全地委托给 Agent 多少工作。"
    - "只存在于某个人脑子里的规则，对 Agent 来说基本等于不存在，因为 Agent 只能依据仓库和收到的提示工作。"
  solutions:
    - "一个好的检查应满足：Agent 能一步运行（无需手动登录或启动服务）；结果明确通过或失败；失败时信息有用；结果确定；速度足够快，可以多次运行。类型检查、lint 和构建已经满足这些条件，可以先打开。"
    - "单元测试：Agent 同时写代码和测试时，两者可能朝同一个方向出错。给它具体的输入输出，让它先写测试并看到失败；修 bug 前先要求写复现测试。"
    - "集成测试：尽量使用真实服务，例如容器中的真实 Postgres；无法控制的服务（如支付提供商）可以 mock，但尽量用它们的测试模式。"
    - "端到端测试：与 Agent 的约定是「不要改测试，只要让它通过」；从最重要的用户旅程开始，并覆盖失败路径；投入种子数据、可靠选择器、封闭环境和并行运行来降低不稳定性，把不稳定的测试当作 bug。"
    - "属性测试：写下应该始终成立的性质，让 fast-check 或 Hypothesis 生成用例；常见性质模式有往返、边界、幂等和一致性。此外还有 TLA+ 规格。"
  scope: "测试套件无法判断一个功能是否值得做、UI/UX 是否合适、代码一年后是否可维护，也需要人评估安全性；它主要覆盖预期的用户流程。关键路径有可信测试覆盖时，可以交给 Agent 大改动；否则就做小改动并读 diff，或先让 Agent 写测试。"
takeaways_en:
  problem: "Without verification checks, an agent stops as soon as code looks right, leaving humans to discover bugs, describe them, and wait for another attempt. The more agents you run, the less feasible it is to carefully review every diff by hand."
  viewpoints:
    - "The single most effective way to improve agent performance is giving it a way to check its own work so it can self-correct; the more automated verification you can run, the more work you can delegate."
    - "Roughly 90% of the Claude Code team's code is written and reviewed by Claude; without verification loops you can run only one or two Claudes at a time, whereas with them you can run dozens."
    - "The quality of your test suite determines how much work you can safely delegate to agents."
    - "Rules that exist only in someone's head effectively do not exist for an agent, because an agent can work only from the repository and the prompt it receives."
  solutions:
    - "A good check is runnable by the agent in one step (no manual login or service startup), has an unambiguous pass/fail outcome, produces actionable failure messages, is deterministic, and runs fast enough to execute repeatedly. Type checks, linters, and builds already meet these criteria and are easy to turn on first."
    - "Unit tests: when an agent writes both code and tests together, both can be wrong in the same direction. Give concrete input/output examples, have it write the test first and watch it fail, and require a reproduction test before fixing any bug."
    - "Integration tests: use real services wherever possible, such as a real Postgres in a container; mock only services you do not control (like payment providers), and prefer their test modes."
    - "End-to-end tests: set a contract with the agent—\"do not edit the test, just make it pass\"; start with the highest-stakes user journeys plus failure paths; invest in seeded data, reliable selectors, hermetic environments, and parallel runs to curb flakiness, and treat flaky tests as bugs."
    - "Property-based tests: state invariants that must always hold and let fast-check or Hypothesis generate cases; common patterns include round-trip, bounds, idempotency, and oracle consistency. TLA+ specifications are another option."
  scope: "A test suite cannot tell whether a feature is worth building, whether the UI/UX is right, or whether code will still be maintainable a year later, and humans still need to evaluate security; tests primarily cover expected user flows. When critical paths have trustworthy coverage, delegate large changes; otherwise stick to small changes with diff review, or have the agent write tests first."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)（Addy Osmani，2026-12-20）。

> [en] This article provides detailed reading notes organized in the original section order. All rights belong to the original author. Read the full piece here: [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents) (Addy Osmani, 2026-12-20).

## 引言

> [en] Introduction

- 有了验证检查，Agent 能看到检查失败并读取错误信息，在你介入之前自行重试。
- 你可以仔细审查一个 diff，但无法同时审查十个。

> [en]
> - With verification checks in place, an agent sees failures, reads the error messages, and retries on its own before you ever step in.
> - You can carefully review one diff, but you cannot carefully review ten at once.

## What an agent needs from a check（Agent 对检查的要求）

> [en] What an agent needs from a check

- 能一步运行；明确通过或失败，不需要 Agent 解读输出；失败信息有用，例如「Expected total $40, got $45」好过「Test failed」；结果确定，不能靠重跑糊弄不稳定的测试；足够快，能多次运行。
- 类型检查、linter 和构建能发现很多小问题，但无法说明应用是否正确，这是测试的工作，不同类型的测试发现不同的问题。

> [en]
> - Runnable in a single step; unambiguous pass or fail without requiring the agent to interpret output; informative failures (e.g., "Expected total $40, got $45" beats "Test failed"); deterministic results so flaky tests cannot be bypassed by re-running; and fast enough to run repeatedly.
> - Type checks, linters, and builds catch many small issues, but they cannot tell whether the application actually works—that is what tests are for, and different test types catch different classes of bugs.

## Unit and integration tests（单元测试）

> [en] Unit and integration tests (Unit tests)

- 单元测试检查代码的小块，测得再多也不代表应用能用。
- 例子：要求实现订单超过 $100 打九折，Agent 可能理解成「$100 及以上」，写出 total >= 100，再写一个测试确认 $100 订单触发折扣。测试通过了，但只证明代码符合 Agent 自己的理解。
- 改进办法：直接给出输入输出，例如「$100 订单应付 $100，$101 订单应付 $90.90」；让 Agent 先写测试并看到它失败，从未失败过的测试无法证明它检查了任何东西；修 bug 时先要求复现测试。

> [en]
> - Unit tests check small pieces of code; no number of them guarantees the whole application works.
> - Example: asked to apply a 10% discount on orders over $100, an agent may interpret that as "$100 or more", write `total >= 100`, and write a test asserting that a $100 order gets the discount. The test passes, proving only that the code matches the agent's own interpretation.
> - Better approach: provide concrete input/output examples (e.g., "$100 order pays $100; $101 order pays $90.90"); have the agent write the test first and observe it fail—a test that has never failed proves nothing; and require a reproduction test before fixing any bug.

## Integration tests（集成测试）

> [en] Integration tests

- 集成测试检查各部分能否协同工作，例如 API 和数据库，能发现不属于单个部分的问题：代码里改了名但迁移没改、日期以一个时区存储却以另一个时区读取、API 返回 null 而调用方期望空列表。
- 容器里的真实 Postgres 能发现无效查询或缺失约束，mock 数据库做不到。

> [en]
> - Integration tests verify that components work together—such as an API and database—catching issues that belong to no single unit: a column renamed in code but not in a migration, dates stored in one timezone and read in another, or an API returning `null` when callers expect an empty list.
> - A real Postgres instance in a container catches invalid queries and missing constraints that a mocked database cannot.

## End-to-end tests（端到端测试）

> [en] End-to-end tests

- E2E 测试像用户一样使用应用，例如找商品、加入购物车、付款。
- 它更难被 Agent 糊弄，因为它不属于实现：Agent 可以重写购物车、更换状态库、重构 API，测试结果仍然是用户能否买到商品。因此它适合交付大改动：约定用户应该能做什么，把实现留给 Agent。
- 更难糊弄不等于不可能：Agent 可能硬编码响应或为测试用户写特殊分支。可以在多个点检查，例如既验证付款后确认页上的总额，也验证订单出现在订单历史中。
- 选择旅程的方法：想想哪些问题值得半夜被叫醒，注册、登录、购买通常在列，换头像通常不在；再补充这些旅程的失败方式，例如支付失败或购物车商品缺货。
- 降低不稳定的方法：种子数据（每个测试有自己的用户和数据）、可靠选择器（按用户看到的标签找按钮）、封闭环境（本地运行应用、数据库和 mock）、并行运行（前提是没有共享数据）。
- 等待也是常见原因：固定等两秒对慢机器太短、对快机器浪费，应改为等待某个条件出现，例如确认消息。团队会学会忽略不稳定的测试套件，而 Agent 无法区分不稳定和真正的 bug。

> [en]
> - E2E tests exercise the app the way a user does—finding a product, adding it to the cart, and paying.
> - They are harder for an agent to game because they are decoupled from implementation: the agent can rewrite the cart, swap the state library, or refactor the API, and the test still checks whether a user can buy the item. This makes E2E ideal for delegating big changes: specify what users must be able to do and leave implementation to the agent.
> - Harder to game does not mean impossible: an agent might hardcode responses or add special branches for a test user. Assert at multiple points—for example, verify both the total on the confirmation page after payment and that the order appears in order history.
> - Picking journeys: ask what would justify waking someone up at night—sign-up, login, and checkout usually qualify, while changing an avatar usually does not; then add failure paths for those journeys, such as declined payments or out-of-stock items.
> - Reducing flakiness: seeded data (each test gets its own user and records), reliable selectors (locate buttons by user-visible labels), hermetic environments (run the app, database, and mocks locally), and parallel execution (assuming no shared mutable data).
> - Waits are another common culprit: a fixed two-second sleep is too short on slow machines and wasteful on fast ones—wait for a specific condition like a confirmation message instead. Teams learn to ignore flaky suites, whereas agents cannot distinguish flakiness from real bugs.

## Property-based tests（属性测试）

> [en] Property-based tests

- 不写具体用例，而是写下应该始终成立的性质，例如购物车总额永远不小于零，由工具生成用例。Agent 不知道会遇到哪些输入，更难针对输入写代码。
- 失败时工具会把用例缩小到最简单的情况，例如「没有商品，1 分钱优惠券」，可以直接交给 Agent。
- 生成性质是最难的部分，常见模式：往返（保存再加载得到相同结果）、边界（总额、库存不为负）、幂等（做两次与做一次结果相同，例如重复处理 webhook）、一致性（快速实现与已知正确的慢实现结果相同）。
- 单一性质往往不够：一个总是返回零的购物车总额也不会小于零。

> [en]
> - Instead of writing concrete test cases, specify invariants that must always hold—such as cart total never being negative—and let the tool generate inputs. Because the agent does not know which inputs will be tested, it is much harder to code to the test.
> - On failure, the tool shrinks the input to the minimal counterexample (e.g., "no items, 1-cent coupon"), which can be handed straight to the agent.
> - Coming up with properties is the hardest part; common patterns include round-trip (save then load yields the same value), bounds (totals and inventory never go negative), idempotency (applying twice equals applying once, e.g., duplicate webhook delivery), and oracle consistency (a fast implementation matches a known-good slow reference).
> - A single property is rarely enough: a cart total that always returns zero also never goes negative.

## Your test suite decides what you can delegate（测试套件决定你能委托多少）

> [en] Your test suite decides what you can delegate

- 团队常常靠人的直觉掩盖测试套件薄弱的事实，例如有人记得不能碰日期处理代码，否则会弄坏计费。Agent 大多做不到这一点。
- 每次发现本该测试却没测的东西，就把它转成测试用例，只需解释一次，之后 Agent 和新成员都会知道。
- 不知道从哪里开始时，选一个不想被破坏的关键用户旅程，让它能用一条命令跑通。
- 也可以用 Agent 来补写缺失的测试。

> [en]
> - Teams often rely on human intuition to mask weak test suites—such as someone remembering not to touch date-handling code lest billing break. Agents generally cannot do that.
> - Every time you discover something that should have been tested, turn it into a test case: explain it once, and both agents and new teammates will know from then on.
> - If you don't know where to start, pick one critical user journey you cannot afford to break and make it runnable with a single command.
> - You can also use agents to backfill the missing tests.
