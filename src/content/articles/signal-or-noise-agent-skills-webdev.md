---
title: "Signal or Noise? A Benchmark Study of Agent Skills in Web Development"
title_tr: "信号还是噪声？Web 开发中 Agent Skills 的基准研究"
author: "Ziyue Yang、Fan Ding（arXiv）"
source_url: "https://arxiv.org/abs/2608.23067"
published: "2026-08-24"
lang: "en"
tags: ["Skills", "Research", "AI Engineering"]
mode: "summary"
takeaways:
  problem: "Agent Skills 越来越多地被注入编程 Agent 会话，用来编码框架约定、反模式和可复用工具。但每个注入的 Skill 都会扩大每次查询的提示词，所以好的 Skill 基准不仅要看 Agent 能否完成任务，还要判断这个 Skill 当初是否应该被注入。"
  viewpoints:
    - "作者提出 WebDev-Skills-Bench，对 31 个公开 Web 开发 Skill、50 个 Web-Bench 项目、1,000 个有序任务做对照实验，比较四种匹配条件，包括长度匹配的无关 Skill 对照，以及对 Skill 各部分的逐一剔除实验。"
    - "为把 Skill 效果与提示词长度的影响分开，只把 SKILL.md 放进提示词，辅助文件挂载到 Agent 工作区。"
    - "在四个模型上，注入目标 Skill 使平均 Pass@2 下降 1.3% 到 4.2%，任务完成深度下降，token 成本上升 72% 到 394%；只有 17% 到 36% 的 Skill 与项目配对有提升。"
    - "长度匹配对照揭示两种失败机制：有的模型受长度干扰，同样长度的无关 Skill 就能复现大部分损失；有的模型受内容误导，提示词长度本身无害，但 Skill 内容仍使 Pass@2 下降 1.1% 到 1.4%。"
    - "损失集中在简单的前期任务上；Skill 排名在不同模型之间迁移很弱；在有帮助的 Skill 中，反模式规则比堆满示例的内容更划算。"
  solutions:
    - "把 Skill 注入当作可选决定：只有当配对层面的信号（模型、项目，可能还有任务难度）超过经验效用阈值时才注入。"
    - "按任务链位置评估，而不只看整体平均：损失集中在模型本来就能做对的简单前期任务，可以考虑前期任务不注入，等错误率上升再注入。"
    - "按模型分别筛选：跨模型的配对效果几乎不相关，市场按星数给出的单一排名对多模型部署用处有限，需要按模型收集评估轨迹。"
    - "长度匹配对照应成为 Skill 评估的最低标准，否则会把不同原因造成的负面平均效果混为一谈，而它们需要不同的缓解办法（缩短提示词或审查内容）。"
  scope: "研究对象是 Web 开发场景下的公开 Skill 和 Web-Bench 任务，模型包括 Sonnet 4、Qwen、DeepSeek 和 GPT-5.1。作者的结论是有条件的：一个看似匹配的 Skill 是关于特定「Skill、项目、模型」三者组合的假设，而不是可随意移植的资产；获取其价值是一个路由问题，即在付出注入成本之前找出真正受益的少数情况。"
takeaways_en:
  problem: "Agent Skills are increasingly injected into coding agent sessions to encode framework conventions, anti-patterns, and reusable tools. Yet every injected Skill expands the prompt on every query, so a good Skill benchmark must evaluate not only whether an agent can finish a task, but whether that Skill should have been injected in the first place."
  viewpoints:
    - "The authors introduce WebDev-Skills-Bench, running controlled experiments across 31 public web-development Skills, 50 Web-Bench projects, and 1,000 sequential tasks under four conditions—including a length-matched irrelevant-Skill control and component-wise ablations."
    - "To separate Skill efficacy from prompt-length effects, only SKILL.md is placed in the prompt while auxiliary files are mounted in the agent workspace."
    - "Across four models, injecting a target Skill reduced mean Pass@2 by 1.3% to 4.2%, lowered task completion depth, and raised token costs by 72% to 394%; only 17% to 36% of Skill-project pairs improved."
    - "Length-matched controls expose two distinct failure mechanisms: some models suffer from length distraction—an irrelevant Skill of equal length reproduces most of the loss—while others suffer from content interference, where prompt length itself is benign yet Skill content still lowers Pass@2 by 1.1% to 1.4%."
    - "Losses concentrate on easy early tasks; Skill rankings transfer poorly across models; and among helpful Skills, anti-pattern rules offer far better return than example-heavy content."
  solutions:
    - "Treat Skill injection as an optional decision: inject only when pair-level signals (model, project, and potentially task difficulty) clear an empirical utility threshold."
    - "Evaluate by position in the task chain rather than overall averages alone: since losses cluster on easy early tasks that models already solve, consider skipping injection early and enabling it only when error rates climb."
    - "Filter per model: pair-level gains are nearly uncorrelated across models, so a single marketplace star ranking is of limited value for multi-model deployments—collect evaluation trajectories per model."
    - "Make length-matched controls the minimum bar for Skill evaluation; otherwise negative averages from different root causes get lumped together even though they require different mitigations (shortening prompts vs. auditing content)."
  scope: "Studies public web-development Skills on Web-Bench tasks across Sonnet 4, Qwen, DeepSeek, and GPT-5.1. The authors' conclusion is conditional: a seemingly relevant Skill is a hypothesis about a specific (Skill, project, model) triple rather than a portable asset, so capturing its value is a routing problem—identifying the minority of cases that genuinely benefit before paying the injection cost."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Signal or Noise? A Benchmark Study of Agent Skills in Web Development](https://arxiv.org/abs/2608.23067)（Ziyue Yang、Fan Ding，arXiv，2026-08-24）。

> [en] Structured reading notes organized by the original sections; all rights belong to the original authors. Read the full paper: [Signal or Noise? A Benchmark Study of Agent Skills in Web Development](https://arxiv.org/abs/2608.23067) (Ziyue Yang, Fan Ding, arXiv, 2026-08-24).

## 1 引言与 2 相关工作

> [en] 1 Introduction & 2 Related Work

- Skill 是可复用的流程模块，注入后会扩大每次查询的提示词。
- 基准应回答 Skill 是否应该被注入，而不只是任务能否完成。

> [en]
> - Skills are reusable procedural modules that expand the prompt on every query once injected.
> - Benchmarks should answer whether a Skill ought to be injected, not merely whether tasks can be completed.

## 3 基准设计

> [en] 3 Benchmark Design

- 任务语料和 Skill 集合：31 个公开 Web 开发 Skill，50 个 Web-Bench 项目，1,000 个有序任务。
- 工作区感知的注入：只把 SKILL.md 放进提示词，辅助文件挂载到工作区。
- 四种条件：无 Skill、目标 Skill、长度匹配的无关 Skill、逐一剔除 Skill 某一部分。
- 指标包括 Pass@1、Pass@2、任务完成深度和 token 成本。

> [en]
> - Task corpus and Skill pool: 31 public web-development Skills, 50 Web-Bench projects, and 1,000 sequential tasks.
> - Workspace-aware injection: only `SKILL.md` enters the prompt, while auxiliary files are mounted in the workspace.
> - Four conditions: no Skill, target Skill, length-matched irrelevant Skill, and leave-one-component-out ablations.
> - Metrics cover Pass@1, Pass@2, task completion depth, and token cost.

## 4 结果

> [en] 4 Results

### 4.1 平均而言，注入 Skill 不值得它的 token 成本

> [en] 4.1 On average, Skill injection is not worth its token cost

- 四个模型的平均 Pass@2 都下降，任务完成深度同步下降，token 成本上升。
- 负面平均值与正向收益并存：每个模型都有一部分配对因 Skill 获益。

> [en]
> - Mean Pass@2 dropped across all four models, task completion depth declined alongside it, and token costs rose.
> - Negative averages coexist with real gains: every model had a subset of Skill-project pairs that benefited.

### 4.2 负面效应集中在简单任务

> [en] 4.2 Negative effects concentrate on easy tasks

- 直觉上 Skill 应在困难的后期任务上最有帮助，证据却相反：每个模型在简单任务上的下降都显著，中等和困难任务没有一致的损失。
- 一种机制是「重试锁定」：前期任务第一次尝试出错很常见，但代价小，两次尝试的预算通常能靠改变简单的结构选择来挽回；注入的 Skill 把这些选择固定下来，即便内容本身没错，也会把可挽回的错误变成终止任务链的失败。

> [en]
> - Intuitively Skills should help most on hard late-stage tasks, yet the evidence flips this: every model showed significant drops on easy tasks, with no consistent loss on medium or hard tasks.
> - One mechanism is "retry lock-in": first-attempt mistakes on early tasks are common and cheap, and a two-attempt budget normally recovers by revising simple structural choices; an injected Skill locks those choices in—even when its guidance is valid—turning recoverable errors into chain-ending failures.

### 4.3 负面平均值背后有两种机制

> [en] 4.3 Two mechanisms behind the negative average

- 长度干扰（Sonnet、Qwen）：损失大部分可由长度对照解释，数据符合注意力被稀释的解释。
- 内容误导（GPT-5.1、DeepSeek）：长度项接近零，内容项为负，说明是 Skill 的具体内容降低了表现。
- 同样的总体效果在不同模型上可能来自不同原因，缓解办法也不同。
- 配对层面看，每个模型多数单点收益在长度对照后仍然为正，分解描述的是模型层面的倾向。

> [en]
> - Length distraction (Sonnet, Qwen): most of the drop is explained by the length-matched control, consistent with attention dilution.
> - Content interference (GPT-5.1, DeepSeek): the length term is near zero while the content term is negative, showing that the Skill's actual instructions hurt performance.
> - The same aggregate drop can stem from different causes across models and therefore requires different mitigations.
> - At the pair level, most individual gains for each model remain positive even against the length control; the decomposition captures model-level tendencies.

### 4.4 跨模型矛盾提醒不要依赖静态 Skill 排名

> [en] 4.4 Cross-model contradictions warn against static Skill rankings

- 四个模型两两之间的配对效果相关系数接近零。
- 同一个 lowdb 与 database-optimizer 的配对上，Sonnet 4 明显获益，DeepSeek 和 Qwen 受损，GPT-5.1 不变。
- 按市场星数排名，或在前沿模型上验证后部署到更便宜的模型，都不安全。实用的路由器需要针对每个 Skill、项目、模型组合收集轨迹，三者任一升级都要重新收集。

> [en]
> - Pairwise correlations of Skill-project gains across the four models are close to zero.
> - On the exact same `lowdb` + `database-optimizer` pair, Sonnet 4 gained clearly, DeepSeek and Qwen regressed, and GPT-5.1 was unchanged.
> - Relying on marketplace star rankings—or validating on a frontier model and deploying to a cheaper model—is unsafe. A practical router needs trajectories per `(Skill, project, model)` combination, refreshed whenever any of the three changes.

### 4.5 在有帮助的 Skill 中，反模式是最划算的部分

> [en] 4.5 Among helpful Skills, anti-patterns deliver the best return

- 在稳定有正向效果的配对上，把 SKILL.md 分为正向规则、反模式和示例代码三部分，逐一剔除。
- 反模式是唯一方向稳定的有效部分；正向规则基本中性；示例代码平均为零。
- 示例代码最贵，剔除后平均每次运行节省的输入 token 最多。
- 示例的平均为零是相互抵消的结果：去掉 Sonnet 后示例效果转为最强的正向；示例帮助 DeepSeek 和 Qwen，对 GPT-5.1 中性，明显损害 Sonnet。对最强的模型，Skill 中的示例像是一种约束，压制了它自身更好的先验。
- 因此不应默认使用堆满示例的 Skill，简洁的反模式规则最值得保留。

> [en]
> - On consistently positive pairs, `SKILL.md` was split into positive rules, anti-patterns, and example code, then ablated one component at a time.
> - Anti-patterns were the only component with a consistently positive effect; positive rules were largely neutral; example code averaged out to zero.
> - Example code was the most expensive component—removing it saved the most input tokens per run on average.
> - The zero average for examples masked opposing effects: excluding Sonnet made examples the strongest positive contributor, helping DeepSeek and Qwen, staying neutral for GPT-5.1, and clearly hurting Sonnet—where baked-in examples acted like constraints overriding stronger native priors.
> - Accordingly, avoid defaulting to example-heavy Skills; concise anti-pattern rules are the most worthwhile part to keep.

## 5 对基准的启示

> [en] 5 Implications for Benchmarking

- 注入应是可选决定，而不是默认配置。
- 按任务链位置评估。
- 需要按模型筛选。
- 长度匹配对照应是最低门槛。

> [en]
> - Treat injection as an optional choice rather than a default setting.
> - Evaluate by position along the task chain.
> - Screen Skills per model.
> - Require length-matched controls as a baseline standard.

## 6 结论

> [en] 6 Conclusion

- 方法上的贡献：字节匹配的长度对照和分部分剔除实验，把单一的负面平均值拆解为机制层面的解释。
- Skill 是关于特定组合的假设，捕捉其价值是路由问题。

> [en]
> - Methodological contribution: byte-matched length controls and component-wise ablations decompose a single negative average into mechanism-level explanations.
> - A Skill is a hypothesis about a specific combination, and capturing its value is fundamentally a routing problem.
