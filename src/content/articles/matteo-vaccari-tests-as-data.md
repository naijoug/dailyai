---
title: "Tests as data: ensuring AI-generated code does what we want"
title_tr: "测试即数据：确保 AI 生成的代码做我们想要的事"
author: "Matteo Vaccari (martinfowler.com)"
source_url: "https://martinfowler.com/articles/tests-as-data.html"
published: "2026-11-11"
lang: "en"
tags: ["AI Engineering", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "AI 编码 Agent 会自动生成大量测试，但开发者越来越不信任这些测试：AI 在演进代码时也会重构测试，而人很难每次都重读测试代码。AI 生成的测试还常常与实现耦合、大量使用 mock，证明的是「调用了什么」而不是「结果是否正确」。"
  viewpoints:
    - "作者在 2026 年初访谈了 26 位大量使用 AI 编码 Agent 的开发者，问「你们信任我们的测试吗」，得到的回答几乎都是不太信任。"
    - "作者引用多份 2026 年报告指出交付代码的外部质量在下降，并认为自动化功能测试质量下降可能是原因之一。"
    - "散文式 spec 有几个问题：体量大到难以读完、难以长期维护、模型不一定遵守全部细节，而且自然语言本身有歧义。散文 spec 无法执行，测试可以。"
    - "当机器写大部分代码时，人类开发者越来越像代码的「客户」，因此应以客户测试（验收测试）为主要依据。"
  solutions:
    - "客户测试：用客户的语言描述软件应该做什么。"
    - "黑盒测试：从外部测试系统或组件，不提及生产代码的实现细节。"
    - "测试即数据：测试只保留关键事实，即输入、期望输出或副作用、测试准备，放进 YAML、CSV 等数据文件。"
    - "测试 DSL：用领域专家能读懂、失败时 diff 清晰的文本表示输入、输出和系统状态。"
    - "流程：先起草想要的测试 DSL 样例，让 AI 为它写测试运行器，再由人和 AI 补充其他有用用例；能用表格表达的优先用表格，一眼看出覆盖了哪些情况、漏了哪些。"
  scope: "并非所有测试都能放进表格：输入不是简单值时需要更结构化的场景。作者也提到，历史上 Fit、Cucumber 等做法因为客户不愿自己写测试表格而维护成本偏高；他认为 AI 改变了这一局面，因为 AI 让编写运行测试 DSL 的运行器变得容易。"
takeaways_en:
  problem: "AI coding agents automatically generate huge test suites, yet developers trust those tests less and less: as AI evolves production code, it also refactors tests, and humans cannot re-read test code every time. AI-generated tests are also frequently coupled to implementation details and heavy on mocks, proving \"what was called\" rather than \"whether the result is right.\""
  viewpoints:
    - "In early 2026, the author interviewed 26 developers who rely heavily on AI coding agents and asked, \"Do you trust your tests?\"—nearly everyone answered not really."
    - "Citing several 2026 reports showing declining external quality in shipped code, the author argues that lower-quality automated functional tests may be part of the cause."
    - "Prose specs suffer from multiple flaws: they grow too large to read, are hard to maintain over time, models do not reliably follow every detail, and natural language is inherently ambiguous. Prose specs cannot execute; tests can."
    - "When machines write most of the code, human developers increasingly act as \"customers\" of the code—making customer (acceptance) tests the primary source of truth."
  solutions:
    - "Customer tests: describe what the software should do in the customer's language."
    - "Black-box testing: test the system or component from the outside without referencing production implementation details."
    - "Tests as data: strip tests down to essential facts—inputs, expected outputs or side effects, and test setup—stored in data files like YAML or CSV."
    - "Test DSL: represent inputs, outputs, and system state in text that domain experts can read and that produces crisp diffs on failure."
    - "Workflow: sketch sample test DSL cases first, have AI write the test runner for it, then expand useful cases collaboratively with AI; prefer tables whenever possible so you can see at a glance what is covered and what is missing."
  scope: "Not every test fits neatly into a table: non-scalar inputs call for more structured scenarios. The author also notes that historical approaches like Fit and Cucumber carried high maintenance overhead because customers rarely wanted to write test tables themselves—a dynamic AI changes by making test DSL runners cheap to build."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Tests as data](https://martinfowler.com/articles/tests-as-data.html)（Matteo Vaccari，martinfowler.com，2026-11-11）。

> [en] Reading notes organized in the original section order. All rights belong to the original author. Read the full article: [Tests as data](https://martinfowler.com/articles/tests-as-data.html) (Matteo Vaccari, martinfowler.com, 2026-11-11).

## Introduction（引言）

> [en] Introduction

### Problems with AI-generated code

> [en] Problems with AI-generated code

- 开发者不再信任测试的原因：即使初次生成时审过，随着新功能加入，AI 会同时重构已有代码和已有测试，于是不再确信测试仍在保证正确的行为。
- 作者引用的报告：Faros AI Engineering Report 2026 称每个 PR 的 bug 增加 28.7%、每个开发者的 bug 增加 54%；DX 报告称部分公司缺陷增加 50%；CloudBees 对 213 位企业技术负责人的调查中，81% 报告生产问题增加，同时 70% 认为维护测试套件比写代码本身负担更重。

> [en]
> - Why developers stop trusting tests: even if reviewed when first generated, as new features are added AI refactors both existing code and existing tests, leaving developers unsure whether tests still guarantee the right behavior.
> - Reports cited by the author: the Faros AI Engineering Report 2026 found 28.7% more bugs per PR and 54% more bugs per developer; a DX report noted 50% more defects at some companies; and in a CloudBees survey of 213 enterprise tech leaders, 81% reported rising production incidents while 70% said maintaining test suites was more burdensome than writing code itself.

### Problems with AI-generated tests

> [en] Problems with AI-generated tests

- AI 重构测试往往是因为函数签名随开发演进而变化，这本身并不「错」；但阅读 AI 生成的测试代码比阅读生产代码更乏味。
- 要求 Agent「给模块 X 补单元测试」时，生成的测试常用大量 mock 和 stub，在无害重构时也会失败，产生大量误报；而且它们往往只确认当前实现，包括其中的 bug。
- 小结：AI 生成的测试常见问题是测试代码量大、难读、与实现耦合，甚至不能证明代码正确。让人来写全部测试不现实，会抵消编码 Agent 的大部分经济收益。

> [en]
> - AI often refactors tests because function signatures evolve during development, which isn't inherently "wrong"—yet reading AI-generated test code is even more tedious than reading production code.
> - Asking an agent to "add unit tests for module X" typically yields tests heavy on mocks and stubs that break during harmless refactors, generating false positives while merely confirming the current implementation—bugs included.
> - Takeaway: AI-generated tests tend to be voluminous, hard to read, coupled to implementation, and unable to prove correctness. Having humans hand-write all tests is unrealistic and would erase most of the economic gains of coding agents.

### Problems with AI-generated specs

> [en] Problems with AI-generated specs

- 很多 AI 辅助开发采用某种 spec 驱动开发。事先与 AI 对齐（例如让 AI 提出澄清问题）很有用，但 Markdown 散文式「规格」存在体量、维护、遵守度和歧义问题。

> [en]
> - Many AI-assisted workflows adopt some form of spec-driven development. Aligning with AI upfront (e.g., having it ask clarifying questions) is helpful, but Markdown prose "specs" suffer from bloat, maintenance drag, uneven compliance, and ambiguity.

### What I am proposing（作者的提议）

> [en] What I am proposing

- 目标：测试能预测生产中的成功；对重构有抵抗力；尽可能易读。
- 手段：客户测试、黑盒、测试即数据、测试 DSL。
- 把测试移到数据文件中，由相对较小的测试运行器解释，更容易防止 AI 意外改动测试。
- 关于 TDD：让 AI 遵循经典 TDD 并不容易，因为 AI 通常先生成大量代码再写测试；另一方面，只告诉 Agent 想要什么以及如何验证结果时它表现更好，额外说明如何达成结果似乎会让表现变差。

> [en]
> - Goals: tests that predict success in production, resist refactoring churn, and stay as readable as possible.
> - Means: customer tests, black-box testing, tests as data, and test DSLs.
> - Moving tests into data files interpreted by a relatively small test runner makes it much easier to prevent AI from accidentally modifying tests.
> - On TDD: getting AI to follow classic TDD is hard because it tends to generate large amounts of code before writing tests; on the other hand, agents perform better when told only what you want and how to verify the outcome—adding instructions on how to achieve it seems to hurt performance.

## Core techniques（核心技巧）

> [en] Core techniques

### Customer tests（客户测试）

> [en] Customer tests

- 客户测试用客户的语言、从用户视角描述软件应该做什么，帮助客户和开发者对齐。
- 作用：定义用户故事的功能内容；防止回归；因为测试的是行为而非实现，所以支持重构；最重要的是作为对齐工具。
- 难点：作为端到端测试时可能慢且不稳定，后文讨论了解决办法。开发者测试（单元测试）仍然有用，但不作为规定行为的主要事实来源。

> [en]
> - Customer tests describe what software should do in the customer's language from the user's perspective, helping customers and developers stay aligned.
> - Roles: specify the functional scope of a user story, prevent regressions, enable refactoring by testing behavior rather than implementation, and—above all—serve as an alignment tool.
> - Challenge: when run end-to-end they can be slow and flaky (addressed later in the article). Developer unit tests remain useful, just not as the primary source of truth for specified behavior.

### Focus on what matters（聚焦关键信息）

> [en] Focus on what matters

- 以问候语测试为例：测试意图其实只在测试名、输入和期望输出中，其余都是掩盖意图的样板代码。
- 可以把这些内容写成 YAML，由 AI 很容易写出的参数化测试读取；也可以进一步压缩成 CSV 表格。
- 表格适合输入、准备状态和期望输出都是单个标量值的情况；每行应是无状态操作。把状态或行为编码进表格并不合适。
- 测试即数据有三点帮助：聚焦开发者作为「客户」最关心的部分；更抗重构；写在文本文件里时，更容易发现 AI 改动了测试。

> [en]
> - Taking a greeting test as an example: the actual intent lives solely in the test name, input, and expected output—everything else is boilerplate that obscures intent.
> - Those facts can be written in YAML and read by a parameterized test that AI writes effortlessly, or compressed even further into a CSV table.
> - Tables fit cases where inputs, setup state, and expected outputs are single scalar values and each row is a stateless operation; encoding complex state or behavior into tables is a poor fit.
> - Tests as data help in three ways: keeping focus on what developers care about as "customers," increasing resilience to refactoring, and making it immediately visible when AI edits test files.

## Test tables over one-off scenarios（用测试表格代替一次性场景）

> [en] Test tables over one-off scenarios

- 与其用 Gherkin 重复写多个变体场景，不如整理成表格，便于看出覆盖、遗漏或冗余。

> [en]
> - Rather than repeating multiple variant scenarios in Gherkin, organizing them into a table makes coverage, gaps, and redundancy easy to spot.

## Tables save the day 与 Not all tests can fit in tables

> [en] Tables save the day & Not all tests can fit in tables

- Max Kanat-Alexander 提到他写过的最复杂的测试，覆盖 Bugzilla 查询表达式语言（20 个运算符、50 个字段），只能以数据结构形式写成；他也表示通常更愿意让 Agent 把测试写成代码，以便用静态分析工具施加规则。
- 输入是结构化数据时，需要更结构化的场景。

> [en]
> - Max Kanat-Alexander noted that the most complex test he ever wrote—covering Bugzilla's query expression language (20 operators, 50 fields)—could only be expressed as a data structure; he also noted he generally prefers agents to write tests as code so static analysis tools can enforce rules.
> - When inputs are structured data, more structured scenario representations are needed.

## Building on existing traditions（承接已有传统）

> [en] Building on existing traditions

- Ward Cunningham 约在 2002 年写出 Fit，直接读取客户 Excel 规格中的测试数据并自动执行。
- Martin Fowler 2004 年发表 Specification by Example，Gojko Adzic 2011 年出版同名书，Cucumber/Gherkin 是其中流行的做法。
- James Shore 后来对这类做法感到失望：客户大多不愿写测试表格，实践也常被交给 QA 事后测试，偏离了促进沟通的初衷。
- 作者认为今天的情况不同：AI 让编写测试运行器变得便宜。

> [en]
> - Around 2002, Ward Cunningham created Fit, which read test data directly from customer Excel specifications and executed it automatically.
> - Martin Fowler published Specification by Example in 2004, followed by Gojko Adzic's book of the same name in 2011, with Cucumber/Gherkin becoming popular implementations.
> - James Shore later grew disillusioned with the approach: customers rarely wanted to author test tables, and the practice was often handed off to QA after the fact—drifting away from its original communication goal.
> - The author argues today is different because AI makes building and maintaining test runners cheap.
