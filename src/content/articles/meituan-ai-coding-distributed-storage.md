---
title: "如何在“不能出错”的系统里使用 AI Coding？分布式存储实践与边界"
title_tr: "How to Use AI Coding in Systems That Cannot Fail: Practice and Boundaries in Distributed Storage"
author: "美团技术团队"
source_url: "https://tech.meituan.com/2026/10/29/AI-Coding-IN-Distributed-Storage-System.html"
published: "2026-10-29"
lang: "zh"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "AI Coding 让同样的人力在一个版本里交付更多功能、改动更多代码，即使 AI 写的代码千行缺陷率和人持平，累计引入的缺陷绝对数量也会上升。分布式存储代码规模大、模块关系复杂，涉及一致性、并发、持久化、故障恢复和性能，对缺陷容忍度极低。美团存储团队结合 AI 评审、AI Debug 和 AI 自动化的实践，讨论怎样一边用 AI 提速，一边守住稳定性与数据正确性。"
  viewpoints:
    - "AI Coding 的目标不能只是更快地写代码，提速的同时，代码质量和验证充分性要比常规研发要求得更高。"
    - "AI 评审是有益补充，但不能替代人对设计背景的判断；AI 的误判多数是因为看不到代码之外的运维流程、设计决策和团队约定。"
    - "AI Debug 能加速定位，但不能直接作为根因结论；AI 适合当假设生成器和验证助手。"
    - "AI 把瓶颈从「写」移到了「验证」；AI 的错误不在代码里，而在代码之外。"
    - "流畅不是证据，一致不是正确，变绿不是解决。"
  solutions:
    - "让评审结论可执行：静态评审找候选，构建与单测判真伪，贴近运行时的集成测试看已有保护下是否仍可达，运行时日志看线上是否发生。实验中对一个项目全仓评审的 117 个疑似问题逐条写 gtest 验证，36 条被测试确认、3 条被证伪、41 条只能靠源码确认、37 条未验证。"
    - "评审建议：结论按证据等级分四档输出；「无问题」要列出已检查的路径；审的是 checkout 出来的代码而不是 PR 网页；上下文只给稳定的不变式而不是全部文档；不要用多 Agent 投票代替正确性判断；要求 AI 声明执行过程是否降级。"
    - "Debug 建议：快速汇总分散线索，并行提出可验证的候选，把局部机制推导成走真实入口的实验，根据新证据持续缩小问题空间；警惕输入不完整却给出完整结论、把单点事实当成因果位置、把缓解效果当成根因。"
    - "自动化建议：先明确目标、边界和验收标准；先比较候选方向再深入验证并设置停止条件；怀疑基础组件之前先检查自己的使用方式；保留对原有行为的验证；把执行过程沉淀为可复现、可审查的交付物。"
    - "可复用的方法论：验证能力要跟上生成速度；证据分级，结论必须可证伪；把领域知识显式化但只沉淀稳定的部分；建立分层授权，只读分析、受控修改、受控执行、人工决策逐级放开。"
  scope: "面向分布式存储这类复杂度高、容错低的系统，作者希望对其他类似系统落地 AI Coding 也有参考价值。部分实验只是单个样本。"
takeaways_en:
  problem: "AI coding lets the same headcount ship more features and change more code per release; even if AI-written code matches human defect density per thousand lines, the absolute number of defects introduced still rises. Distributed storage codebases are massive and tightly interconnected—spanning consistency, concurrency, persistence, fault recovery, and performance—with near-zero tolerance for defects. Drawing on Meituan's storage team's experience with AI code review, AI debugging, and AI automation, this article examines how to accelerate with AI while safeguarding stability and data correctness."
  viewpoints:
    - "The goal of AI coding cannot simply be writing code faster; as speed increases, the bar for code quality and verification rigor must rise higher than in conventional development."
    - "AI code review is a useful complement, not a replacement for human judgment on design context; most AI false positives happen because it cannot see operational procedures, design decisions, and team conventions outside the code."
    - "AI debugging speeds up localization, but its output cannot be taken directly as a root-cause conclusion; AI works best as a hypothesis generator and verification assistant."
    - "AI shifts the bottleneck from \"writing\" to \"verification\"; AI's mistakes live outside the code rather than inside it."
    - "Fluency is not evidence, consensus is not correctness, and green tests do not mean solved."
  solutions:
    - "Make review findings executable: static review surfaces candidates, builds and unit tests separate true positives from false ones, runtime-faithful integration tests check reachability under existing guards, and production logs show whether issues actually occur online. In one full-repo review experiment, writing gtest cases for 117 suspected issues confirmed 36 via tests, refuted 3, confirmed 41 via source-code tracing only, and left 37 unverified."
    - "Review practices: classify conclusions into four evidence tiers; require \"no issue\" verdicts to list inspected paths; review checked-out code rather than PR web diffs; provide stable invariants instead of dumping all docs; never use multi-agent voting as a proxy for correctness; require AI to declare any execution degradation."
    - "Debugging practices: rapidly synthesize scattered clues, propose verifiable hypotheses in parallel, turn local mechanisms into end-to-end experiments through real entry points, and iteratively narrow the search space with new evidence; guard against confident conclusions from incomplete inputs, mistaking a single-point fact for the causal origin, and confusing mitigation with root cause."
    - "Automation practices: define goals, boundaries, and acceptance criteria upfront; compare candidate directions before going deep and set stopping conditions; check your own usage before blaming foundational components; keep verification of existing behavior intact; turn runs into reproducible, reviewable artifacts."
    - "Reusable methodology: verification capacity must keep pace with generation speed; tier evidence and require falsifiable conclusions; make domain knowledge explicit while codifying only stable invariants; establish layered authorization—gradually opening read-only analysis, controlled edits, controlled execution, and human decisions."
  scope: "Aimed at high-complexity, low-fault-tolerance systems such as distributed storage, with lessons intended to transfer to similar domains. Some experiments represent single samples."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[如何在“不能出错”的系统里使用 AI Coding？分布式存储实践与边界](https://tech.meituan.com/2026/10/29/AI-Coding-IN-Distributed-Storage-System.html)（美团技术团队，2026-10-29）。

> [en] Reading notes organized in the original section order. All rights belong to the original author. Read the full article: [How to Use AI Coding in Systems That Cannot Fail: Practice and Boundaries in Distributed Storage](https://tech.meituan.com/2026/10/29/AI-Coding-IN-Distributed-Storage-System.html) (Meituan Tech Team, 2026-10-29).

## 1. 背景：为什么分布式存储需要更审慎地使用 AI Coding

> [en] 1. Background: Why Distributed Storage Demands Extra Caution with AI Coding

- AI Coding 已用于功能开发、测试生成、脚本编写和问题排查，效率上去了，质量上的账也要重新算：一个版本改动的代码更多，累计引入的缺陷绝对数量会上升。
- 分布式存储把问题放大：一处局部改动平时可能正常，等到节点重启、磁盘异常、网络抖动或高并发时才暴露；出问题会影响上层业务的数据可用性和系统稳定性。
- 光让 AI 生成代码不够，AI 评审、AI 测试与验证、AI Debug 和受控自动化也要一起建起来。

> [en]
> - AI coding is already used for feature development, test generation, scripting, and troubleshooting—lifting velocity, which forces a recalculation of quality risk: more changed code per release increases the absolute count of introduced defects.
> - Distributed storage amplifies these risks: a local change may look fine in normal operation and surface only during node restarts, disk faults, network jitter, or high concurrency—threatening data availability and stability for upstream services.
> - Letting AI generate code alone isn't enough; AI review, AI testing and verification, AI debugging, and controlled automation must be built alongside it.

## 2. AI 评审（Code Review）：有益补充，但不能替代人对设计背景的判断

> [en] 2. AI Code Review: A Useful Complement, Not a Substitute for Design-Context Judgment

### 2.1 AI 评审擅长的地方

> [en] 2.1 Where AI Code Review Excels

- 能注意到跨文件一致性：构建宏在三处调用点仍用旧名字，而 CMake 迁移后旧名字再也没被赋值，单看任何一个文件都挑不出毛病。
- 能构造可执行证据：指出缺少边界检查后，构造声明 1 GiB、实际包体只有 5 字节的畸形包，打到真实解码入口抓出崩溃。
- 会承认自己证明不了的部分：疑似并发竞态只靠走读找到可疑路径，明确说明需要 ThreadSanitizer，标为「未验证」。
- 对一些常见竞态识别率高，可固化成固定检查项。
- 不会漏掉 PR 中被删掉的代码，例如重构时删掉了成功后清理本地缓存的逻辑。
- 会结合存量代码评审增量改动，把「原本就有、这次已顺手修掉」的问题单独列出。
- 不局限于代码层面：三个仓库的构建文件互相用 feature 分支名引用，属于合并编排层面的问题。

> [en]
> - Spotting cross-file consistency issues: catching three call sites still referencing an old build macro name that was never assigned after a CMake migration—a bug invisible when reading any single file in isolation.
> - Constructing executable proof: after flagging a missing bounds check, crafting a malformed packet declaring 1 GiB with only 5 bytes of payload and hitting the real decode entry point to trigger a crash.
> - Admitting what it cannot prove: identifying a suspicious concurrency path through code reading while explicitly noting that ThreadSanitizer is required and marking it "unverified."
> - High detection rates on common race patterns that can be codified into recurring checklists.
> - Catching deleted code in PRs, such as a refactor accidentally removing local-cache cleanup on success.
> - Reviewing incremental changes against existing code and separately noting pre-existing issues that were opportunistically fixed.
> - Looking beyond source code: flagging three repositories whose build files referenced each other by feature branch names—a merge-orchestration hazard.

### 2.2 AI 评审容易出错的地方

> [en] 2.2 Where AI Code Review Goes Wrong

- 代码可达不等于运维可达：被标成风险的过期 epoch 路径，人工复核认为周围系统不会产生走到该分支的输入。
- 把有意为之当成缺陷：生产环境直接调用 abort() 的一致性检查被建议改成记录日志，但存储系统正确性高于可用性，宁可 abort 也不能产生难处理的脏数据。
- AI 附带的修复建议本身也需要评审：针对 32 位溢出的校验，因 get_size() 返回 int，size 落在特定区间会被截断成负数，校验会静默失效。
- 廉价的「请确认」条目挤占真正的信号，这些条目的依据往往是团队压测得出的历史数据。
- 问题定级失真，同类问题这次标最高级、下次标不重要，导致只能全部审一遍。
- 把注释、头文件断言和设计文档当作证据：同一框架下两份评审结论相反，区别在于有没有验证这些「说明」本身。

> [en]
> - Code reachability does not equal operational reachability: a stale-epoch branch flagged as risky turned out on human review to have no surrounding system capable of producing inputs that reach it.
> - Treating intentional design as a bug: suggesting that a production consistency check calling abort() be downgraded to logging, overlooking that storage systems prioritize correctness over availability and would rather abort than corrupt data.
> - Suggested fixes themselves need review: a proposed 32-bit overflow check relied on get_size() returning an int, silently truncating certain ranges to negative values and invalidating the check.
> - Low-effort "please verify" comments drown out real signal, often questioning thresholds grounded in historical team load tests.
> - Inconsistent severity grading—marking similar issues critical one time and minor the next—forcing humans to inspect everything anyway.
> - Treating comments, header assertions, and design docs as proof: two reviews under the same framework reached opposite verdicts depending on whether they verified those claims against actual code.

### 2.3 让评审结论可执行：构建测试、集成测试与运行时日志

> [en] 2.3 Making Review Findings Executable: Build Tests, Integration Tests, and Runtime Logs

- 构建与单测：把推理变成红绿。对 117 个疑似问题逐条写 gtest，master 上失败即视为确认；结果 36 条确认、3 条被证伪、41 条只能靠源码确认、37 条未验证。变红的测试集中在输入触发 abort、错误被吞掉后仍报成功、解码越界。边界是竞态和时序需要 sanitizer 或调度控制；变红也证明不了线上会产生该输入。还发现测试报告硬编码 failures="0"，所以要让 AI 自己构建、看原始输出。
- 贴近运行时的集成测试：主要价值是降误报。可以让已有保护参与验证，例如一条在删除窗口切主的集成测试证明所谓「切主丢数据」是安全的；也可以裁决两次 AI 评审意见相反的问题。fake/mock 的边界就是验证的边界，fake 要走真实入口、用生产配置，并写明替换了什么。
- 运行时日志：把一台存储节点 11 天的 WARN 日志（67.8 万行、34 个调用点）交给 AI 映射回源码，找到 5 个缺陷，人工确认全部属实。日志能发现静态审查不会怀疑的问题、证伪错误假设、让定级有依据。局限是只覆盖执行过的路径，行号可能与部署版本不符。
- 小结：静态评审找候选，测试判真伪，日志看现实中有没有发生，四层证据互相补充。

> [en]
> - Builds and unit tests: turning reasoning into pass/fail. Writing gtest cases for 117 suspected issues—treating failures on master as confirmed—yielded 36 test-confirmed, 3 refuted, 41 source-confirmed only, and 37 unverified. Failing tests clustered around inputs triggering abort, swallowed errors reporting success, and out-of-bounds decoding. Limits: races and timing require sanitizers or schedule control, and a failing test still doesn't prove production sends that input. The team even found a test report hardcoding failures="0", proving AI must build and inspect raw output itself.
> - Runtime-faithful integration tests: primary value is cutting false positives by letting real guards participate—for instance, an integration test switching primaries during a deletion window proved a suspected "failover data loss" was safe, and resolved conflicting AI reviews. The boundary of fakes/mocks is the boundary of verification: fakes should hit real entry points, use production configs, and explicitly document what was substituted.
> - Runtime logs: feeding 11 days of WARN logs from one storage node (678K lines across 34 call sites) to AI to map back to source uncovered 5 real bugs, all confirmed by humans. Logs catch issues static review never suspects, refute false hypotheses, and anchor severity—limited only to executed paths and potential line-number drift from deployed builds.
> - Takeaway: static review surfaces candidates, tests separate true from false, and logs check what happens in reality—four complementary layers of evidence.

### 2.4 使用 AI 评审的建议

> [en] 2.4 Recommendations for Using AI Code Review

- 结论按证据等级分四档：测试确认、测试证伪、源码追踪确认、未验证；「未验证」条目汇总起来就是测试基础设施的待办清单。
- 「无问题」的结论要列出已检查的路径，因为「无问题」会让后续排查停下，是评审里代价最高的一句话。
- 审的是 checkout 出来的代码，不是 PR 网页；一个 PR 的网页 diff 只显示了约 2% 的真实改动，评审前先用三方 diff 核验评审对象。
- 对类型或边界类修复建议，采纳前把调用链上的类型列全。
- 上下文给稳定的不变式，而不是全部文档：过时的项目文档和历史知识库曾把 AI 带偏。每轮评审后要补的是「哪些上下文缺失让 AI 理解错了」。
- 不要用多 Agent 投票代替正确性判断：多个 Agent 读同一份 diff，盲区共享，会在同一个地方错得一致。
- 要求 AI 声明执行过程是否降级，例如前置索引失败后降级为 grep，正确率会明显下降。

> [en]
> - Classify findings into four evidence tiers: test-confirmed, test-refuted, source-trace-confirmed, and unverified; aggregating "unverified" items doubles as a backlog for test infrastructure.
> - Require "no issue" conclusions to list inspected paths, since "looks good" stops further investigation and is the most expensive sentence in a review.
> - Review checked-out code rather than the PR web view: one PR's web diff showed only ~2% of actual changes, so verify the target with a three-way diff before reviewing.
> - Before accepting type or boundary fixes, list every type along the entire call chain.
> - Feed stable invariants instead of full docs: stale project docs and legacy wikis have misled AI. After each review round, capture specifically which missing context caused a misunderstanding.
> - Never substitute multi-agent voting for correctness checks: multiple agents reading the same diff share the same blind spots and fail in unison.
> - Require AI to declare execution degradations—such as falling back from a code index to grep—which noticeably lowers accuracy.

## 3. AI Debug：加速定位，但不能直接作为根因结论

> [en] 3. AI Debugging: Accelerating Localization Without Jumping to Root Cause

- AI 能把日志、监控、调用栈、代码和配置关联起来，提出候选，生成诊断脚本、最小复现和对照实验。
- 但 AI 容易找到一条「能解释现象」的代码路径，却没有证明线上走过这条路径，也没有排除别的原因。它负责扩大搜索范围、压缩排查空间、执行可控验证，人负责补充系统语义、判断证据强度、确认根因和审查修复。

> [en]
> - AI excels at correlating logs, metrics, stack traces, code, and configs to propose candidates and generate diagnostic scripts, minimal repros, and controlled experiments.
> - Yet AI readily finds a code path that "explains the symptom" without proving production actually executed it or ruling out alternatives. AI widens the search, narrows the problem space, and runs controlled checks; humans supply system semantics, weigh evidence strength, confirm root cause, and review fixes.

### 3.1 AI Debug 擅长的地方

> [en] 3.1 Where AI Debugging Excels

- 快速汇总分散线索：创建成功后操作失败、稍后重试恢复，AI 串联三个仓库，人工补充证据后收敛到创建前缓存了「资源不存在」且未及时更新。
- 并行提出可被验证的候选，并给每个候选列出必要条件和缺失证据；候选集合用于决定下一步查什么。
- 把局部机制推导成可执行实验：空格丢失问题最初归因服务端，完整链路对照发现客户端先按带空格的内容计算签名，发送前又删除空格。
- 根据新证据持续缩小问题空间，指标没回到基线就接着查。

> [en]
> - Rapidly synthesizing scattered clues: when operations failed right after creation and succeeded on retry, AI traced across three repositories and—with human-supplied evidence—converged on a stale "resource not found" negative cache populated before creation.
> - Proposing verifiable candidates in parallel, each with necessary conditions and missing evidence, to guide what to check next.
> - Turning local mechanisms into executable experiments: a missing-space bug initially blamed on the server was traced via an end-to-end comparison to the client signing content with spaces and then stripping them before sending.
> - Continuously shrinking the search space as new evidence arrives, refusing to stop until metrics return to baseline.

### 3.2 AI Debug 容易出错的地方

> [en] 3.2 Where AI Debugging Goes Wrong

- 输入不完整却给出完整而确定的结论：要让它列出依赖的假设和缺失信息。例：局部查询漏查被推断为编号可能重复，但编号由统一分配器保证唯一；并行测试失败最初归因名称碰撞，实际是一个测试清理时删掉了另一个测试的资源。
- 把单点事实当成因果位置：单点实验证明组件有某种行为，证明不了异常最早出在这里。
- 把相关因素、缓解效果和根因混在一起：缓存刷新让请求恢复，但缺陷仍在。
- 静态可达或测试绿色，被误当成线上已发生。

> [en]
> - Producing complete, confident conclusions from incomplete inputs: require AI to list its assumptions and missing data. Examples: a partial lookup miss was blamed on duplicate IDs even though a central allocator guarantees uniqueness; a parallel test failure blamed on name collision was actually caused by one test's cleanup deleting another test's resource.
> - Confusing a single-point fact with the causal origin: a local experiment proves a component exhibits a behavior, not that the anomaly originated there.
> - Conflating correlates, mitigations, and root causes: flushing a cache restored requests while leaving the underlying defect intact.
> - Mistaking static reachability or green tests for proof of production behavior.

## 4. AI 自动化：擅长可验证任务，但关键操作必须受控

> [en] 4. AI Automation: Strong on Verifiable Tasks, Strict Controls on Critical Operations

- 原文分别讨论 AI 自动化擅长和容易出错的地方，并给出使用建议。

> [en]
> - The original post examines where AI automation excels and where it fails before offering practical guidelines.

### 4.3 使用 AI 自动化的建议

> [en] 4.3 Recommendations for Using AI Automation

- 先明确目标、边界和验收标准，再让 AI 连续执行；改公共配置、删除数据、发布上线等关键操作始终由人确认。
- 先比较候选方向，再深入验证，给排查分支设置停止条件；连续几次没有新证据就回到候选集合。
- 怀疑基础组件之前，先检查编译宏、头文件和库的版本、链接顺序、接口签名、运行目录和测试初始化。
- 保留对原有行为的验证，旧构建留作对照；根因修复、临时绕过和未验证事项分开记录。
- 把执行过程沉淀为可复现、可审查的交付物；人工 Review 也要看自动化脚本的操作范围，以及结论有没有超出证据。

> [en]
> - Define goals, boundaries, and acceptance criteria before letting AI run continuously; keep human confirmation mandatory for shared config changes, data deletion, and production rollouts.
> - Compare candidate directions before digging deep and set stopping conditions on investigation branches; return to the candidate list after consecutive attempts yield no new evidence.
> - Before suspecting foundational components, check compiler macros, header and library versions, link order, interface signatures, working directory, and test initialization.
> - Preserve verification of legacy behavior and keep old builds as baselines; track root-cause fixes, temporary workarounds, and unverified items separately.
> - Persist execution traces as reproducible, reviewable deliverables; human reviews must check the blast radius of automation scripts and whether conclusions overreach the evidence.

## 5. 可复用的方法论

> [en] 5. Reusable Methodology

- 验证能力要跟上生成速度。
- 证据要分级，每个结论必须能被证伪。
- 测试变绿不等于问题解决：改断言、引入替身、跳过用例都会改变验证范围，要审查测试为什么通过，并确认修复解决的是一类问题。
- 把领域知识显式化，但只沉淀稳定的部分，并和代码一起维护。
- 建立分层授权：只读分析、受控修改、受控执行、人工决策逐级放开；根因认定、修复采纳和关键操作由人把关。

> [en]
> - Verification capacity must keep pace with code-generation speed.
> - Tier evidence, and require every conclusion to be falsifiable.
> - Green tests do not equal a solved problem: editing assertions, introducing test doubles, or skipping cases all alter verification scope—inspect why tests pass and verify the fix addresses the entire class of issue.
> - Make domain knowledge explicit, but codify only stable parts and maintain them alongside the code.
> - Establish layered authorization—gradually unlocking read-only analysis, controlled edits, controlled execution, and human decisions—with humans owning root-cause verdicts, fix adoption, and critical operations.

## 6. 结语

> [en] 6. Closing Thoughts

- 三个判断：AI 把瓶颈从「写」移到了「验证」；AI 的错误不在代码里，而在代码之外，被推翻的结论几乎都是代码里走得通、现实中走不到；流畅不是证据，一致不是正确，变绿不是解决。
- 结论不是「谨慎使用 AI」，而是 AI 负责扩大搜索空间、加速迭代验证，人负责系统语义和最终判断，边界靠能在实际场景中复现的证据划定。

> [en]
> - Three conclusions: AI shifts the bottleneck from "writing" to "verification"; AI's mistakes lie outside the code—overturned findings almost always trace valid code paths that never occur in reality; fluency is not evidence, consensus is not correctness, and green tests do not mean solved.
> - The takeaway is not "be hesitant with AI," but a clear division of labor: AI expands the search space and accelerates iterative verification, humans own system semantics and final judgment, and boundaries are drawn by evidence reproducible in real scenarios.
