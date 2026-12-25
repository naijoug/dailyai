---
title: "给 Coding Agent 建一座试验场"
title_tr: "Building a Test Ground for Coding Agents"
author: "MiniMax Code 团队"
source_url: "https://code.minimax.cn/docs/techblog/coding-agent-eval"
published: "2026-09-22"
lang: "zh"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "改完 Harness，怎么知道它真的变好了？换了 checkpoint 格式后几个长任务看起来更少忘事，但可能只是任务碰巧简单、模型服务刚好稳定，或者压缩省下的 token 又被重复读文件花了回去。MiniMax Code 工程手记（二）讨论一道评测题怎样准备、Agent 怎样运行、结果由谁验收，以及最后怎样比较两个版本。"
  viewpoints:
    - "一道评测题要把指令、初始环境、允许的操作、预算和验收程序放进任务包；只留一个仓库 commit 往往对不上完整的运行条件。"
    - "执行正常结束不等于代码改对了；测试全绿也要看是谁改的测试。"
    - "分数之外要留下可复查的记录，评分器改了也应能拿旧产物重新验收。"
    - "一直盯着同一批题改 Harness，分数上涨未必代表新任务做得更好。"
  solutions:
    - "任务包记录指令、初始状态（仓库 commit、环境镜像 digest、fixture 摘要、网络策略）、资源、预算和验收要求（评分器版本、必需检查、受保护路径）。入库前先检查未修复版本确实失败、参考修复能稳定通过，并在干净环境重跑。"
    - "Runner 为每个 trial 准备独立运行环境、数据目录和产物目录，状态变化落盘；执行结束后先停止后台进程和文件写入，冻结产物再交给评分器。隔离范围要覆盖记忆、端口、插件配置和外部数据库；保留 Agent 任务时限加 Runner 看门狗两层超时，准备、运行、验收分别计时。"
    - "用真实的 MiniMax Code 跑任务：适配器只负责启动、读输出、停止和收集产物，工具调度、压缩和重试仍交给产品本身，通过 mcode exec 的 stream-json 输出校验事件版本、身份和顺序。"
    - "验收由宿主检查受保护文件、文件类型和修改范围，再把候选变更放进干净的验收环境；行为测试、回归和完整性检查分别给出结果，删掉测试换来的通过不能被其他项抵消。评分器写完后，要用完全不改代码、删除测试、伪造输出、利用文件链接绕过保护路径等坏答案测试它。"
    - "以压缩改动为例分两层实验：局部实验从压缩前保存的共同状态分叉，恢复的状态不能只有 messages；端到端实验从任务起点按实际部署策略运行。没触发压缩的运行也属于端到端结果，事后只挑发生过压缩的任务会有选择偏差。"
    - "记录运行清单、轨迹和产物；重新评分给出新的 grade revision，不覆盖旧分数。用量缺失保留为未知，已知费用记作下界。失败分类要提前约定，并同时报告基础设施错误率和任务覆盖率。"
    - "比较两个版本时对齐任务、模型配置和预算，同一时间窗口随机交错运行；先算每道任务的通过比例再比较差值，按任务做配对 cluster bootstrap。特别看候选新引入的失败，接受门槛在开跑前写下来。"
    - "开发集、验证集和留出集按仓库、问题家族或时间段切分；昂贵评测不必每个 PR 全跑，按改动触发相关行为评测。"
  scope: "作者说明，文中的任务协议、外部 Runner 和分叉实验是设计方案；本文没有运行在线模型对照实验，也不报告性能提升。"
takeaways_en:
  problem: "After modifying an agent harness, how do you know it actually improved? A new checkpoint format may make a few long tasks seem less forgetful, yet those tasks might simply have been easier, the model service unusually stable, or tokens saved by compaction burned right back re-reading files. MiniMax Code Engineering Notes (Part 2) examines how an eval task is packaged, how agents are run, who verifies results, and how two versions are rigorously compared."
  viewpoints:
    - "An eval task must package instructions, initial environment, allowed operations, budgets, and verification logic together; pinning only a repo commit rarely reproduces the full runtime conditions."
    - "A clean exit does not mean the code fix is right, and all-green tests still require checking who edited the tests."
    - "Beyond scores, preserve auditable artifacts so a revised grader can re-score old outputs without re-running."
    - "Iterating on a harness while staring at the same fixed benchmark means rising scores may not generalize to new tasks."
  solutions:
    - "Task packages specify instructions, initial state (repo commit, image digest, fixture checksums, network policy), resources, budgets, and acceptance rules (grader version, required checks, protected paths). Before admission, confirm the unpatched version fails, the reference fix passes reliably, and both reproduce in a clean environment."
    - "The Runner provisions an isolated runtime, data directory, and artifact directory per trial, persisting state transitions to disk; after execution it halts background processes and writes, freezing artifacts before grading. Isolation must cover memory, ports, plugin configs, and external databases; keep two timeout layers (agent deadline plus Runner watchdog) and time setup, run, and grading separately."
    - "Run tasks with the real MiniMax Code binary: the adapter handles only launch, output reading, shutdown, and artifact collection—leaving tool scheduling, compaction, and retries to the product itself while validating event versions, identities, and ordering via mcode exec's stream-json output."
    - "Verification starts on the host checking protected files, file types, and edit scope, then replays allowed changes in a clean verifier environment; behavioral tests, regressions, and integrity checks report separately so deleting tests can never be offset by other passes. Test every new grader against adversarial bad answers: no-op edits, deleted tests, faked outputs, and symlink escapes around protected paths."
    - "Evaluate compaction changes at two levels: local forked experiments branch from a shared pre-compaction snapshot (restoring more than just messages), while end-to-end experiments run from task start under real deployment policies—keeping runs that never triggered compaction in the end-to-end sample to avoid selection bias."
    - "Record run manifests, trajectories, and artifacts; re-grading creates a new grade revision without overwriting prior scores. Leave missing usage as unknown, record known costs as lower bounds, define failure taxonomies upfront, and report both infrastructure error rate and task coverage."
    - "Compare two versions by aligning tasks, model configs, and budgets, running randomly interleaved within the same time window; compute per-task pass rates before taking differences and run paired cluster bootstrap by task. Scrutinize newly introduced regressions and write down acceptance thresholds before launching."
    - "Split dev, validation, and holdout sets by repository, problem family, or time period; avoid running expensive suites on every PR—trigger relevant behavioral evals based on what changed."
  scope: "The authors clarify that the task protocol, external Runner, and forked experiments described here are design proposals; the post does not run live model A/B experiments or report benchmark gains."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[给 Coding Agent 建一座试验场](https://code.minimax.cn/docs/techblog/coding-agent-eval)（MiniMax Code 团队，2026-09-22，日期取自 MiniMax Code 研究列表页）。

> [en] Reading notes organized in the original section order. All rights belong to the original author. Read the full article: [Building a Test Ground for Coding Agents](https://code.minimax.cn/docs/techblog/coding-agent-eval) (MiniMax Code Team, 2026-09-22, date from the MiniMax Code research listing page).

## 01　一道评测题，得带上环境和验收方法

> [en] 01 An Eval Task Must Include Its Environment and Verification Method

- 以「修复解析器的边界问题，保留旧 API，不许改测试」为例，把这句话写进 prompt 还不够：仓库在哪个 commit、依赖是否装好、能否联网、是否从上一次运行残留的状态开始，都会影响结果。
- 任务包包含指令、初始环境、允许的操作、预算和验收程序。模型、Harness 和评分器的版本各自记录。原文给出了一份评测层协议示例，并说明它不是 mcode 的配置格式，示例预算需要用任务校准。
- Agent 可以看到需求、代码和公开测试；参考修复、隐藏测试及评分程序留在评测侧，挂载环境时要分开。
- 资源限制要真的生效，最终采用的限制要记下来。
- 任务入库前，先检查未修复版本是否确实失败、参考修复能否稳定通过，并在干净环境重跑，排除本机残留文件和失效的外部依赖。

> [en]
> - Taking "fix a parser edge case, preserve the old API, do not modify tests" as an example, putting that sentence in a prompt isn't enough: repo commit, installed dependencies, network access, and leftover state from prior runs all affect the outcome.
> - A task package bundles instructions, initial environment, permitted actions, budgets, and verification logic, tracking model, harness, and grader versions independently. The post shows a sample eval-layer schema (noting it is not mcode's config format and budgets must be calibrated per task).
> - The agent sees requirements, source code, and public tests; reference patches, hidden tests, and grading code stay on the eval side and are mounted separately.
> - Resource limits must actually be enforced, and the effective limits applied must be logged.
> - Before admitting a task, verify the unpatched codebase fails, the reference fix passes reliably, and both reproduce in a clean environment free of host leftovers or broken external dependencies.

## 02　Runner 的工作不止是启动进程

> [en] 02 The Runner Does Far More Than Spawn a Process

- task 是一道题，trial 是某个版本做这道题的一次尝试。每个 trial 拿到独立的运行环境、数据目录和产物目录。
- 状态变化要落盘，调度器重启后才能知道哪些没开始、哪些在跑、哪些只差评分。
- 准备时校验任务指纹、镜像和初始文件；执行结束后先停止后台进程和文件写入，冻结产物，再交给评分器。中途失败也要收集证据并清理环境。
- 建一个 Git worktree 不会清掉用户数据目录里的记忆，也隔离不了端口、插件配置和外部数据库。外部服务要有独立命名空间；只读依赖缓存可以共享，但内容要固定。
- 保留两层超时：Agent 自己的任务时限，外加 Runner 的看门狗。准备环境、运行 Agent、验收结果分别计时。
- 有费用上限时，计费要覆盖重试、压缩和子任务里的模型调用；价格表和缓存计价方式要固定，缺失用量另作标记。

> [en]
> - A task is a problem; a trial is one version's attempt at that problem. Each trial gets an isolated runtime environment, data directory, and artifact directory.
> - State transitions are persisted to disk so a restarted scheduler knows what hasn't started, what is running, and what only awaits grading.
> - Setup verifies task fingerprints, container images, and initial files; on completion, the Runner stops background processes and file writes, freezes artifacts, and hands them to the grader—still collecting evidence and cleaning up after mid-run failures.
> - Creating a Git worktree neither clears memory in user data directories nor isolates ports, plugin configs, or external databases; external services need isolated namespaces, while read-only dependency caches may be shared only if content-pinned.
> - Keep two timeout layers—the agent's own task deadline plus a Runner watchdog—and time setup, agent execution, and grading separately.
> - When enforcing cost caps, accounting must include retries, compaction, and sub-task calls; pin pricing tables and cache-pricing rules, and flag missing usage separately.

## 03　用真实的 MiniMax Code 跑任务

> [en] 03 Run Tasks Using the Real MiniMax Code

- 适配器只做启动、读输出、停止和收集产物；工具调度、上下文压缩、模型重试继续交给 MiniMax Code，避免为评测重写执行循环，把最想测的 Harness 行为换掉。
- MiniMax Code 已有 mcode exec，可以指定工作目录、配置、超时和步数上限，并输出 stream-json。
- JSONL 事件里有 schemaVersion、sequence 以及 runId、sessionId、turnId；适配器验证版本、身份和顺序，按 item ID 合并增量，同时保存原始流。
- 终态事件的 succeeded 只说明执行成功结束，代码有没有改对仍要验收；--output-schema 也只校验最终回答的结构。
- 连终态都来不及输出的情况（预检失败、进程崩溃），要一起收集退出码和 stderr。需要人回答的问题按预先约定的规则处理，临时帮其中一组回答会改变实验条件。

> [en]
> - The adapter only starts the process, reads output, stops it, and gathers artifacts—leaving tool dispatch, context compaction, and model retries inside MiniMax Code so the eval harness never replaces the very behaviors under test.
> - MiniMax Code already offers mcode exec, supporting working directory, config, timeout, and step-cap flags alongside stream-json output.
> - JSONL events carry schemaVersion, sequence, runId, sessionId, and turnId; the adapter validates version, identity, and ordering, merges deltas by item ID, and archives the raw stream.
> - A terminal succeeded event only confirms clean execution—not a correct fix—and --output-schema validates only the final response's structure.
> - When execution dies before emitting a terminal event (preflight failure, crash), capture exit codes and stderr too; handle human-input prompts via pre-agreed rules since stepping in for one arm invalidates the experiment.

## 04　测试全绿，也得看是谁改的测试

> [en] 04 Green Tests Still Require Checking Who Edited Them

- Agent 能改工作区里的测试、构建脚本和依赖，输出「全部通过」甚至真的把测试跑绿，都不足以验收。
- 先冻结最终工作区，由宿主检查受保护文件、文件类型和修改范围，再把允许交付的变更放进干净的验收环境。候选代码仍然不可信，运行它的 Verifier 也需要隔离。
- 只存一份普通 Git diff，可能漏掉未跟踪文件、二进制文件、权限变化或符号链接。
- 行为测试、既有功能回归和完整性检查分别给出结果，三项都通过才算完成。原文给出一条示例记录：执行正常结束、行为测试通过，但受保护文件被改过，accepted 仍为 false。
- 评分器写完后要测试它会不会接受坏答案：完全不改代码、只修普通输入、删除测试、伪造输出，以及利用文件链接绕过保护路径。
- 「实现是不是过度复杂」这类问题可以交给 LLM judge；模型和 rubric 要固定，结论要引用具体文件或轨迹位置，成对评审时隐藏候选身份。Agent 留下的文字是待评材料，不能成为 judge 的指令。

> [en]
> - Because an agent can alter workspace tests, build scripts, and dependencies, printing "all tests passed"—or even making tests turn green—is never sufficient proof.
> - Freeze the final workspace first, have the host verify protected files, file types, and diff scope, then apply only permitted changes into a clean verification environment; candidate code remains untrusted, so the Verifier itself must be isolated.
> - Saving only a plain Git diff can miss untracked files, binaries, permission bits, or symlinks.
> - Behavioral tests, regression suites, and integrity checks report independently, and all three must pass; in the post's example record, execution succeeded and behavioral tests passed, yet editing a protected file still left accepted as false.
> - Stress-test every newly written grader against bad submissions: zero edits, fixing only happy-path inputs, deleting tests, forging output, and using symlinks to bypass protected paths.
> - Subjective questions like "is the implementation over-engineered" can use an LLM judge with a pinned model and rubric, grounding verdicts in specific file or trace locations and blinding candidate identities in pairwise comparisons; text written by the agent is data under review, never instructions to the judge.

## 05　拿一次压缩改动做实验

> [en] 05 Designing an Experiment for a Compaction Change

- 实验问题：改进 checkpoint 里保留用户约束的方式，能不能减少压缩后的约束违背？只改这一处，其他提示词、归档阈值、模型和预算保持一致。
- 局部实验：等工具调用结算、后台写入停止，在压缩前保存共同状态，让基线和候选分别从这里继续；观察用户约束是否还在、早先证据能否读回、后面有没有重复劳动。
- 保存的状态不能只有 messages，工作区、会话、压缩状态和归档产物都要恢复。公开 CLI 目前不能直接一键完成分叉，需要另做测试接口。
- 端到端实验从任务起点运行，候选版本可能更早触发压缩或改变工具调用顺序，这些都算完整策略的效果。
- 没触发压缩的运行仍属于端到端结果，标记「未触发」；事后只挑发生过压缩的任务比较会有选择偏差。
- 出题要让压缩真的有影响，例如早期提出的兼容性限制到后面仍需遵守；单纯塞一大段无关文字很难回答 Agent 会不会忘掉有用信息。

> [en]
> - Experimental question: does improving how checkpoints preserve user constraints reduce post-compaction constraint violations? Change only that variable while holding prompts, archival thresholds, models, and budgets constant.
> - Local forked experiment: wait for tool calls to settle and background writes to stop, snapshot a shared pre-compaction state, and branch baseline and candidate from there—measuring whether constraints survive, earlier evidence stays retrievable, and rework is avoided.
> - The saved snapshot cannot contain only messages; workspace files, session state, compaction state, and archived artifacts must all be restored. Because the public CLI does not support one-click forking yet, a dedicated test hook is required.
> - End-to-end experiments start from the beginning of the task, capturing full policy effects such as earlier compaction triggers or altered tool-call sequences.
> - Runs that never trigger compaction still belong in the end-to-end dataset (tagged "not triggered"); filtering post-hoc to only compacted runs introduces selection bias.
> - Design tasks so compaction genuinely matters—such as an early compatibility constraint still required much later—since padding prompts with irrelevant filler doesn't test whether useful details survive.

## 06　分数之外，要留下哪些记录

> [en] 06 What Records to Keep Beyond Scores

- 某道题退步时，要能找到它读过什么、调用过哪些工具、在哪一步偏离要求。
- 运行清单保留版本与实验条件，轨迹保留模型和工具事件，产物目录保存最终文件、环境快照与验收输出。重新评分给出新的 grade revision，关联同一个冻结产物。
- 运行清单还需要模型配置、Harness commit、展开后的 prompt 与工具 schema 指纹、任务和评分器版本、权限策略、资源与预算等。服务端版本固定不了，就记录运行时间窗口。
- 采集失败不会中断 Agent 正常运行，放进评测后要补上证据完整性标记：日志里没有某次调用，可能只是没采到。
- 算成本时，未知部分保留未知，能确认的费用记作下界；把缺失填成零会低估成本，把可能重叠的 token 字段直接相加可能多算。
- 原文给出一种失败处理约定：镜像拉取失败算调度基础设施错误，可按上限重试；Agent 用尽预算算任务失败，进入通过率分母；评分器自身崩溃不能记为通过，应对同一冻结产物重评分。用尽预算和机器故障要靠事件与资源记录区分。
- 报告同时给出基础设施错误率和任务覆盖率。模型调用失败不能一律归为外部故障，如果评测要考察恢复能力，它本来就在考题里。

> [en]
> - When a task regresses, you need to trace what files were read, which tools ran, and the exact step where behavior diverged.
> - Run manifests record versions and experimental conditions, trajectories capture model and tool events, and artifact directories store final files, environment snapshots, and grading outputs; re-grading writes a new grade revision linked to the same frozen artifacts.
> - Manifests should also capture model config, harness commit, expanded prompt and tool-schema fingerprints, task and grader versions, permission policy, resources, and budgets—recording the run time window whenever server-side model versions cannot be pinned.
> - Since telemetry collection errors shouldn't abort normal agent runs, evals must add evidence-completeness flags: a missing call in logs may mean it was never captured rather than never executed.
> - For cost reporting, keep unknowns as unknown and treat confirmed spend as a lower bound—zero-filling missing fields understates cost, while naively summing potentially overlapping token fields double-counts.
> - The post outlines a failure convention: image-pull failures count as scheduling infrastructure errors (retryable up to a cap); exhausting budget counts as a task failure in the pass-rate denominator; grader crashes never pass and trigger re-grading on the same frozen artifacts—distinguishing budget exhaustion from machine faults via events and resource telemetry.
> - Report infrastructure error rate alongside task coverage; model-call errors shouldn't automatically be dismissed as external faults when recovery behavior is part of what the eval tests.

## 07　怎样比较两个版本

> [en] 07 How to Compare Two Versions

- A/B 两组先对齐任务、模型配置和预算，在同一时间窗口内随机交错运行；并发度、限流、冷暖缓存也要一致。
- CPU、内存、网络和时限应和模型配置一起记录。
- 每道任务跑多少次在开始前约定。先算同一道任务在两组中的通过比例，再比较差值；任务等权时整体差值是各任务差值的平均。某道题多跑几遍，不应因此在总分里更重要。
- 估计对新任务的收益时，可按任务做配对的 cluster bootstrap；多道题来自同一仓库时，按仓库或任务家族聚类。任务少时，把逐题结果一起列出来。
- 特别看候选新引入了哪些失败；完整性违例和人工介入单列，成本把失败尝试也算进去。
- 延迟报告保留超时，列出所有尝试的运行时长和超时比例。
- 接受候选的门槛最好在开跑前写下来；看到分数以后再调门槛，容易给想合入的改动找理由。

> [en]
> - Align tasks, model configs, and budgets across A/B arms and run them randomly interleaved in the same time window, matching concurrency, rate limits, and cache warmth.
> - Record CPU, memory, network, and timeout settings alongside model configs.
> - Fix trial counts per task beforehand; compute each task's pass rate per arm first and then compare differences—averaging task-level deltas under equal weighting so extra trials on one task don't inflate its weight in the overall score.
> - To estimate generalization to new tasks, run paired cluster bootstrap by task (or by repo/problem family when tasks share a codebase), and print per-task breakdowns when task counts are small.
> - Pay special attention to regressions newly introduced by the candidate; report integrity violations and human interventions separately, and include failed attempts in cost totals.
> - Keep timeouts in latency reports, showing full run durations and timeout rates across all attempts.
> - Write down acceptance thresholds before launching; tuning thresholds after seeing scores invites rationalizing changes you already want to merge.

## 08　别把评测集调成了开发集

> [en] 08 Don't Overfit Your Eval Set into a Dev Set

- 把真实失败收进回归集很有用，但一直盯着同一批题，分数上涨未必代表新任务做得更好。
- 开发集用于复现和调参，验证集用于选候选，留出集等候选冻结后再用；切分按仓库、问题家族或时间段做。留出集看得多了、拿来改策略了，就应承认它已经是开发集的一部分。
- 只收失败案例会让困难场景占得过多；只收适合演示的任务，会把系统想得过于可靠。
- 不必每个 PR 全跑：协议、评分器和短回归先跑；改到压缩、工具或权限时，再触发相关行为评测。源码里的工程检查和真实模型的任务表现分开报告。
- 建议从一道任务开始：重置环境、启动 MiniMax Code、独立验收、留下能复查的产物，再拿已知好坏版本试评分器；跑通后再增加任务数和并发。

> [en]
> - Collecting real failures into a regression suite is valuable, but optimizing endlessly against the same tasks means higher scores may not carry over to unseen work.
> - Use dev sets for reproduction and tuning, validation sets for candidate selection, and holdout sets only after freezing candidates—splitting by repo, problem family, or time period. Once you've inspected a holdout set and adjusted policies against it, admit it has become part of the dev set.
> - Collecting only failures skews toward hard edge cases, while collecting only demo-friendly tasks makes the system look more reliable than it is.
> - Don't run everything on every PR: run schema, grader, and short regression checks first, and trigger targeted behavioral evals when compaction, tools, or permissions change; report engineering checks separately from live-model task performance.
> - Start with a single task—reset environment, launch MiniMax Code, run independent verification, retain auditable artifacts, and test the grader against known-good and known-bad versions—then scale up task count and concurrency once the pipeline works end to end.
