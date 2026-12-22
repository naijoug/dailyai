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
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Tests as data](https://martinfowler.com/articles/tests-as-data.html)（Matteo Vaccari，martinfowler.com，2026-11-11）。

## Introduction（引言）

### Problems with AI-generated code

- 开发者不再信任测试的原因：即使初次生成时审过，随着新功能加入，AI 会同时重构已有代码和已有测试，于是不再确信测试仍在保证正确的行为。
- 作者引用的报告：Faros AI Engineering Report 2026 称每个 PR 的 bug 增加 28.7%、每个开发者的 bug 增加 54%；DX 报告称部分公司缺陷增加 50%；CloudBees 对 213 位企业技术负责人的调查中，81% 报告生产问题增加，同时 70% 认为维护测试套件比写代码本身负担更重。

### Problems with AI-generated tests

- AI 重构测试往往是因为函数签名随开发演进而变化，这本身并不「错」；但阅读 AI 生成的测试代码比阅读生产代码更乏味。
- 要求 Agent「给模块 X 补单元测试」时，生成的测试常用大量 mock 和 stub，在无害重构时也会失败，产生大量误报；而且它们往往只确认当前实现，包括其中的 bug。
- 小结：AI 生成的测试常见问题是测试代码量大、难读、与实现耦合，甚至不能证明代码正确。让人来写全部测试不现实，会抵消编码 Agent 的大部分经济收益。

### Problems with AI-generated specs

- 很多 AI 辅助开发采用某种 spec 驱动开发。事先与 AI 对齐（例如让 AI 提出澄清问题）很有用，但 Markdown 散文式「规格」存在体量、维护、遵守度和歧义问题。

### What I am proposing（作者的提议）

- 目标：测试能预测生产中的成功；对重构有抵抗力；尽可能易读。
- 手段：客户测试、黑盒、测试即数据、测试 DSL。
- 把测试移到数据文件中，由相对较小的测试运行器解释，更容易防止 AI 意外改动测试。
- 关于 TDD：让 AI 遵循经典 TDD 并不容易，因为 AI 通常先生成大量代码再写测试；另一方面，只告诉 Agent 想要什么以及如何验证结果时它表现更好，额外说明如何达成结果似乎会让表现变差。

## Core techniques（核心技巧）

### Customer tests（客户测试）

- 客户测试用客户的语言、从用户视角描述软件应该做什么，帮助客户和开发者对齐。
- 作用：定义用户故事的功能内容；防止回归；因为测试的是行为而非实现，所以支持重构；最重要的是作为对齐工具。
- 难点：作为端到端测试时可能慢且不稳定，后文讨论了解决办法。开发者测试（单元测试）仍然有用，但不作为规定行为的主要事实来源。

### Focus on what matters（聚焦关键信息）

- 以问候语测试为例：测试意图其实只在测试名、输入和期望输出中，其余都是掩盖意图的样板代码。
- 可以把这些内容写成 YAML，由 AI 很容易写出的参数化测试读取；也可以进一步压缩成 CSV 表格。
- 表格适合输入、准备状态和期望输出都是单个标量值的情况；每行应是无状态操作。把状态或行为编码进表格并不合适。
- 测试即数据有三点帮助：聚焦开发者作为「客户」最关心的部分；更抗重构；写在文本文件里时，更容易发现 AI 改动了测试。

## Test tables over one-off scenarios（用测试表格代替一次性场景）

- 与其用 Gherkin 重复写多个变体场景，不如整理成表格，便于看出覆盖、遗漏或冗余。

## Tables save the day 与 Not all tests can fit in tables

- Max Kanat-Alexander 提到他写过的最复杂的测试，覆盖 Bugzilla 查询表达式语言（20 个运算符、50 个字段），只能以数据结构形式写成；他也表示通常更愿意让 Agent 把测试写成代码，以便用静态分析工具施加规则。
- 输入是结构化数据时，需要更结构化的场景。

## Building on existing traditions（承接已有传统）

- Ward Cunningham 约在 2002 年写出 Fit，直接读取客户 Excel 规格中的测试数据并自动执行。
- Martin Fowler 2004 年发表 Specification by Example，Gojko Adzic 2011 年出版同名书，Cucumber/Gherkin 是其中流行的做法。
- James Shore 后来对这类做法感到失望：客户大多不愿写测试表格，实践也常被交给 QA 事后测试，偏离了促进沟通的初衷。
- 作者认为今天的情况不同：AI 让编写测试运行器变得便宜。
