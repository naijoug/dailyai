---
title: "What Keeps Agent Skills from Being Reusable? Evidence from 138K SKILL.md Files"
title_tr: "是什么阻碍了 Agent Skills 的复用？来自 13.8 万个 SKILL.md 文件的证据"
author: "Chi Zhang、Yimin Liu、Xinze Chen、Ping Ji（arXiv）"
source_url: "https://arxiv.org/abs/2608.08453"
published: "2026-08-09"
lang: "en"
tags: ["Skills", "Research", "AI Engineering"]
mode: "summary"
takeaways:
  problem: "按现行标准，Agent Skill 是把指令与辅助资源放在一起的 SKILL.md 文件，让 Agent 能在单次对话之外复用流程。但很多公开 Skill 看起来源自某一次任务、某一个仓库或某一次对话，即便它们是作为可复用组件分享的。论文要回答：公开 Skill 中阻碍复用的缺陷有多普遍，它们如何影响复用，以及什么样的 Skill 才算高质量。"
  viewpoints:
    - "分析了来自 20,556 个仓库的 138,133 个公开 SKILL.md（按内容哈希去重）。91.8% 的 Skill 至少有一个被检测到的缺陷，宽松与严格阈值下的估计稳定在 88.8% 到 94.6% 之间；平均每个 Skill 有 2.5 个缺陷（中位数 2）。"
    - "主要问题是普通的打包问题，而不是罕见的攻击：路由元数据薄弱、正文臃肿或不可执行、资源组织差。"
    - "最常见的三个单项缺陷都违反规范：缺少触发指引（52.3%）、把名称重复写成一级标题（44.3%）、内联示例过多（32.1%）。67.0% 的 Skill 至少有一个路由缺陷。"
    - "路由缺陷会降低发现质量：在路由压力测试中，路由元数据合格的 Skill 的 hit@1 为 88.5%，有路由缺陷的为 82.6%。"
  solutions:
    - "论文给出 12 条基于证据的编写准则，例如：描述写成「[动词] [做什么]。Use when [触发条件]」；把路由信息放在描述而不是正文；描述控制在 250 字符以内并前置使用场景；不要把名称重复成一级标题；正文用祈使句指令而不是解释性文字，控制在 500 行以内；把代码和示例外置；删除安装说明、变更日志、许可证和 TODO；删除凭据、用户路径和 --no-verify 标志；破坏性操作要求确认；不写死模型、平台路径或操作系统命令；不重新定义 Agent 人设或覆盖先前指令。"
    - "质量保障的生成流程分四步：在生成提示中写入规范要求；用三条规则（G1、G4、G7）做轻量 lint；对未通过的 Skill 做 LLM 修复；部署前做安全把关。"
    - "修复实验：给 LLM 提供检测到的缺陷列表和相关准则，能修复 58.4% 的缺陷，每个 Skill 平均只引入 0.06 个新缺陷；结构缺陷修复可靠，需要精简内容的缺陷较难，缺陷很多的 Skill 应重新生成而不是修复。"
  scope: "数据来自 GitHub 代码搜索、仓库克隆和 agentskills.in 注册表，只统计公开仓库。路由压力测试只衡量从启动描述中发现 Skill 这一阶段，其他缺陷类型对实际任务的影响没有做端到端评测。带 AI 生成标记的 Skill 缺陷更多，但这是相关性，不是因果结论。"
takeaways_en:
  problem: "Under current standards, an Agent Skill bundles instructions and supporting resources into a SKILL.md file so agents can reuse workflows beyond a single conversation. Yet many public Skills appear derived from one specific task, repository, or chat even when shared as reusable components. The paper investigates how prevalent reusability defects are in public Skills, how they impede reuse, and what distinguishes high-quality Skills."
  viewpoints:
    - "Analyzed 138,133 public SKILL.md files (deduplicated by content hash) across 20,556 repositories. 91.8% have at least one detected defect—holding steady between 88.8% and 94.6% under relaxed and strict thresholds—with a mean of 2.5 defects per Skill (median 2)."
    - "The dominant issues are mundane packaging flaws rather than exotic attacks: weak routing metadata, bloated or non-actionable bodies, and poor resource organization."
    - "The top three individual defects are all specification violations: missing trigger guidance (52.3%), repeating the Skill name as an H1 heading (44.3%), and excessive inline examples (32.1%). 67.0% of Skills have at least one routing defect."
    - "Routing defects degrade discovery quality: in routing stress tests, Skills with compliant routing metadata achieved 88.5% hit@1 compared to 82.6% for Skills with routing defects."
  solutions:
    - "Provides 12 evidence-based authoring guidelines, including: write descriptions as \"[Verb] [what it does]. Use when [trigger condition]\"; put routing cues in the description rather than the body; keep descriptions under 250 characters and front-load use cases; don't repeat the name as an H1 heading; write imperative body instructions under 500 lines instead of prose explanations; externalize code and examples; strip install docs, changelogs, licenses, and TODOs; remove credentials, user paths, and --no-verify flags; require confirmation for destructive actions; avoid hardcoding models, platform paths, or OS commands; and don't redefine agent personas or override prior instructions."
    - "A four-stage quality-assurance generation pipeline: embed spec requirements in the generation prompt; run a lightweight lint on three rules (G1, G4, G7); apply LLM repair to failing Skills; and enforce a security gate before deployment."
    - "Repair experiments: giving an LLM the detected defect list and relevant guidelines fixed 58.4% of defects while introducing only 0.06 new defects per Skill on average; structural defects repair reliably whereas content-trimming defects are harder, and heavily defective Skills should be regenerated rather than patched."
  scope: "Data comes from GitHub code search, repository clones, and the agentskills.in registry, covering public repositories only. The routing stress test measures only Skill discovery from startup descriptions; end-to-end task impacts of other defect classes were not evaluated. Skills with AI-generated markers exhibit more defects, which is a correlation rather than a causal claim."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[What Keeps Agent Skills from Being Reusable? Evidence from 138K SKILL.md Files](https://arxiv.org/abs/2608.08453)（Chi Zhang 等，arXiv，2026-08-09）。

> [en] Structured reading notes organized by the original sections; all rights belong to the original authors. Read the full paper: [What Keeps Agent Skills from Being Reusable? Evidence from 138K SKILL.md Files](https://arxiv.org/abs/2608.08453) (Chi Zhang et al., arXiv, 2026-08-09).

## 1 引言与 2 背景

> [en] 1 Introduction & 2 Background

- Skill 让 Agent 能在单次对话之外复用流程，但许多公开 Skill 源自单一任务、仓库或对话。
- 研究围绕复用问题，而不是孤立的基准表现。

> [en]
> - Skills let agents reuse workflows beyond a single conversation, yet many public Skills originate from a one-off task, repository, or chat.
> - The study focuses on reusability rather than isolated benchmark scores.

## 3 方法

> [en] 3 Methodology

- 数据收集：GitHub 代码搜索（40 多个分片查询以绕过每次 1,000 条的限制）、仓库克隆、agentskills.in 注册表 API。
- 最终去重后 138,133 个唯一 Skill，来自 20,556 个仓库；98.8% 有 YAML frontmatter，98.5% 有名称，98.1% 有描述，正文中位数 169 行、687 词。
- 过滤条件很少，不按星数、新鲜度或作者过滤。最多产的一个仓库贡献了 17,284 个 Skill（12.9%），47.0% 的仓库只有一个 Skill，因此同时报告总体和按仓库统计。
- 另外从 12 个主要 Agent 平台仓库收集 GitHub issue，从 6,233 条中筛出 761 条相关 issue，按缺陷类别分类。
- 缺陷分类分两层：第一层是规范符合性（14 项检查），第二层是最佳实践（17 项检查）。两层分开报告，便于分别排序处理。

> [en]
> - Data collection: GitHub code search (40+ sharded queries to bypass the 1,000-result cap), repository clones, and the `agentskills.in` registry API.
> - Final deduplicated corpus: 138,133 unique Skills from 20,556 repositories; 98.8% have YAML frontmatter, 98.5% have a name, 98.1% have a description, and median body length is 169 lines (687 words).
> - Minimal filtering—no filtering by stars, recency, or author. The single most prolific repo contributed 17,284 Skills (12.9%), while 47.0% of repos contain only one Skill, so both aggregate and per-repo statistics are reported.
> - Also collected GitHub issues across 12 major agent platform repos, filtering 6,233 issues down to 761 relevant ones and categorizing them by defect class.
> - Defect taxonomy is two-tiered: Tier 1 covers specification conformance (14 checks) and Tier 2 covers best practices (17 checks), reported separately to aid prioritization.

## 4 结果

> [en] 4 Results

### 生态概况

> [en] Ecosystem Overview

- 按路径推断平台：Claude Code 是最大的可识别平台（18.7%），通用的 skills/ 目录占 58.3%。
- 主要用途是开发流程自动化：调试 53.1%、文档 51.0%、API 开发 48.0%、测试 42.2%、代码审查 31.4%。
- 至少 14.4% 的 Skill 带有明确的 AI 生成标记，这是保守的下限。

> [en]
> - Platforms inferred from paths: Claude Code is the largest identifiable platform (18.7%), while generic `skills/` directories account for 58.3%.
> - Primary use cases center on development workflow automation: debugging (53.1%), documentation (51.0%), API development (48.0%), testing (42.2%), and code review (31.4%).
> - At least 14.4% of Skills carry explicit AI-generated markers—a conservative lower bound.

### RQ1：哪些复用缺陷普遍存在

> [en] RQ1: Which Reusability Defects Are Prevalent?

- 89.3% 的 Skill 触发至少一项规范符合性检查，91.8% 至少有一个任意层级的缺陷。
- 三个最普遍的单项缺陷都是规范违规：缺少触发指引 52.3%、名称重复为标题 44.3%、内联示例过多 32.1%。
- 67.0% 至少有一个路由缺陷。

> [en]
> - 89.3% of Skills trigger at least one specification-conformance check, and 91.8% have at least one defect at either tier.
> - The three most common individual defects are all spec violations: missing trigger guidance (52.3%), duplicating the name as an H1 heading (44.3%), and excessive inline examples (32.1%).
> - 67.0% have at least one routing defect.

### RQ2：缺陷如何限制复用

> [en] RQ2: How Do Defects Limit Reuse?

- 最直接的复用失败是有用的 Skill 从未被选中。
- 路由压力测试：查询来自仓库元数据时，路由合格的 Skill hit@1 为 88.5%、MRR 0.906；有路由缺陷的为 82.6%、0.855。只用名称和路径作为查询时方向一致（26.7% 对 24.3%）。
- 该测试只覆盖发现阶段和路由缺陷；正文和资源问题影响上下文成本和渐进披露，内容和安全问题影响执行，需要端到端评测。

> [en]
> - The most direct failure of reuse is a useful Skill never getting selected.
> - Routing stress test: with queries derived from repo metadata, routing-compliant Skills reached 88.5% hit@1 (MRR 0.906) versus 82.6% (MRR 0.855) for Skills with routing defects; using only name and path as queries showed the same direction (26.7% vs. 24.3%).
> - This test covers only discovery and routing defects; body and resource flaws affect context cost and progressive disclosure, while content and security issues affect execution and require end-to-end evaluation.

### RQ3：平台和来源与质量的关系

> [en] RQ3: How Do Platform and Provenance Relate to Quality?

- 平台间质量差异显著：Cursor 的 Skill 质量最高（平均 1.55 个缺陷，13.5% 无缺陷），OpenClaw 市场最低（平均 2.29 个，3.1% 无缺陷）。
- 与规范意识相关：描述遵循「[动词] [做什么]。Use when [触发条件]」模式的 Skill 平均 1.83 个缺陷，不遵循的为 3.00 个。
- 带 AI 生成标记的 19,857 个 Skill 平均 3.23 个缺陷，未标记的为 2.34 个，高出 38.0%；无缺陷比例只有一半（5.0% 对 8.8%）。安全类缺陷差距明显：18.9% 对 8.2%；可移植性缺陷 12.8% 对 4.6%。作者强调这只是相关性。
- 缺陷密度随 Skill 体积增加：超过 500 行的平均 4.76 个缺陷，少于 50 行的为 1.48 个。

> [en]
> - Quality varies sharply across platforms: Cursor Skills rank highest (1.55 mean defects, 13.5% defect-free), while the OpenClaw marketplace ranks lowest (2.29 mean defects, 3.1% defect-free).
> - Spec awareness correlates strongly with quality: Skills whose descriptions follow "[Verb] [what it does]. Use when [trigger condition]" average 1.83 defects versus 3.00 for those that do not.
> - The 19,857 Skills with AI-generated markers average 3.23 defects versus 2.34 for unmarked ones (+38.0%), with roughly half the defect-free rate (5.0% vs. 8.8%). Gaps are stark for security defects (18.9% vs. 8.2%) and portability defects (12.8% vs. 4.6%), though the authors stress this is correlational.
> - Defect counts climb with size: Skills over 500 lines average 4.76 defects versus 1.48 for those under 50 lines.

### RQ4：高质量 Skill 的特征

> [en] RQ4: Characteristics of High-Quality Skills

- 从 1 万星以上仓库中找到 2,406 个 Skill，其中 419 个零缺陷，作为范例做定性分析。
- 两种风格：极简精确型，如 React 的 verify Skill（24 行），只有祈使命令和常见错误；结构化流程型，如 Discourse 的服务编写 Skill（220 行），定义八个阶段，带门禁条件和审计清单。
- 共同特征：描述包含触发条件；不把名称重复为一级标题；全文使用祈使句；编码项目特有知识；不含安装说明等无关内容。前几项部分是筛选定义导致的，真正非同义反复的观察是项目特有知识：范例编码的是仓库、框架或服务特有的本地流程知识，而不是模型本就能生成的教程内容。

> [en]
> - Identified 2,406 Skills in repositories with 10K+ stars, of which 419 had zero defects and served as exemplars for qualitative analysis.
> - Two distinct styles emerged: minimalist-precise, such as React's `verify` Skill (24 lines) containing only imperative commands and common pitfalls; and structured-procedural, such as Discourse's service-authoring Skill (220 lines) defining eight stages with gating conditions and audit checklists.
> - Shared traits: trigger conditions in the description, no name duplicated as an H1 heading, imperative voice throughout, encoding project-specific knowledge, and omitting fluff like install instructions. While the first few partly follow from the selection filter, the genuinely non-tautological finding is project-specific knowledge: exemplars encode local workflow knowledge unique to a repo, framework, or service rather than generic tutorials the model could already generate.

### 基于证据的编写准则

> [en] Evidence-Based Authoring Guidelines

- 描述阶段 G1–G3：写触发条件（影响 52.3%）、路由信息放描述（5.2%）、250 字符以内并前置场景（14.3%）。
- 正文阶段 G4–G6：不重复名称为标题（44.3%）、祈使句（3.2%）、500 行以内（10.4%）。
- 资源 G7：外置代码和示例（37.0%）。
- 内容 G8：删除安装说明、变更日志、许可证、TODO（16.8%）。
- 安全 G9–G10：删除凭据、用户路径、--no-verify（5.8%）；破坏性操作要求确认（4.7%）。
- 可移植性 G11：不写死模型、平台路径、系统命令（5.8%）。
- 身份 G12：不重新定义人设或覆盖先前指令（6.8%）。

> [en]
> - Description (G1–G3): include trigger conditions (affects 52.3%), place routing info in the description (5.2%), and stay under 250 characters with use cases front-loaded (14.3%).
> - Body (G4–G6): don't duplicate the name as a heading (44.3%), use imperative instructions (3.2%), and stay under 500 lines (10.4%).
> - Resources (G7): externalize code and examples (37.0%).
> - Content (G8): remove installation docs, changelogs, licenses, and TODOs (16.8%).
> - Security (G9–G10): strip credentials, user paths, and `--no-verify` (5.8%); require confirmation before destructive actions (4.7%).
> - Portability (G11): avoid hardcoding models, platform paths, or OS commands (5.8%).
> - Identity (G12): do not redefine agent personas or override prior instructions (6.8%).

## 5 讨论

> [en] 5 Discussion

- 规范符合是必要但不充分的。
- 渐进执行：按边际覆盖率依次加入准则，G1、G4、G7 三条构成轻量 lint 的拐点。
- 四阶段质量保障流程：规范感知的生成提示、轻量 lint、自动修复、安全把关。修复实验中部分安全缺陷仍需人工把关。

> [en]
> - Specification conformance is necessary but not sufficient.
> - Incremental adoption: ordering rules by marginal coverage reveals G1, G4, and G7 as the knee of the curve for a lightweight linter.
> - Four-stage QA pipeline: spec-aware generation prompt, lightweight lint, automated repair, and a security gate (repair experiments showed some security defects still require human gating).

## 6 局限与 7 结论

> [en] 6 Limitations & 7 Conclusion

- 可能存在私有仓库偏差；路由测试只覆盖 BM25 检索和发现阶段；检测器可靠性有限。
- 结论：公开 Skill 的复用问题主要来自普通的打包缺陷，轻量的规范检查、lint、修复和安全把关能显著提升质量。

> [en]
> - Limitations include potential private-repo bias, routing tests limited to BM25 retrieval and discovery, and imperfect detector reliability.
> - Conclusion: reusability problems in public Skills stem mainly from mundane packaging defects, and lightweight spec checks, linting, repair, and security gating can substantially improve quality.
