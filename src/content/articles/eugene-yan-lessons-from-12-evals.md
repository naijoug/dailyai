---
title: "Lessons from 12 Evals: Where They Break and What to Measure Instead"
title_tr: "12 个评测的经验：它们在哪里失效，应该改为衡量什么"
author: "Eugene Yan"
source_url: "https://eugeneyan.com/writing/public-evals"
published: "2026-11-22"
lang: "en"
tags: ["AI Engineering", "Research"]
mode: "summary"
takeaways:
  problem: "模型发布越来越快，评测分数往往是我们对新模型最先知道的信息，但这些分数值得多大程度的信任？作者研究了 12 个公开评测，发现其中 8 个有证据表明评分器把本应通过的工作判为失败；即便评分正确，很多基准衡量的也是容易衡量的东西，而不是真正重要的东西。"
  viewpoints:
    - "评测任务通常由四部分组成：指令、环境、评分器和可选的参考答案；评测基准也越来越像软件一样维护，有版本发布和破坏性变更，导致跨版本分数难以比较。"
    - "反复出现的设计原则：优先用确定性检查而非 LLM 评审；评分器检查结果而不是步骤；常用「全部通过」计分；为延缓饱和而专门筛选难题。"
    - "模型常见失败是跳过验证或提前停止，以及漏掉明确写出的要求，其中很多是一次基本的验证就能发现的错误。"
    - "评分器有两类缺口：误判正确工作为失败（最常见），以及让错误工作通过。"
  solutions:
    - "除了平均通过率，还应衡量可靠性（pass^k）：只有在 k 次试验中全部通过才算解决。"
    - "不要把每任务美元成本当作效率：稀缺资源是人的注意力，不是 token 成本；便宜地失败或放弃的 Agent 在排行榜上可能看起来很经济。"
    - "为了可验证而把开放任务改造成可检查目标，会减少对「做什么、不做什么」这类判断的考察。"
    - "真实工作是多轮的，单轮基准测不出模型是否会在模糊请求上提出澄清问题、如何处理不断变化的需求。"
    - "应该在评分器上投入更多，而不只是设计更难的任务。"
  scope: "作者逐一分析了 12 个评测：4 个编码与科学类、6 个知识工作类、2 个浏览与电脑操作类。部分观点作者自己标注为基于所研究的基准，部分是经验判断。"
takeaways_en:
  problem: "Models are shipping faster than ever, and eval scores are often the first thing we learn about a new release—but how much can we trust those scores? Examining 12 public evals, the author found evidence in 8 of them that graders marked valid work as failures; and even when grading is accurate, many benchmarks measure what is easy to measure rather than what actually matters."
  viewpoints:
    - "Eval tasks typically consist of four parts—instructions, an environment, a grader, and an optional reference solution—and benchmarks are increasingly maintained like software with versioned releases and breaking changes, making scores hard to compare across versions."
    - "Recurring design principles include preferring deterministic checks over LLM judges, grading outcomes rather than trajectories, using all-or-nothing scoring, and filtering for hard problems to delay saturation."
    - "Common model failures include skipping verification or stopping early, and dropping explicit requirements—many of which a single basic verification pass would catch."
    - "Graders suffer from two failure modes: false negatives that reject valid work (the most common), and false positives that let flawed work pass."
  solutions:
    - "Measure reliability (pass^k) alongside average pass rate: count a task as solved only when it passes across all k trials."
    - "Do not treat cost per task in dollars as efficiency: the scarce resource is human attention, not token spend; an agent that fails or gives up cheaply can look deceptively economical on a leaderboard."
    - "Turning open-ended tasks into checkable targets for verifiability reduces how much benchmarks test judgment over what to do and what not to do."
    - "Real work is multi-turn; single-turn benchmarks fail to measure whether models ask clarifying questions on ambiguous prompts or adapt to changing requirements."
    - "Invest far more in graders rather than only designing harder tasks."
  scope: "The author analyzes 12 evals individually: 4 coding/science, 6 knowledge-work, and 2 browsing/computer-use benchmarks. He explicitly distinguishes claims grounded in the studied benchmarks from personal judgment."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Lessons from 12 Evals](https://eugeneyan.com/writing/public-evals)（Eugene Yan，2026-11-22）。

> [en] This is a structured reading summary organized in the order of the original sections, with all rights belonging to the original author. Read the full post: [Lessons from 12 Evals](https://eugeneyan.com/writing/public-evals) (Eugene Yan, 2026-11-22).

## Patterns: How eval tasks are built and maintained（评测任务如何构建和维护）

> [en] Patterns: How Eval Tasks Are Built and Maintained

- 指令：像真实用户请求的提示，通常在开始时给一次，Agent 一般不能提澄清问题。
- 环境：Agent 工作的场所。编码任务通常是带有特定 git 提交的仓库容器；知识工作可能是装有软件的虚拟机、模拟的业务应用或一堆文档。
- 评分器：决定工作是否通过，可以是确定性代码（对最终输出或环境状态做测试和断言）、按是/否标准打分的 LLM 评审，或两者混合。
- 参考答案（可选）：人类专家的解法，用来证明任务可解、作为成对比较的锚点或建立人类基线。
- 维护方式类似软件：Agents’ Last Exam v1.1 下线了 30 个任务、修订了 57 个；Harvey LAB 的公开任务集自 2026 年 5 月发布以来从约 1,250 个增长到 2,010 个。Terminal Bench 每个版本可能移除已饱和的任务。

> [en]
> - Instructions: prompts resembling real user requests, typically given once upfront with no ability for the agent to ask clarifying questions.
> - Environment: where the agent operates—a repo container pinned to a git commit for coding tasks, or a VM with installed apps, simulated business software, or a bundle of documents for knowledge work.
> - Grader: decides whether work passes, using deterministic code (tests and assertions on final outputs or environment state), an LLM judge scoring yes/no rubrics, or a hybrid of both.
> - Reference solution (optional): a human expert's solution used to prove solvability, anchor pairwise comparisons, or establish a human baseline.
> - Software-like maintenance: Agents' Last Exam v1.1 retired 30 tasks and revised 57; Harvey LAB's public task set grew from ~1,250 to 2,010 since its May 2026 release; Terminal Bench may remove saturated tasks between versions.

## Principles（设计原则）

> [en] Principles

- 确定性检查优于 LLM 评审：基于代码的检查可复现，不会因为评审模型更新而改变排名。DeepSWE 和 AutomationBench 完全不用 LLM 评审。需要评审时（如法律备忘录），会把评审的工作缩小为是/否的评分项。
- 评分器检查结果而非步骤：Terminal Bench 检查容器的最终状态，忽略中间命令。
- 全部通过计分很常见，因为部分完成的工作往往不可用。Harvey 的说法是「there is no partial credit for catching most of the issues」（引文）。但当某一条断言或标准有缺陷时，全部通过计分会让本来正确的解法失败。
- 部分计分是另一种选择：FrontierSWE 和 HealthBench Professional 使用部分计分。
- 为延缓饱和而筛选难度：AutomationBench 用无关数据和冲突的策略加大简单任务的难度；BrowseComp 只保留当时最强模型解不出的问题。

> [en]
> - Deterministic checks beat LLM judges: code-based checks are reproducible and won't shift rankings when a judge model updates. DeepSWE and AutomationBench avoid LLM judges entirely; where judges are needed (e.g., legal memos), their job is narrowed to yes/no rubric items.
> - Grade outcomes, not trajectories: Terminal Bench checks the container's final state and ignores intermediate commands.
> - All-or-nothing scoring is common because partially finished work is often unusable—as Harvey puts it, "there is no partial credit for catching most of the issues." However, a single flawed assertion or rubric item will cause an otherwise correct solution to fail.
> - Partial credit is an alternative: FrontierSWE and HealthBench Professional use partial scoring.
> - Filtering for difficulty to delay saturation: AutomationBench complicates simple tasks with distracting data and conflicting policies; BrowseComp keeps only questions that the strongest models at the time could not solve.

## Failures（模型失败）

> [en] Failures

- 跳过验证或提前停止：OSWorld 2.0 上 Agent 没有检查最终状态就提交；AutomationBench 上模型只处理了列表的一部分，却像完成了一样总结并错误地宣布成功。
- 漏掉明确要求：在 GDPval 中，遵循指令是最常见的失败；OSWorld 2.0 上 Agent 丢掉了提示中明确写出的约束。

> [en]
> - Skipping verification or stopping early: on OSWorld 2.0, agents submitted without inspecting the final state; on AutomationBench, models processed only part of a list yet summarized as if finished and falsely declared success.
> - Dropping explicit requirements: instruction following was the most common failure in GDPval, and on OSWorld 2.0 agents dropped constraints explicitly stated in the prompt.

## Gaps（评分器缺口）

> [en] Gaps

- 误判（把正确工作判为失败）：评审发现 Terminal Bench 4.0 的 65 个任务中有 41 个按未说明的要求评分；DeepSWE 113 个任务中有 23 个把正确解法判为失败；OSWorld 2.0 的外部评审报告 108 个任务中有 23 个存在让正确工作失败的检查。
- 错误或有歧义的答案也会造成误判：BrowseComp 上，解出问题的人类训练员在 367 题中有 50 题（14%）与参考答案不一致。
- 误放（让错误工作通过）：Harvey LAB 上，Artificial Analysis 用 LLM 评审对照源文档检查交付物，发现通过全部标准的结果中超过 60% 存在实质性幻觉。AutomationBench 55% 的断言只检查消息或记录是否包含或不包含某个字符串；一个例子只检查邮件中是否含有「3」和「4」，即使两个数字互换也能通过。

> [en]
> - False negatives (rejecting valid work): audits found 41 of 65 Terminal Bench 4.0 tasks graded on unstated requirements; 23 of 113 DeepSWE tasks failed correct solutions; and an external audit of OSWorld 2.0 reported checks that rejected valid work in 23 of 108 tasks.
> - Wrong or ambiguous answers also cause false negatives: on BrowseComp, human trainers who solved the questions disagreed with the reference answer on 50 of 367 items (14%).
> - False positives (passing flawed work): on Harvey LAB, Artificial Analysis checked deliverables against source documents with an LLM judge and found substantive hallucinations in over 60% of runs that passed every rubric item. In AutomationBench, 55% of assertions merely check whether a message or record contains or omits a string—one example only checked for `"3"` and `"4"` in an email, passing even if the two numbers were swapped.

## Hot takes（作者观点）

> [en] Hot Takes

- 衡量可靠性：两个都得 70% 的 Agent，一个每次都解决同样 70% 的任务，另一个每个任务有 70% 的概率解决；前者可以放心用于它可靠的任务，后者的每个输出都要检查。pass^k 能区分二者：五次试验下，前者仍是 70%，后者降到 17%。作者表示宁愿付两倍价格用每次都能完成任务的模型。
- 每任务成本有误导性：Agents’ Last Exam 上 17% 的失败是 Agent 提前停止或没有产出交付物；FrontierSWE 上一个模型在 170 次试验中有 169 次在 20 小时预算的前 8 小时内提交并停止。
- AutomationBench 上，模型在 72% 到 91% 的被分析失败中宣布成功；无法分辨哪些任务失败时，就只能全部审查。GDPval 的分析中，GPT-4o 每任务成本约为 GPT-5 的十分之一，但计入专家审查和返工的时间后，GPT-4o 比专家单独工作更慢，而 GPT-5 更快。
- 可验证性的代价：检查由任务作者定义，为了公平，提示必须写明检查的内容（DeepSWE 为此审查提示与验证器的对应关系）。因此一些基准更多衡量指令遵循和如何实现，较少衡量判断。
- 有的评测把开放任务改成可检查目标，例如 Agents’ Last Exam 要求复现已有游戏而不是设计新游戏；FrontierSWE 给 Agent 一个跟踪评分的自检工具。
- 多轮：Laban 等人发现，模型在模拟多轮对话中的得分平均比单轮低 39%。OSWorld 2.0 的部分任务包含可询问的模拟用户，部分会在任务中途插入改变需求的消息；错误分析发现 Agent 倾向于猜测而不是提问，并会忽略中途到达的消息。
- 评分器投入不足：在研究的 12 个评测中，有 8 个通过审计或 issue 报告发现评分器拒绝了有效的工作。

> [en]
> - Measure reliability: between two agents scoring 70%, one reliably solves the exact same 70% of tasks every time while the other has a 70% chance on any task—you can trust the first on its reliable subset, while every output of the second must be checked. `pass^k` separates them: over five trials, the first stays at 70% while the second drops to 17%. The author would gladly pay twice as much for a model that finishes the job every time.
> - Cost per task is misleading: 17% of failures on Agents' Last Exam came from agents stopping early or producing no deliverable; on FrontierSWE, one model submitted and stopped within the first 8 hours of a 20-hour budget in 169 of 170 trials.
> - On AutomationBench, models declared success in 72% to 91% of analyzed failures—when you cannot tell which runs failed, you have to review all of them. In GDPval's analysis, GPT-4o cost about one-tenth as much per task as GPT-5, yet once expert review and rework time were included, GPT-4o was slower than an expert working alone while GPT-5 was faster.
> - The cost of verifiability: checks are authored by task writers, and to be fair, prompts must spell out what is checked (DeepSWE audits prompt-to-verifier alignment for this reason). Consequently, many benchmarks test instruction following and implementation more than judgment.
> - Some evals convert open-ended work into checkable targets—for example, Agents' Last Exam asks agents to replicate an existing game rather than design a new one, and FrontierSWE gives agents a self-check tool that tracks their score.
> - Multi-turn interaction: Laban et al. found models scored 39% lower on average in simulated multi-turn conversations than in single-turn ones. Some OSWorld 2.0 tasks include a simulated user the agent can query or inject requirement-changing messages mid-task; error analysis showed agents tend to guess instead of asking and ignore messages arriving mid-run.
> - Underinvestment in graders: across the 12 evals studied, 8 had audits or issue reports showing graders rejecting valid work.
