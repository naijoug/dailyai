---
title: "We are entering the software singularity"
title_tr: "我们正在进入软件奇点"
author: "Boris Cherny"
handle: "bcherny"
source_url: "https://borischerny.com/ai/2026/12/21/software-singularity.html"
published: "2026-12-21"
lang: "en"
day: "2026-12-22"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "随着大模型编程能力呈指数级提升，传统以手写代码、长期路线图和大型团队协作为核心的软件工程范式正在失效，工程师与组织需要重新理解自身角色与瓶颈所在。"
  viewpoints:
    - "软件编程已历经三个时代：机器码与汇编（1948–1957）、高级语言（1957–2024）以及提示词驱动 AI（2024–至今），核心驱动力是意图到机器执行之间的「摩擦（交易成本）」数量级下降。"
    - "模型可独立完成的任务时长已从 2025 年 3 月的约 50 分钟跃升至如今的 30–40 小时，Anthropic 内部合并代码已接近 100% 由 Claude 编写，产品工程师人均产出提升至两年前的 10–100 倍。"
    - "软件工程的重心已从写代码转向清晰定义问题、高层系统设计与假设验证；我们正在进入「软件奇点」——构建软件的速度开始快于规划软件的速度。"
  solutions:
    - "把每一次线上故障和模型失误沉淀为自动化测试用例与回归流程，持续消除设计、权限审批、代码审查、合并与安全审核等环节的瓶颈。"
    - "利用「基础设施即代码」让模型获得双重杠杆：既写业务代码，又优化交付基础设施，加速代码上线。"
    - "放弃 6 个月以上的长期固定路线图，改为对齐共同目标与方法论后充分授权个人与小团队快速迭代。"
  scope: "适用于采用 AI 编程 Agent（如 Claude Code）的研发团队与技术负责人；作者也明确指出，涉及跨部门协调、非工程职能对齐或超大规模基础设施迁移的项目仍需较长周期与人工引导。"
takeaways_en:
  problem: "As LLM coding capabilities improve exponentially, traditional software engineering paradigms built around hand-written code, long-term roadmaps, and large team coordination are breaking down—forcing engineers and organizations to rethink their roles and real bottlenecks."
  viewpoints:
    - "Software programming has moved through three eras: machine code and assembly (1948–1957), high-level languages (1957–2024), and prompt-driven AI (2024–present), driven by order-of-magnitude drops in the \"friction (transaction cost)\" between human intent and machine execution."
    - "Autonomous task duration for models has jumped from roughly 50 minutes in March 2025 to 30–40 hours today; nearly 100% of merged code inside Anthropic is written by Claude, and per-engineer product output has risen 10–100x compared to two years ago."
    - "The center of gravity in software engineering has shifted from writing code to defining problems clearly, high-level system design, and hypothesis verification—we are entering the \"software singularity,\" where building software becomes faster than planning it."
  solutions:
    - "Turn every production incident and model mistake into automated test cases and regression workflows, systematically removing bottlenecks across design, permission approvals, code review, merging, and security review."
    - "Leverage \"infrastructure as code\" for double leverage: models write both application code and improvements to delivery infrastructure, accelerating how fast code ships."
    - "Abandon fixed roadmaps longer than 6 months; instead align on shared goals and methodology, then empower individuals and small teams to iterate rapidly."
  scope: "Relevant to engineering teams and tech leads adopting AI coding agents (such as Claude Code); the author also explicitly notes that projects requiring cross-department coordination, non-engineering alignment, or massive infrastructure migrations still need longer timelines and human guidance."
---

## 一、编程抽象的三个时代与「摩擦」下降

> [en] I. Three Eras of Programming Abstraction and Falling "Friction"

Boris Cherny 从 1948 年存储程序诞生讲起，用「表达同一程序所需代码量」作为衡量人类意图与机器执行之间**摩擦（friction / transaction cost）**的代理指标，将软件工程划分为三个时代：

> [en] Boris Cherny starts from the birth of the stored-program computer in 1948, using "lines of code needed to express the same program" as a proxy for the **friction (transaction cost)** between human intent and machine execution, dividing software engineering into three eras:

1. **机器码与汇编（1948–1957）**
2. **高级语言（1957–2024）**：把底层工作交给编译器后，抽象层级提高，编程门槛降低，反而扩大了程序员需求与软件覆盖的行业版图。
3. **提示词驱动 AI（2024–至今）**：自然语言（英语、日语、西班牙语等）成为新一代高级编程语言，摩擦再次下降一个数量级。

> [en]
> 1. **Machine code and assembly (1948–1957)**
> 2. **High-level languages (1957–2024)**: Offloading low-level work to compilers raised abstraction and lowered barriers, which paradoxically expanded demand for programmers and the industries software could reach.
> 3. **Prompt-driven AI (2024–present)**: Natural languages (English, Japanese, Spanish, etc.) become the next generation of high-level programming languages, dropping friction by another order of magnitude.

模型自主完成任务的跨度（以熟练人类工时计）从 2025 年 3 月的约 50 分钟扩展到如今的 30–40 小时，工作流也从手写代码演进到「Agent 管理 Agent」。

> [en] The span of tasks models can complete autonomously (measured in skilled human hours) expanded from roughly 50 minutes in March 2025 to 30–40 hours today, and workflows have evolved from hand-writing code to "agents managing agents."

<blockquote class="oquote">
<p>“We have gone from hardware, to machine code, to high level languages, to agents, to agents managing agents.”</p>
</blockquote>

## 二、Anthropic 一线数据：近 100% AI 写码与 10–100 倍产出

> [en] II. Frontline Data from Anthropic: Nearly 100% AI-Written Code and 10–100x Output

作者披露了 Anthropic 内部与行业的一线工程数据：

> [en] The author shares frontline engineering data from inside Anthropic and across the industry:

- 2025 年 2 月 Claude Code 刚发布时，Claude 仅贡献了 Anthropic 合并代码的低个位数比例；15 个月后超过 80%；如今已接近 100%，Boris 本人已超过一年未手写一行代码。Google 的 AI 新代码占比也在约一年半内增长三倍至四分之三。
- 在 Anthropic，一名产品工程师的产出已相当于两年前 10–100 名工程师，且在代码量暴增的同时，线上缺陷显著下降、可靠性与性能反而提升。
- 加速并非一帆风顺：作者举例自己在 3 月曾合并过一个导致 Claude 连续两周「健忘」的 Bug，它绕过了当时所有人工与自动化检查；事后回放审查时 Opus 4.6 仍未发现，直到十周后的 Opus 4.7 才捕获。团队的做法是**把每次失误转化为自动化测试与流程改进**。

> [en]
> - When Claude Code first launched in February 2025, Claude accounted for only a low single-digit share of merged code at Anthropic; 15 months later it passed 80%; today it is approaching 100%, and Boris himself has not hand-written a line of code in over a year. Google's share of AI-generated new code also tripled over roughly a year and a half to three-quarters.
> - At Anthropic, a single product engineer now produces the equivalent of 10–100 engineers two years ago—and even as code volume surged, production bugs dropped significantly while reliability and performance improved.
> - Acceleration was not without bumps: the author cites a bug he merged in March that made Claude "forgetful" for two straight weeks, slipping past every human and automated check at the time; in post-mortem replay reviews, Opus 4.6 still missed it, and it was only caught ten weeks later by Opus 4.7. The team's response is to **turn every mistake into automated tests and process improvements**.

## 三、双重杠杆、小团队与路线图的消亡

> [en] III. Double Leverage, Small Teams, and the Death of Roadmaps

研发提速来自技术与文化双轮驱动：

> [en] Engineering acceleration comes from both technology and culture:

- **基础设施的双重杠杆**：由于发布流水线、测试与安全审查本身都以代码表达，模型既能写业务代码，又能直接优化交付工具链，形成正向循环。
- **组织扁平化与个人边界扩张**：一两名工程师即可负责过去需要数十甚至数百人的产品线，甚至构建新的编程语言、浏览器与操作系统。
- **放弃长期路线图**：Claude Code 团队最初制定 6 个月路线图，先后缩短至 4–6 个月、2–3 个月、1 个月，如今已彻底放弃长期路线图，转而只设定目标与共同方法，由个人和小团队自主迭代。
- **残余瓶颈**：跨团队与非工程部门的沟通协调、组织流程，以及引导模型保持大型系统一致性的高阶人工把关，仍是当下主要的减速带。

> [en]
> - **Double leverage on infrastructure**: Because release pipelines, testing, and security reviews are themselves expressed as code, models can both write application code and directly optimize the delivery toolchain, creating a compounding flywheel.
> - **Flatter orgs and wider individual scope**: One or two engineers can now own product lines that previously required dozens or hundreds of people—even building new programming languages, browsers, and operating systems.
> - **Abandoning long-term roadmaps**: The Claude Code team started with 6-month roadmaps, shortened them to 4–6 months, then 2–3 months, then 1 month, and has now dropped long-term roadmaps entirely—setting only shared goals and methodology while individuals and small teams iterate autonomously.
> - **Remaining bottlenecks**: Cross-team and non-engineering coordination, organizational processes, and high-level human stewardship to keep models coherent across massive systems remain the main speed bumps today.

## 四、软件奇点：构建快于规划

> [en] IV. The Software Singularity: Building Faster Than Planning

作者认为，软件开发的主要工作已不再是编码本身，而是**讲清要解决什么产品问题、设计高层系统架构、建立验证假设的机制**，随后即可把执行交给 Claude，人则腾出精力构思下一个大想法。

> [en] The author argues that the core job of software development is no longer coding itself, but **articulating which product problem to solve, designing high-level system architecture, and building mechanisms to verify hypotheses**—after which execution goes to Claude, freeing humans to think up the next big idea.

<blockquote class="oquote">
<p>“We are entering the software singularity: the point at which software becomes faster to build than to plan.”</p>
</blockquote>

他指出，这一「软件奇点」比传统意义上的通用奇点更狭义——它不需要机器在所有方面超越人类，只需机器将想法变为可用软件的速度超过人类决定「下一步做什么」的速度，而如今的瓶颈已越来越取决于工程师自身的想象力。

> [en] He notes that this "software singularity" is narrower than a general technological singularity—it does not require machines to surpass humans in every domain, only for machines to turn ideas into working software faster than humans can decide "what to build next," leaving engineers' own imagination as the growing bottleneck.

---

*本文基于原文 [We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html)（Boris Cherny，2026-12-21）整理细读要点与少量短句引述，未转载全文。*

> [en] *This reading summary is based on the original essay [We are entering the software singularity](https://borischerny.com/ai/2026/12/21/software-singularity.html) (Boris Cherny, 2026-12-21), with key takeaways and brief verbatim quotes; the full text is not reproduced.*
