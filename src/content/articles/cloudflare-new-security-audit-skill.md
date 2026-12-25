---
title: "Open-sourcing the new security-audit skill: Built from the bugs we found and the ones we missed"
title_tr: "开源新版安全审计技能：来自我们找到的和漏掉的漏洞"
author: "Dan Jones（Cloudflare）"
source_url: "https://blog.cloudflare.com/new-security-audit-skill/"
published: "2026-12-09"
lang: "en"
tags: ["Skills", "AI Engineering", "Security", "Open Source"]
mode: "summary"
takeaways:
  problem: "安全团队要赶在借助 AI 的攻击者之前发现并修复漏洞。Cloudflare 6 月开源了 security-audit-skill，后来成为 GitHub 上星标最多的安全技能，超过 8 万星。但第一版把整场审计交给模型：覆盖所有攻击类别、自查发现、记住还没看过的地方。有的运行做到了，有的没有，从外面看不出拿到的是哪一种；模型还会编造证据，例如声称「成功执行」了一次根本没运行的漏洞利用，第二个模型读了也表示同意。作者的判断是：提示词只能请求，无法强制。"
  viewpoints:
    - "新版与其说是技能，不如说是伪装成技能的 harness：计划、拆分、合并和报告由脚本完成，模型只负责审查和核查。"
    - "要修的是不变量，而不只是那个 bug：找出代码暗中依赖的规则，例如「请求数据永远不会到达类加载器」，让代码强制执行它，而不是只堵住已知的那条路径。"
    - "每个「低危」都可能是攻击者的第二步：攻击者不会先看 CVSS 分数，一份写着「需要事先访问」的报告，意思只是它是第二步。一长串已知的低危漏洞，就是等着被人串起来的攻击面。"
    - "不需要专门的网络安全模型，可以在你已有的现代前沿模型上运行；审计一个典型服务的模型花费约 15 到 100 美元。"
  solutions:
    - "流程：先读仓库，提前告知会运行多少个 Agent、大约需要多久；把代码拆成小单元，每个单元交给一个只读审查者，只看与这段代码匹配的漏洞类别；每个审查者做两遍，一遍顺着现有代码，一遍寻找本该存在却缺失的检查；之后的跨单元检查跟进单个审查者无法定论的线索。"
    - "独立核查者回到源码逐条核实每个发现，要弄清谁能控制输入、输入被控制后会发生什么、还需要哪些前提；无法定论时给出「不清楚」，而不是猜测。能串起来的两个弱点会作为一条发现报告，按串联后能达到的影响评级，并指出最容易打断的环节。"
    - "知识来源：Cloudflare 自己数千条漏洞和事故记录；用两年公开披露、CVE 和 HackerOne 报告整理出的近 500 类攻击目录；仓库内附带的基准，含来自 90 个开源项目、90 份公开安全公告的 451 个案例。一份他们很看重的「常见引入 bug 方式」清单在基准上没有可测量的效果，已被删除。"
    - "效果：在 10 个自家仓库中，取 10 个已被修复的真实漏洞修复前的代码盲测，一次运行找到 7 个，找到第 8 个的关键部分，漏掉 2 个，漏掉的都在它没有读取的第三方库代码里；10 个仓库共花费 190 美元，约每个 19 美元。同一代码跑两次，对找到的已知漏洞一致率接近 90%，所测试的开源工具中第二一致的约 50%。"
    - "用法：新技能仍在 cloudflare/security-audit-skill，支持 OpenCode、Claude Code、Codex 和 oh-my-pi；用过旧版的可以要求「六阶段审计」得到原来的流程。日常可在每个 PR 上做 diff 审查，每天做增量审计（只重读改动部分，约为全量成本的五分之一），发布前或大功能之后做全量审计。"
  scope: "面向需要在代码库中系统性找漏洞的团队。作者说明它是 AI 而非魔法，在你的代码库上不一定总能正确区分「攻击者现在就能利用」和「需要另一个漏洞配合」的问题；同一份代码多跑几次，每次仍会发现上次没发现的东西。"
takeaways_en:
  problem: "Security teams need to find and fix vulnerabilities ahead of AI-assisted attackers. Cloudflare open-sourced security-audit-skill in June, and it became the most-starred security skill on GitHub with over 80k stars. Yet v1 handed the entire audit to the model—covering every attack class, self-verifying findings, and remembering what it hadn't read yet. Some runs succeeded and others didn't, with no way to tell from the outside; models even fabricated evidence, such as claiming to have \"successfully executed\" an exploit they never ran, with a second model reading the claim and agreeing. The author's takeaway: prompts can only ask, never enforce."
  viewpoints:
    - "The new release is less a skill and more a harness disguised as a skill: scripts handle planning, chunking, merging, and reporting, while the model only does reviewing and verification."
    - "Fix invariants, not just the individual bug: identify the rule the code implicitly relies on—such as \"request data never reaches a class loader\"—and enforce it in code rather than plugging only the one known path."
    - "Every \"low severity\" bug can be an attacker's step two: attackers do not check CVSS scores first, and a report saying \"requires prior access\" just means it is step two. A long list of known low-severity bugs is an attack surface waiting to be chained."
    - "No specialized cybersecurity model is needed—it runs on modern frontier models you already use, costing roughly $15 to $100 in model spend to audit a typical service."
  solutions:
    - "Pipeline: first inspect the repo and report upfront how many agents will run and roughly how long it will take; split the code into small units, assigning each to a read-only reviewer focused only on vulnerability classes relevant to that code; each reviewer makes two passes—one tracing existing code, one hunting for missing checks that should be there—followed by cross-unit passes to trace leads no single reviewer could resolve."
    - "Independent verifiers return to the source code to check every finding one by one, determining who controls the input, what happens once controlled, and what preconditions remain; when inconclusive, they report \"unclear\" rather than guessing. Two weaknesses that chain together are reported as a single finding rated by their combined impact, highlighting the easiest link to break."
    - "Knowledge sources: thousands of Cloudflare's own vulnerability and incident records; a catalog of nearly 500 attack classes compiled from two years of public disclosures, CVEs, and HackerOne reports; and an in-repo benchmark of 451 cases from 90 open-source projects and 90 public security advisories. A prized checklist of \"common ways bugs get introduced\" showed no measurable effect on the benchmark and was deleted."
    - "Results: in a blind test on pre-fix code across 10 internal repos containing 10 real fixed vulnerabilities, a single run found 7, caught the critical piece of an 8th, and missed 2—both inside unread third-party library code—for $190 total (~$19 per repo). Running twice on the same code achieved nearly 90% consistency on known vulnerabilities, versus ~50% for the next most consistent open-source tool tested."
    - "Usage: the new skill remains at cloudflare/security-audit-skill and supports OpenCode, Claude Code, Codex, and oh-my-pi; users of v1 can ask for the \"six-phase audit\" to get the original flow. Day-to-day, run diff reviews on every PR, daily incremental audits (re-reading only changed code at roughly one-fifth of full cost), and full audits before releases or after major features."
  scope: "Aimed at teams systematically hunting for vulnerabilities in codebases. The author emphasizes it is AI, not magic—it won't always accurately distinguish \"exploitable right now\" from \"needs another bug to chain\" in your codebase, and multiple runs on the same code will still turn up findings previous runs missed."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Open-sourcing the new security-audit skill](https://blog.cloudflare.com/new-security-audit-skill/)（Dan Jones，Cloudflare，2026-12-09）。

> [en] This is a structured reading summary organized in the order of the original sections, with all rights belonging to the original author. Read the full post: [Open-sourcing the new security-audit skill](https://blog.cloudflare.com/new-security-audit-skill/) (Dan Jones, Cloudflare, 2026-12-09).

## 开头

> [en] Introduction

- 6 月开源的 security-audit-skill 已成为 GitHub 上星标最多的安全技能，超过 8 万星。这次发布的新版基于他们在源码中找漏洞的全部经验。
- 新版不依赖专门的网络安全模型；一次典型服务的完整审计模型花费约 15 到 100 美元。
- 作者回应了他们此前「技能不够用」的说法：新版其实是伪装成技能的 harness，比第一版高效得多，已在内部服务上大规模运行。

> [en]
> - Open-sourced in June, `security-audit-skill` became the most-starred security skill on GitHub with over 80k stars. This new version distills everything Cloudflare has learned from hunting vulnerabilities in source code.
> - The new version does not rely on a specialized cybersecurity model; a full audit of a typical service costs roughly $15 to $100 in model spend.
> - Addressing their earlier remark that "skills aren't enough," the author explains that the new version is really a harness disguised as a skill—far more effective than v1 and already running at scale on internal services.

## 修不变量，而不只是修 bug

> [en] Fix Invariants, Not Just Bugs

- AI 读代码比人快，不会厌倦。Cloudflare 在自家漏洞赏金报告中已经看到 AI 驱动的漏洞利用。
- 要找出代码暗中依赖的规则并让代码强制执行。Spring4Shell 是 2010 年的一处修复只堵住一条路径，后来 Java 增加另一条路径被绕过；Log4Shell 的查找功能作为预期行为存在了八年。
- 正确执行规则通常只需在数据被使用的地方加几行，往往比开会讨论漏洞能否利用更便宜。

> [en]
> - AI reads code faster than humans and never gets bored. Cloudflare is already seeing AI-driven exploits in its own bug bounty submissions.
> - Identify the implicit rules your code relies on and enforce them in code. Spring4Shell bypassed a 2010 fix that had only closed one path once Java added another; Log4Shell's lookup behavior existed as an intended feature for eight years.
> - Enforcing the rule properly usually takes just a few lines where the data is consumed—often cheaper than holding a meeting to debate exploitability.

## 每个「低危」都是某个攻击者的第二步

> [en] Every "Low Severity" Bug Is Some Attacker's Step Two

- 作者负责 Cloudflare 红队，也在负责 Agent 化的漏洞挖掘。红队不在乎漏洞的严重级别标签，只要能离目标更近就会使用。
- 串联漏洞过去需要耐心，现在模型能大规模、快速地完成这些繁琐工作。
- 已知低危漏洞的长清单就是攻击面。无法清除所有弱点，但去掉大部分，会让攻击者难得多。

> [en]
> - The author leads Cloudflare's red team as well as agentic vulnerability discovery. Red teams do not care about severity labels—if a bug gets them closer to the objective, they will use it.
> - Chaining vulnerabilities used to require patience; now models can grind through that tedious work rapidly at scale.
> - A long backlog of known low-severity bugs is itself an attack surface. You cannot eliminate every weakness, but removing most of them makes an attacker's job far harder.

## 我们构建了什么

> [en] What We Built

- 第一版依赖模型执行整场审计，运行质量不稳定且无法从外部判断，模型还会编造证据。
- 新版把 harness 移进技能：仍用「security audit this codebase」这样的请求触发，但之后大部分工作由代码完成。
- 代码被拆成小单元，只读审查者各做两遍；跨单元检查处理跨文件的问题；独立核查者逐条回到源码核实，无法定论时标为「不清楚」。
- 可以提供威胁模型文件；有在 CI 中逐个审查变更的模式。Cloudflare 在内部仓库的每个合并请求上运行它。
- 第一版在一个 Agent 会话里用大量子 Agent 完成整场审计；新版用脚本做计划、拆分、合并和报告，模型只做审查和核查。

> [en]
> - Version 1 relied on the model to run the entire audit, producing inconsistent runs that looked indistinguishable from outside, with models even fabricating evidence.
> - The new version moves the harness inside the skill: you still trigger it with a prompt like `"security audit this codebase"`, but code handles most of the execution afterward.
> - Code is split into small units, with read-only reviewers running two passes each; cross-unit checks trace multi-file issues; independent verifiers return to the source for every finding and mark inconclusive items as "unclear."
> - It accepts an optional threat model file and includes a mode for reviewing individual changes in CI; Cloudflare runs it on every merge request in its internal repos.
> - Whereas v1 ran the entire audit inside one agent session spawning lots of subagents, the new version uses scripts for planning, chunking, merging, and reporting, leaving only reviewing and verification to the model.

## 知识从哪里来

> [en] Where the Knowledge Comes From

- 自家数千条漏洞和事故记录；两年公开披露整理出的近 500 类攻击目录；仓库内 451 个案例的基准。
- 模型其实已经知道大多数漏洞类型，难点是把正确的知识放到正在看相关代码的审查者面前。
- 一份约十种「变更引入 bug 的常见方式」清单在基准上没有可测量的效果，已被删除。

> [en]
> - Thousands of internal vulnerability and incident records; a catalog of nearly 500 attack classes distilled from two years of public disclosures; and a 451-case benchmark included in the repo.
> - Models already know most vulnerability classes—the hard part is putting the right knowledge in front of the reviewer looking at the relevant code.
> - A list of about ten "common ways changes introduce bugs" showed no measurable impact on the benchmark and was removed.

## 效果如何

> [en] How Well It Works

- 10 个自家仓库、10 个真实漏洞的盲测：找到 7 个，找到第 8 个的关键部分，漏掉 2 个（均为未读取的第三方库代码）；共 190 美元。
- 两次运行一致率接近 90%，对比工具中第二高的约 50%；还发现了旧版技能和开源替代品都没找到的其他漏洞。
- 在支持的各个 harness 中，用同一句提示词、现代前沿模型和中等推理强度，每次完成的运行都找到了同一组已知漏洞。

> [en]
> - Blind test across 10 internal repos with 10 real vulnerabilities: found 7, caught the critical piece of an 8th, and missed 2 (both in unread third-party library code), for $190 total.
> - Run-to-run consistency was nearly 90%, compared to ~50% for the runner-up among tested tools; it also uncovered additional bugs missed by v1 and open-source alternatives.
> - Across every supported harness, using the same single prompt, a modern frontier model, and medium reasoning effort, every completed run found the same set of known vulnerabilities.

## 如何处理发现的问题

> [en] How to Handle What It Finds

- 报告按严重程度排序，把串联作为单独发现，并尝试按「攻击者现在能做什么」评级。
- 顺序：先修现在就能触达的严重和高危问题，以及能打断通往它们的串联的问题；再处理紧邻攻击者已能触达之处的弱点；再处理频繁变更或由 Agent 编写的代码中的不变量；最后制定计划把其余问题清零。
- 内部已有流水线提出补丁、前后测试，再交给人审查；审查仍是慢的一环。

> [en]
> - Reports are ranked by severity, surface chains as single findings, and attempt to grade by "what an attacker can do right now."
> - Prioritization order: first fix currently reachable critical and high issues plus any bug that breaks a chain to them; next tackle weaknesses right next to attacker-reachable surfaces; then enforce invariants in fast-changing or agent-written code; finally schedule a burn-down plan for the rest.
> - Internally, a pipeline already proposes patches and runs before/after tests before handing them to humans—human review remains the slow step.
