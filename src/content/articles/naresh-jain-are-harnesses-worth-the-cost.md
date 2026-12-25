---
title: "Are Harnesses Worth the Cost?"
title_tr: "Harness 值得这个成本吗？"
author: "Naresh Jain (martinfowler.com)"
source_url: "https://martinfowler.com/articles/are-harnesses-worth-the-cost.html"
published: "2026-10-13"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "给编码 Agent 加上行为 harness（架构契约 + 开发过程中的确定性测试反馈）通常被认为能提高一次做对的概率、节省 token。作者用对照实验检验这个假设，结果与预期相反。"
  viewpoints:
    - "对前沿模型 GPT-6 Sol，有无 harness 都是 10 次全部通过 178 项外部验收测试；harness 让 token 用量约为 10.5 倍、耗时近 3 倍、成本约 7 倍，却没有可观察到的验收收益。"
    - "对成本优化模型 GPT-6 Luna，无 harness 时 10 次只成功 3 次，有 harness 时 10 次全部成功；即使加上 harness 开销，Luna 单次成本仍比无 harness 的 Sol 低约 33%。"
    - "作者把 harness 理解为「可执行的注意力」：需求即使写得很明确，也可能在实现过程中失去影响力，传感器报红时把被丢掉的要求重新拉回视野。"
    - "模型能力改变的是传感器何时、多久运行一次，而不是是否需要独立验证关口。"
  solutions:
    - "实验把开发和评估分成两个循环：内循环在开发期间给 harness 组反馈；外循环在 Agent 完成后用 178 项验收测试独立评估，内循环接触不到评估题库。"
    - "成本优化模型结果不稳定时，在整个开发过程中运行行为 harness。"
    - "前沿模型即使一次就能稳定通过，也保留独立验收检查；可以只在最后作为确定性验证关口运行一次，以减少开发期开销。"
    - "投入清晰的规格和示例：检查只能强制执行人写进去的期望，需要和实现一起评审维护，并用人工审查补足覆盖缺口。"
  scope: "样本很小：每个模型 10 组对照，只针对 1 个从零开始的 Java 服务，两个模型都用低推理强度，且 brief 对功能、架构、技术和接口的描述异常详细。成本是按 token 和模型价格估算的 API 等价成本，不含编写和维护契约、示例与 harness 的前期投入，也不含诊断修复失败结果的成本。"
takeaways_en:
  problem: "Adding a behavioral harness (architectural contracts plus deterministic test feedback during development) to a coding agent is commonly assumed to raise first-pass accuracy and save tokens. The author ran a controlled experiment to test this hypothesis and found the opposite."
  viewpoints:
    - "For the frontier model GPT-6 Sol, both harnessed and unharnessed runs passed all 178 external acceptance tests across 10/10 trials; the harness used ~10.5x the tokens, nearly 3x the time, and ~7x the cost with no observable acceptance benefit."
    - "For the cost-optimized model GPT-6 Luna, unharnessed runs succeeded only 3/10 times while harnessed runs succeeded 10/10 times; even with harness overhead, Luna's per-run cost was still ~33% lower than unharnessed Sol."
    - "The author frames a harness as \"executable attention\": even clearly written requirements can lose influence during implementation, and failing sensors pull dropped requirements back into focus."
    - "Model capability changes when and how often sensors should run—not whether an independent verification gate is needed."
  solutions:
    - "Split development and evaluation into two loops: an inner loop provides feedback to the harnessed group during development, while an outer loop independently runs 178 acceptance tests after the agent finishes, with the inner loop having no access to the evaluation suite."
    - "Run a behavioral harness throughout development when using cost-optimized models whose outputs are inconsistent."
    - "Keep independent acceptance checks even for frontier models that reliably pass on the first try; run them once at the end as a deterministic verification gate to cut development-time overhead."
    - "Invest in clear specifications and examples: checks can only enforce expectations humans write down, so they must be reviewed and maintained alongside the implementation, with human review filling coverage gaps."
  scope: "Small sample size: 10 paired runs per model on a single greenfield Java service, both models at low reasoning effort, with an unusually detailed brief covering functionality, architecture, tech stack, and interfaces. Costs are estimated API-equivalent costs from token counts and model pricing, excluding upfront effort to write and maintain contracts, examples, and harnesses, as well as debugging and fixing failed runs."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Are Harnesses Worth the Cost?](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html)（Naresh Jain，martinfowler.com，2026-10-13）。

> [en] Structured reading notes organized by the original sections; all rights belong to the original author. Read the full article: [Are Harnesses Worth the Cost?](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html) (Naresh Jain, martinfowler.com, 2026-10-13).

## 实验结果概览

> [en] Experiment Results Overview

- 作者原本预期行为 harness 能让编码 Agent 更可靠地满足需求、节省 token、避免返工。
- 使用 Codex + GPT-6 Sol（低推理强度）：有无 harness 的 10 次运行都通过了全部 178 项自动验收测试。平均来看，有 harness 用了 11,331,970 个 token、19 分 53 秒、约 2.679 美元；无 harness 用了 1,076,371 个 token、6 分 51 秒、约 0.406 美元。
- 探索性运行中，Claude Sonnet 4.6、Claude Opus 4.6 和 Gemini 3.8 Flash（均为低推理强度）也都能在无辅助的情况下一次完成任务。

> [en]
> - The author originally expected a behavioral harness to help coding agents satisfy requirements more reliably, save tokens, and avoid rework.
> - With Codex + GPT-6 Sol (low reasoning effort), all 10 runs both with and without the harness passed all 178 automated acceptance tests. On average, harnessed runs used 11,331,970 tokens, 19m 53s, and ~$2.679; unharnessed runs used 1,076,371 tokens, 6m 51s, and ~$0.406.
> - In exploratory runs, Claude Sonnet 4.6, Claude Opus 4.6, and Gemini 3.8 Flash (all at low reasoning effort) also completed the task on the first try without assistance.

## Experiment setup（实验设置）

> [en] Experiment setup

- 借用 Birgitta Böckeler 的框架：行为 harness 由 guides 和 sensors 组成。guides 预判 Agent 可能出错的地方，在行动前引导；sensors 在行动后观察结果并给出反馈，帮助自我纠正。
- 两组都从应用 brief 和基线仓库说明开始，在各自独立的私有工作区中进行；harness 组额外获得内循环中的 API 规格、示例和工具。
- 只有服务能成功启动并通过全部 178 项外部验收测试，才算可接受。可靠性指模型在多次运行中稳定产出可接受应用的程度。

> [en]
> - Borrowing Birgitta Böckeler's framework, a behavioral harness consists of guides and sensors: guides anticipate where an agent might go wrong and steer it beforehand, while sensors observe outcomes afterward and provide feedback for self-correction.
> - Both groups started from the same application brief and baseline repo instructions in isolated private workspaces; the harnessed group additionally received API specs, examples, and tools in the inner loop.
> - A run counted as acceptable only if the service started cleanly and passed all 178 external acceptance tests. Reliability measures how consistently a model produces an acceptable app across runs.

## The inner loop 与 Keeping guides and sensors in sync

> [en] The inner loop & Keeping guides and sensors in sync

- 内循环是开发期间给 harness 组的行为反馈；作者还讨论了如何让 guides（事先的引导）和 sensors（事后的反馈）保持一致。

> [en]
> - The inner loop provides behavioral feedback to the harnessed group during development; the author also discusses keeping guides (upfront steering) and sensors (post-action feedback) in sync.

## The outer loop: evaluation harness（外循环：评估 harness）

> [en] The outer loop: evaluation harness

- Agent 完成后，外循环对生成的服务运行 178 项自动验收测试，两组面对相同的评估。

> [en]
> - Once the agent finishes, the outer loop runs 178 automated acceptance tests against the generated service, applying the exact same evaluation to both groups.

## Testing a cost-optimized model（测试成本优化模型）

> [en] Testing a cost-optimized model

- GPT-6 Luna 定位为面向成本敏感、高并发场景的模型。同样的实验：无 harness 成功 3/10，有 harness 成功 10/10。
- 平均数据：有 harness 22,933,648 个 token、35 分钟、约 0.273 美元；无 harness 5,860,736 个 token、15 分 56 秒、约 0.086 美元。
- 作者的解读：harness 并没有让 Luna 获得原本不具备的能力，而是把 3/10 的基线变成了 10/10 的可靠性。

> [en]
> - GPT-6 Luna targets cost-sensitive, high-concurrency workloads. In the same experiment, unharnessed runs succeeded 3/10 times while harnessed runs succeeded 10/10 times.
> - Averages: harnessed runs used 22,933,648 tokens, 35 minutes, and ~$0.273; unharnessed runs used 5,860,736 tokens, 15m 56s, and ~$0.086.
> - The author's takeaway: the harness did not grant Luna capabilities it lacked—it turned a 3/10 baseline into 10/10 reliability.

## What went better than expected（超预期之处）

> [en] What went better than expected

- GPT-6 Sol 仅凭一个 /goal 提示就独立完成，10 次无 harness 运行都在第一次就通过全部功能检查。
- 无 harness 的 Luna 也通过了 94.8% 的功能检查，问题出在细微的边界情况，而不是完全没理解任务。
- 异步 202 流程端到端成立：Agent 接好了监控端点、跟踪待处理请求、用原幂等键重试下游创建，并在轮询 URL 上给出最终结果。
- Kafka 发布与搜索事务绑定：被接受的应用会等 Kafka 确认后再响应，并把发布失败或超时转成 503。
- 边界校验普遍具有防御性：既校验入站 payload，也校验下游响应结构和业务约束。

> [en]
> - GPT-6 Sol completed the task autonomously from a single `/goal` prompt, with all 10 unharnessed runs passing every functional check on the first try.
> - Unharnessed Luna still passed 94.8% of functional checks; failures were subtle edge cases rather than a fundamental misunderstanding of the task.
> - The async 202 flow worked end to end: agents wired up the monitor endpoint, tracked pending requests, retried downstream creation with the original idempotency key, and exposed final results at the polling URL.
> - Kafka publishing was tied to the search transaction: accepted apps waited for Kafka confirmation before responding and translated publish failures or timeouts into 503 responses.
> - Boundary validation was generally defensive, checking both inbound payloads and downstream response schemas and business constraints.

## Where unharnessed runs slipped up（无 harness 运行在哪里失手）

> [en] Where unharnessed runs slipped up

- 失败的应用没有语法错误，也没有根本误解 brief，每个都至少通过了 178 项检查中的 144 项。失败集中在延迟创建流程和少量协议细节，也就是协议边界、弹性路径和集成接缝。
- 延迟创建在超时边界出错：下游创建超过超时时间时，BFF 应返回带监控链接的 202、后台重试并最终给出下游的 201；实际有 4 个返回 503、2 个返回 400、1 个返回 429。
- 缺少监控链接引发连带失败：7 次运行中，错误的超时响应意味着没有返回监控 URL，后续评估检查因此失败。
- Kafka 消息送达了，但不符合契约：3 次运行中消息都到达了，却因多余的 __TypeId__ 头或把可选字段序列化为 "categories": null 而被拒绝。
- 错误响应不符合精确的 HTTP 契约：brief 明确要求对这类无效请求返回 400，返回 415 被判为违约；也有无效请求落到通用 500 处理。
- 配置名在集成接缝处不一致：生成的客户端读取 ORDER_API_API_KEY，而启动时提供的是 ORDER_API_KEY。harness 组可以通过契约驱动的依赖 mock 和配置检查，在部署前验证这些环境变量。

> [en]
> - Failing apps had no syntax errors and did not fundamentally misunderstand the brief—each passed at least 144 of the 178 checks. Failures clustered around delayed creation flows and narrow protocol details: protocol boundaries, resilience paths, and integration seams.
> - Delayed creation broke at the timeout boundary: when downstream creation timed out, the BFF was supposed to return 202 with a monitor link, retry in the background, and eventually surface the downstream 201; instead, 4 runs returned 503, 2 returned 400, and 1 returned 429.
> - Missing monitor links caused cascading failures: in 7 runs, wrong timeout responses meant no monitor URL was returned, causing downstream evaluation checks to fail.
> - Kafka messages arrived but violated the contract: in 3 runs, messages were delivered but rejected due to an extra `__TypeId__` header or serializing an optional field as `"categories": null`.
> - Error responses missed the exact HTTP contract: the brief specified 400 for certain invalid requests, so returning 415 was flagged as a violation, and some invalid requests fell through to a generic 500 handler.
> - Config names mismatched at integration seams: generated clients read `ORDER_API_API_KEY`, while startup supplied `ORDER_API_KEY`. The harnessed group caught these environment variables pre-deployment via contract-driven dependency mocks and config checks.

## The harness as executable attention（作为可执行注意力的 harness）

> [en] The harness as executable attention

- 这些失败涉及的行为在需求里都写明了。作者把「代码遗漏或没有完整实现已给出的要求」称为注意力失误，并认为 harness 起到了外部记忆和注意力辅助的作用。
- 作者也说明，实验没有确定造成这种失误的原因。

> [en]
> - Every failed behavior was explicitly written in the requirements. The author calls omitting or incompletely implementing stated requirements an "attention lapse" and views the harness as external memory and an attention aid.
> - The author also notes that the experiment did not establish the underlying cause of these lapses.

## The economics of consistent outcomes（稳定结果的经济账）

> [en] The economics of consistent outcomes

- 在样本中，有 harness 的 Luna 平均约 0.273 美元，无 harness 的 Sol 约 0.406 美元，两者都是 10/10。
- 这些数字只计算自主生成的成本和机器时间。作者提出另一种比较：只在最终验证关口把 sensors 提供给 Agent，这样既保留独立验收，又能在首次实现通过时把开销降到最低，但这一点没有测量。

> [en]
> - In this sample, harnessed Luna averaged ~$0.273 versus ~$0.406 for unharnessed Sol, with both achieving 10/10 reliability.
> - These figures only count autonomous generation cost and machine time. The author suggests another option—exposing sensors to the agent only at a final verification gate, keeping independent acceptance while minimizing overhead when the first implementation passes—though this was not measured.

## The boundaries 与 What this means in practice

> [en] The boundaries & What this means in practice

- 不宜把这些具体数字外推到遗留代码修改、其他语言、其他推理设置或模糊不完整的需求。harness 同时加入了 guides 和 sensors，实验无法区分各自的贡献。
- 实践建议：成本优化模型不稳定时，全程运行行为 harness；前沿模型保留独立验收检查，可以作为最终关口运行一次；投入清晰的规格和示例。

> [en]
> - These specific numbers should not be extrapolated to legacy codebases, other languages, different reasoning settings, or ambiguous, incomplete requirements. Because the harness added guides and sensors together, the experiment cannot separate their individual contributions.
> - Practical advice: run a behavioral harness throughout development when cost-optimized models are inconsistent; keep independent acceptance checks for frontier models, potentially as a single final gate; and invest in clear specifications and examples.

## Conclusion（结论）

> [en] Conclusion

- 作者最初的假设过于笼统：行为 harness 并不是对每个模型、每个任务都自动划算。
- 修正后的假设：模型能力改变的不是是否需要独立 sensors，而是它们何时运行。
- 团队选择模型时，单位经济性、延迟预算、数据隐私和能否本地部署往往比原始基准智能更重要；如果 harness 能让更便宜、更轻的模型稳定交付，就很有吸引力。

> [en]
> - The author's initial hypothesis was too broad: a behavioral harness does not automatically pay off for every model and every task.
> - Revised hypothesis: model capability does not change whether independent sensors are needed—it changes when they should run.
> - When teams choose models, unit economics, latency budgets, data privacy, and local deployability often matter more than raw benchmark intelligence; if a harness lets a cheaper, lighter model deliver reliably, that becomes compelling.
