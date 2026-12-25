---
title: "Our PRs doubled every 45 days. Here's how code review kept up."
title_tr: "我们的 PR 每 45 天翻一倍：代码审查如何跟上"
author: "Mohamed Hegazy (Claude Code 团队)"
source_url: "https://claude.dev/blog/our-prs-doubled-every-45-days/"
published: "2026-12-08"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "Claude Code 和 Claude 各端应用的 PR 大约每 45 天翻一倍，开 PR 的速度超过了审查速度。一些团队开始互相「盖章」批准，另一些坚持人工审查却积压数周。作者认为，只要仍需人批准每个改动，人就是瓶颈，单加一个 AI 审查器不够。"
  viewpoints:
    - "需要一种可调节、细粒度的审批策略：不只是标记「这个文件敏感」，而是能描述对这个文件允许做哪类改动。"
    - "判断改动是否安全，看审查评论没有用，因为评论主观、不一致、不穷尽；看结果（对用户有影响的问题）更好，因为通常有单一事实来源。"
    - "决定是否需要额外人工介入时，最初复杂的多维决策树召回尚可但精确度差，误报太多；效果最好的反而是更简单的方案。"
    - "允许零人工审批后，团队建立对系统的信任需要时间，工具只是其中一部分。"
  solutions:
    - "Claude Approvals（测试版）：对每个改动运行一组确定性检查，决定由谁审批；能判断 PR 的意图或形态是否变化到需要重新审批，避免每次推送都让人重复批准。"
    - "用过去 12 个月的结果数据构建评估集：影响用户的事故、GitHub 上的公开问题、所有回滚、修复回归的前向修复，以及 CLI canary 未能晋升为 stable 的情况。"
    - "针对评估集优化 Code Review，到九月底能发现评估集中接近 80% 的真实事故；同时把编码规范写得更清楚，并让审查器给出更少但更有用的评论，减少审查轮次。"
    - "用分类器把改动分为高风险和较低风险：较低风险且各项信号全绿时，只需一个人工环节；高风险部分保留两个人工环节。计费、用户数据、安全、登录、凭证管理等固有高风险，以及合规要求，始终需要人。"
    - "外循环：每天查看可靠性、事故、bug、回滚等结果数据，据此迭代决定哪些改动可以免去额外人工审查的分类器。"
    - "让团队编写自己的策略：默认策略覆盖大部分代码，项目和团队按目录、产品覆盖风险分类；PR Steward（测试版）负责处理合并冲突和失败测试，让 PR 准备好落地，但它本身不审批也不合并。"
  scope: "数据来自 Claude Code CLI 与 Claude 网页、桌面和移动端仓库。作者说明可用性提升来自很多人的大量工作，并非只归功于审批系统。从审批到发布的落地流程将在后续文章介绍。"
takeaways_en:
  problem: "PRs across Claude Code and Claude's client apps doubled roughly every 45 days, outpacing code review. Some teams fell into rubber-stamping approvals while others held onto manual review and built up multi-week backlogs. The author argues that as long as a human must approve every change, humans remain the bottleneck—simply adding an AI reviewer is not enough."
  viewpoints:
    - "Teams need tunable, fine-grained approval policies: not just marking \"this file is sensitive,\" but describing which classes of changes are allowed on that file."
    - "Review comments are useless for judging whether a change is safe because they are subjective, inconsistent, and non-exhaustive; outcomes (user-impacting issues) work far better because they usually have a single source of truth."
    - "When deciding whether extra human intervention is needed, an initial complex multi-dimensional decision tree had decent recall but poor precision with too many false positives; a simpler approach performed best."
    - "Once zero-human approval is enabled, building team trust in the system takes time—tooling is only part of the equation."
  solutions:
    - "Claude Approvals (beta): runs a deterministic set of checks on every change to decide who must approve it, and determines whether a PR's intent or shape has changed enough to require re-approval so humans don't have to re-approve on every push."
    - "Built an evaluation set from 12 months of outcome data: user-impacting incidents, public GitHub issues, all reverts, forward fixes for regressions, and cases where a CLI canary failed to promote to stable."
    - "Tuned Code Review against the eval set until it caught nearly 80% of real incidents by late September, while also clarifying coding standards and making the reviewer leave fewer, more useful comments to cut review rounds."
    - "Used classifiers to split changes into high-risk and lower-risk: lower-risk changes with all green signals need only one human in the loop, while high-risk areas keep two. Inherently high-risk domains—billing, user data, security, authentication, credential management—and compliance requirements always require humans."
    - "Outer loop: review reliability, incident, bug, and revert outcomes daily, and iterate on the classifiers that decide which changes can skip extra human review."
    - "Let teams author their own policies: a default policy covers most code while projects and teams override risk classifications by directory or product. PR Steward (beta) handles merge conflicts and failing tests to get PRs ready to land, without approving or merging them itself."
  scope: "Data comes from the Claude Code CLI and Claude web, desktop, and mobile app repositories. The author notes that availability gains reflect extensive work from many people, not just the approval system. The flow from approval to release will be covered in a follow-up post."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Our PRs doubled every 45 days](https://claude.dev/blog/our-prs-doubled-every-45-days/)（Mohamed Hegazy，claude.dev，2026-12-08）。

> [en] Structured reading notes organized by the original sections; all rights belong to the original author. Read the full post: [Our PRs doubled every 45 days](https://claude.dev/blog/our-prs-doubled-every-45-days/) (Mohamed Hegazy, claude.dev, 2026-12-08).

## Earlier this year, we had a problem（年初的问题）

> [en] Earlier this year, we had a problem

- 从 6 月到 10 月，Claude Code CLI 与 Claude 网页、桌面、移动端应用的回滚率下降了约三分之二，同时落地的改动超过原来的 7 倍。
- 23 周内每周合并的改动增长超过 12 倍。
- 作者引用一项覆盖 655 家公司的哈佛研究：编码 Agent 提高了 PR 数量，同时从提交到批准的时间变长；其中 79% 的公司已经采用 AI 代码审查工具。
- 本文是十月份《How the Claude Code team does code review》的续篇。

> [en]
> - From June to October, revert rates across the Claude Code CLI and Claude web, desktop, and mobile apps dropped by roughly two-thirds while landed changes grew more than 7x.
> - Weekly merged changes grew more than 12x over 23 weeks.
> - The author cites a Harvard study of 655 companies showing that coding agents increase PR volume while lengthening time from submission to approval; 79% of those companies have already adopted AI code review tools.
> - This post is a follow-up to October's *How the Claude Code team does code review*.

## Making PR approval tunable（让 PR 审批可调节）

> [en] Making PR approval tunable

- 之前团队搭建了一系列 GitHub workflow 和机器人，各自关注 PR 的不同方面，但它们之间的相互作用让工程师难以弄清发生了什么，也让中央 DevEx 团队难以判断哪些地方需要关注。
- Claude Approvals 是确定性系统，细粒度到可以针对「对这个文件允许哪类改动」编写分类器，再在其上应用审批策略。
- 早期问题是同一个 PR 经过多轮审查时，人要重复批准多次。改进后，系统判断 PR 的意图或形态是否变化到需要重新审批：人批准后留下修改意见，只要后续改动在意见范围内、没有增加风险或范围，就可以不再看一遍。

> [en]
> - Previously, the team built a collection of GitHub workflows and bots, each watching a different aspect of a PR, but their interactions made it hard for engineers to understand what was happening and hard for the central DevEx team to know where to focus.
> - Claude Approvals is a deterministic system granular enough to write classifiers for "what classes of changes are permitted on this file" and apply approval policies on top.
> - An early pain point was forcing humans to re-approve the same PR across multiple review rounds. After improvements, the system checks whether a PR's intent or shape changed enough to need re-approval: if a reviewer approves with requested tweaks and follow-up edits stay within that scope without adding risk, no second review is needed.

## Identifying safe changes by looking at outcomes（用结果识别安全改动）

> [en] Identifying safe changes by looking at outcomes

- 审查评论不适合作为评估依据。
- 收集过去 12 个月的数据：影响用户的事故（追溯到引发它的改动）、GitHub 上热门或多人回应的公开问题、所有回滚、修复回归的改动，以及 CLI canary 未能晋升 stable 时阻塞它的改动。

> [en]
> - Code review comments are unsuitable as an evaluation signal.
> - Collected 12 months of outcome data: user-impacting incidents (traced back to the causing change), popular or heavily engaged public GitHub issues, all reverts, forward fixes for regressions, and changes that blocked a CLI canary from promoting to stable.

## Getting Code Review to where green means something（让 Code Review 的绿灯有意义）

> [en] Getting Code Review to where green means something

- 目标是：如果 Code Review 对一个 PR 给出绿灯，就能有较高把握认为它没有 bug。到九月底，它能发现评估集中接近 80% 的真实事故。
- 减少审查轮次是双向的：编码规范写得更清楚，帮助 Claude 一次做对；审查器给出更少但更有用的评论。
- 审查器的改进包括：默认跳过草稿；针对模式而不是每一处实例给反馈；关注重要问题而不是吹毛求疵或原本就存在的问题；后续轮次聚焦新改动，不重新打开已关闭的发现。

> [en]
> - The goal is that a green light from Code Review gives high confidence a PR is bug-free. By late September, it caught nearly 80% of real incidents in the evaluation set.
> - Cutting review rounds works both ways: clearer coding standards help Claude get it right the first time, while the reviewer leaves fewer, higher-signal comments.
> - Reviewer improvements include skipping drafts by default, commenting on patterns rather than every single instance, focusing on material issues instead of nitpicks or pre-existing problems, and centering follow-up rounds on new diffs without reopening closed findings.

## Deciding what needs human review（决定哪些需要人工审查）

> [en] Deciding what needs human review

- 背景：团队还会对改动做额外的安全扫描，并构建了一组识别风险和影响范围的分类器。
- 第一次尝试是多维决策树，考虑风险文件、总体风险分析、改动本身和改动大小，精确度不够。
- 有效的做法：描述系统是什么产品、风险在哪里、哪些地方修复成本高，再让分类器借助模型判断这个改动是否需要额外的人工介入。分类器在历史数据上调优和测试，并留出了保留集。
- 较低风险的改动在信号全绿后由一个人（通常是让 Claude 实现这个改动的人）查看代码并点击合并；其他部分保留两个人工环节。
- 从一人到零人：大多数改动不触及固有高风险或合规路径，团队专注于其余部分，在不提高事故率的前提下尽量减少人工审查时间，并用监控在目标指标失控时报警。
- 无法放心自动化的地方往往说明设计需要重新审视。例如 Claude Code CLI 的启动流程：启动时崩溃、且发生在自动更新之前，恢复成本远高于之后出现的 bug；但启动路径加载了大部分组件，导致其他代码的异常也可能造成启动崩溃。解决办法是把启动路径收缩到启动必需的最小组件集合。
- 到十一月初，相关仓库 96% 的改动以一个或零个人工环节进入，约三分之一完全没有人工审查（在策略允许的范围内）。

> [en]
> - Context: the team also runs additional security scans on changes and built a set of classifiers to identify risk and blast radius.
> - The first attempt—a multi-dimensional decision tree combining sensitive files, overall risk analysis, the diff itself, and change size—lacked sufficient precision.
> - What worked: describing what product the system is, where its risks live, and where fixes are costly, then letting a model-backed classifier judge whether a change needs extra human involvement. Classifiers were tuned and tested on historical data with a held-out set.
> - Lower-risk changes with all green signals need just one human (usually the person who had Claude implement the change) to inspect the code and click merge; everything else keeps two humans in the loop.
> - Moving from one human to zero: most changes never touch inherently high-risk or compliance paths, so the team focused on the rest—minimizing human review time without raising incident rates, backed by monitoring that alerts if target metrics drift.
> - Areas that cannot safely be automated often signal a design flaw worth revisiting. For example, in the Claude Code CLI startup flow, a crash before auto-update is far costlier to recover from than later bugs, yet the startup path loaded most components so unrelated exceptions could crash startup. The fix was shrinking the startup path to the minimal set of components required to boot.
> - By early November, 96% of changes across these repositories landed with one or zero humans in the loop, and roughly one-third shipped with no human review at all (where policy allowed).

## The outer loop（外循环）

> [en] The outer loop

- 每天查看可靠性、事故、bug、回滚等数据，用它们指导分类器，并不断迭代；建立评估基线来发现问题时，再回头更新分类器。
- 每 1,000 个合并改动的回滚数从 6 月的 4.9 降到 10 月的 1.6。
- 过去三个月，Claude 聊天 API 的可用性从 99.76% 升到 99.988%，Claude Code API 从 99.82% 升到 99.985%。

> [en]
> - Review reliability, incident, bug, and revert data daily to guide and iterate on classifiers; whenever an evaluation baseline surfaces a gap, feed it back to update the classifiers.
> - Reverts per 1,000 merged changes fell from 4.9 in June to 1.6 in October.
> - Over the prior three months, Claude chat API availability rose from 99.76% to 99.988%, and Claude Code API availability rose from 99.82% to 99.985%.

## Letting teams write their own policies（让团队编写自己的策略）

> [en] Letting teams write their own policies

- 跨产品的统一风险分类行不通，对不同产品（CLI、桌面应用、API、后端服务）要么过严要么过松。
- 现在有覆盖大部分代码的默认策略，项目和团队可以覆盖部分风险分类；策略或分类器的变更仍遵循统一流程。支持嵌套策略文件。
- 团队构建的自定义分类器包括：风险、架构不变量、是否包含需要人决定的决策、是否属于事故应急（break glass，可放宽部分规则）。安全团队用一种变体快速合入大批漏洞修复。

> [en]
> - A single cross-product risk taxonomy does not work—it ends up either too strict or too loose across CLI, desktop app, API, and backend services.
> - A default policy now covers most code while projects and teams can override specific risk classifications; changes to policies or classifiers still go through a unified process, with support for nested policy files.
> - Custom classifiers built by teams cover risk, architectural invariants, whether a PR contains decisions requiring human judgment, and incident response ("break glass" exceptions that relax certain rules). The security team used one variant to land a large batch of vulnerability fixes quickly.

## From approval to merge 与 Focusing on developer experience

> [en] From approval to merge & Focusing on developer experience

- PR Steward 处理合并冲突和失败测试，自身不审批、不合并；如果 main 被某个改动弄坏，它会等 main 修好后再更新其他分支。
- claude.ai 网页端：等待审批的中位时间从约三个月前的 5 小时降到 2 小时，落地到生产从 11 小时降到 4 小时，首次推送到生产从 21 小时降到 8 小时。
- 人参与的是真正的代码审查问题：这是不是该解决的问题、方法对不对、约束和取舍是什么。

> [en]
> - PR Steward resolves merge conflicts and failing tests without approving or merging PRs itself; if a change breaks `main`, it waits until `main` is fixed before updating other branches.
> - On claude.ai web, median wait time for approval fell from 5 hours three months earlier to 2 hours, land-to-production dropped from 11 hours to 4 hours, and first-push-to-production dropped from 21 hours to 8 hours.
> - Humans focus on the real code review questions: whether this is the right problem to solve, whether the approach is sound, and what constraints and trade-offs apply.
