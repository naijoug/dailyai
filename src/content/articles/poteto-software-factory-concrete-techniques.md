---
title: "Concrete techniques instead of \"software factory\""
title_tr: "用具体技术取代「软件工厂」"
author: "poteto"
handle: "poteto"
source_url: "https://x.com/poteto/status/2130046873268334977"
published: "2026-12-07T21:08:43Z"
lang: "en"
day: "2026-12-08"
item: "x-ai-2026-12-08-1110-6"
---
here's the last thing i'll say about "software factory" - a term that has been so semantically diffused to become a meaningless weasel word. i really hope that this term dies off soon. it was perhaps useful a couple of months ago, but these days i think it's worth being more concrete and to talk about concrete techniques you can use to actually improve outcomes with agents.

> [zh] 关于「软件工厂」，这是我最后一次发言——这个词的语义已经被稀释到变成一个毫无意义的含糊说法。我真心希望它尽快消失。几个月前它或许还有点用，但现在我觉得更值得具体一些，去谈那些真正能改善 Agent 产出的具体技术。

here's a big (not exhaustive) list of things i extracted from my AIE talk you can ask your agents to research for you and explain. the best part is that you as a software engineer can upgrade your craft and learn about these things and implement it yourself in your codebase.

> [zh] 下面是我从 AIE 演讲里提炼的一大份（不完整的）清单，你可以让你的 Agent 去研究并给你讲解。最棒的是，作为软件工程师，你可以借此提升自己的手艺，学会这些东西，并亲手在自己的代码库里实现。

most of these techniques push agent judgment into determinism, leading to more predictable results, and much more token efficiency as your codebase governs itself. and it doesn't lock you into any vendor's proprietary products, since it's code you own yourself.

> [zh] 这些技术大多把 Agent 的判断推向确定性，让结果更可预测；而且代码库会自我约束，token 效率也高得多。它也不会把你锁死在任何厂商的专有产品里，因为这是你自己拥有的代码。

there is a tiny sliver of things that require agent judgment in the form of rules or skills. these need to be eval-ed so you can rigorously confirm if they actually improve outcomes or not. but you can build an eval suite for this yourself easily with any harness, just ask your agent

> [zh] 只有很小一部分事情需要以规则或 Skill 的形式依赖 Agent 判断。这些需要做 eval，这样你才能严格确认它们到底有没有改善结果。不过你可以用任何 Harness 自己轻松搭一套 eval——让你的 Agent 来做就行。

the best "factories" are the ones you build and design yourself with your own code!

> [zh] 最好的「工厂」，是你用自己的代码亲手构建和设计的那个！

---

1. Codebase shape (the right thing is the easy thing)

> [zh] 1. 代码库形态（让正确的做法成为容易的做法）

- Type systems, making illegal states unrepresentable, refinement types
- Refactoring, deep modules, clear module boundaries
- Codemods for repo-wide changes, done with tools that edit the syntax tree instead of find-and-replace
- Deleting dead code and legacy APIs so agents can't copy the wrong pattern

> [zh] - 类型系统、让非法状态无法表示、精化类型
> - 重构、深模块、清晰的模块边界
> - 用 codemod 做全仓库改动，用编辑语法树的工具而不是查找替换
> - 删除死代码和遗留 API，让 Agent 没法照抄错误的模式

2. Static analysis (catches problems before anything runs)

> [zh] 2. 静态分析（在任何东西运行之前发现问题）

- Type checking, custom lint rules, formatters
- Architecture and import-boundary checks, dependency rules
- Dead code and unused-export detection

> [zh] - 类型检查、自定义 lint 规则、格式化工具
> - 架构和导入边界检查、依赖规则
> - 死代码和未使用导出的检测

3. Testing (checks behavior on examples)

> [zh] 3. 测试（用示例检查行为）

- Integration, and end-to-end tests (less unit tests)
- Snapshot/expect and golden tests
- Property-based testing, fuzzing
- Model-based testing, differential testing (comparing two implementations), contract tests
- Mutation testing, which checks whether your tests would actually catch a bug

> [zh] - 集成测试和端到端测试（少写单元测试）
> - 快照/expect 测试和 golden 测试
> - 基于属性的测试、模糊测试
> - 基于模型的测试、差分测试（比较两种实现）、契约测试
> - 变异测试，检查你的测试是否真的能抓到 bug

4. Formal methods (proves behavior on all inputs)

> [zh] 4. 形式化方法（在所有输入上证明行为）

- Model checking with TLA+
- Proof assistants like Lean or Coq
- SMT solvers like Z3, design by contract

> [zh] - 用 TLA+ 做模型检查
> - Lean 或 Coq 这样的证明助手
> - Z3 这样的 SMT 求解器、契约式设计

5. Runtime (checks what actually happens in production)

> [zh] 5. 运行时（检查生产环境里实际发生了什么）

- Runtime verification, assertions, invariants
- Deterministic simulation testing (FoundationDB and Antithesis do this), record and replay
- Observability and tracing, feature flags, canary releases

> [zh] - 运行时验证、断言、不变量
> - 确定性仿真测试（FoundationDB 和 Antithesis 这么做）、录制与回放
> - 可观测性与追踪、功能开关、金丝雀发布

6. The feedback loop (what makes all of the above usable by agents)

> [zh] 6. 反馈循环（让以上一切都能被 Agent 使用的东西）

- CI gates, hermetic and reproducible builds, sandboxed environments
- Fast test loops, evals

> [zh] - CI 门禁、密闭且可复现的构建、沙盒环境
> - 快速的测试循环、eval

7. Agent judgment

> [zh] 7. Agent 判断

- Rules, skills, prompts, and code review, only for things no tool above can decide

> [zh] - 规则、Skill、提示词和代码审查，只用于以上工具都判断不了的事

https://www.youtube.com/watch?v=O_zcc6Xl12g

> [zh] 演讲视频：https://www.youtube.com/watch?v=O_zcc6Xl12g
