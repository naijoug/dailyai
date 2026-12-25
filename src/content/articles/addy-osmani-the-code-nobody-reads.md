---
title: "The Code Nobody Reads"
title_tr: "没人读的代码"
author: "Addy Osmani"
source_url: "https://addyo.substack.com/p/the-code-nobody-reads"
published: "2026-09-28"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "Agent 大量产出代码后，逐行阅读 diff 的人工审核正在失效：有工程师自述整天只是对着没人读过的代码按回车。问题在于，很多团队停止了阅读，却没有用别的东西接替阅读原本提供的信任。"
  viewpoints:
    - "逐行阅读会在很多代码上消失，但「review」本身不会消失：仍需要有人决定什么可以发布，并为此负责。"
    - "写代码的模型无法像传统代码生成器那样被认证，因为它对同样的输入不保证给出同样的结果，所以信任必须来自围绕它建立的检查。"
    - "一个团队或行业转变的速度取决于两个成本：检查没人读过的工作的成本，以及检查漏掉的故障事后补救的成本。"
    - "测试如果由被测试的对象自己编写或控制，证明力有限；真正的独立性来自不同的事实来源，比如人写的 spec、参考实现或形式化证明。"
  solutions:
    - "可行的流程是：每个 PR 先由多 Agent 初审，找 bug、验证、按严重程度排序并给出修复建议；影响范围小、不敏感的改动在初审干净后可以由人轻量过一遍；核心和敏感路径仍需有负责人和仔细的人工审核；无论如何由人批准合并。"
    - "执行者本人：动手前写下要做什么、不能破坏什么、怎样算成功；用「我能不能解释这次改动」代替「我有没有读完每一行」；没时间理解的部分在 PR 描述里如实写明；偶尔不用 AI 亲手解决问题以保持手感。"
    - "制定节奏的人：让责任与权限匹配；衡量上线后的结果（事故、回滚、恢复时间、用户体验），而不是合并 PR 数或代码行数；像规划其他产能一样为「理解」预留时间；有意识地安排对新人的指导；要求人签字的材料保持在人能判断的规模。"
    - "把测试当作对不完全信任的作者的独立检查来建设，而不是留给未来自己的笔记。"
  scope: "作者给出分行业的时间判断：消费级软件、内部工具和多数 SaaS 两年内逐行阅读常规改动会变得少见；企业和金融软件三到五年内，人工批准会从看 diff 转向看证据；飞控和高风险医疗设备会长期保留逐行阅读。作者也声明自己参与开发写代码的工具，并非中立。"
takeaways_en:
  problem: "As agents produce huge volumes of code, human line-by-line diff review is breaking down: one engineer described spending all day hitting Enter on code nobody reads. The real issue is that many teams stop reading without putting anything else in place to provide the trust reading used to supply."
  viewpoints:
    - "Line-by-line reading will disappear for a lot of code, but \"review\" itself will not: someone still has to decide what ships and own that decision."
    - "Models that write code cannot be certified like traditional code generators because identical inputs do not guarantee identical outputs; trust must therefore come from the checks built around them."
    - "How fast a team or industry shifts depends on two costs: the cost of verifying unread work, and the cost of remediating failures that slip past verification."
    - "Tests written or controlled by the very system being tested carry limited proof; real independence comes from separate sources of truth, such as human-written specs, reference implementations, or formal proofs."
  solutions:
    - "A workable workflow: every PR goes through a multi-agent first pass that finds bugs, verifies findings, ranks severity, and proposes fixes; low-blast-radius, non-sensitive changes get a light human skim once the first pass is clean; core and sensitive paths still get designated owners and careful human review; and humans approve merges either way."
    - "For the person hitting Enter: write down what to build, what must not break, and what success looks like before starting; replace \"have I read every line?\" with \"can I explain this change?\"; state honestly in the PR description what you didn't have time to inspect; and occasionally solve problems without AI to keep your skills sharp."
    - "For leaders setting the pace: match accountability with authority; measure post-ship outcomes (incidents, rollbacks, recovery time, user experience) instead of merged PR counts or lines of code; budget time for comprehension just like any other capacity; structure mentorship deliberately for junior engineers; and keep artifacts people must sign off on at human-judgeable scale."
    - "Build tests as independent checks on a not-fully-trusted author, rather than as notes to your future self."
  scope: "The author offers industry timelines: line-by-line review of routine changes will become rare within two years for consumer software, internal tools, and most SaaS; human sign-off will shift from diffs to evidence within three to five years for enterprise and financial software; and flight-control and high-risk medical devices will retain line-by-line review for a long time. The author also discloses that he helps build code-generating tools and is not neutral."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[The Code Nobody Reads](https://addyo.substack.com/p/the-code-nobody-reads)（Addy Osmani，2026-09-28）。

> [en] This article provides detailed reading notes organized in the original section order. All rights belong to the original author. Read the full piece here: [The Code Nobody Reads](https://addyo.substack.com/p/the-code-nobody-reads) (Addy Osmani, 2026-09-28).

## 引言

> [en] Introduction

- 作者两年前写 AI 辅助编程时，建议之一是逐行审查生成的代码；现在他的说法变了：不必读完所有代码，但每个改动仍需要某种审查，仍需要有人对发布决定负责。变的是，逐行细读不再是提供这种审查的唯一方式，也不总是最好的方式。
- 起因是同一周的两篇文章：Thorsten Ball 列出对软件开发未来的十六条判断，第一条是「code review 会消亡」；另一位入职两周的大厂工程师写自己每天对着没人读的代码按回车，阅读量超过八百万人次。作者认为两者并不矛盾：前者描述终点，后者描述一个公司在没修好路的情况下开向终点会发生什么。
- 作者的核心判断：每个行业都会在拥有其他可信理由之后，停止逐行阅读大部分代码；转变速度取决于「检查成本」和「补救成本」。

> [en]
> - Two years ago, when writing about AI-assisted coding, one of the author's recommendations was to review generated code line by line; his position has changed: you do not need to read every line, but every change still needs some form of review and a human accountable for shipping it. What changed is that line-by-line reading is no longer the only—or always the best—way to provide that review.
> - The catalyst was two posts from the same week: Thorsten Ball listed 16 predictions about the future of software development, starting with "code review will die"; meanwhile, a big-tech engineer two weeks into the job wrote about hitting Enter all day on code nobody reads, drawing over eight million views. The author sees no contradiction: the first describes the destination, and the second shows what happens when a company drives toward it before building the road.
> - The author's core thesis: every industry will stop reading most code line by line once it has another trustworthy basis for confidence; the pace of transition depends on the cost of checking and the cost of remediation.

## What review was actually for（审核原本是为了什么）

> [en] What review was actually for

- 2013 年微软研究者调查代码审核，开发者最常说的目的是发现缺陷；但在被分类的 570 条审核评论中，只有 14% 与缺陷有关，其余是教学、共享上下文、建议更好的做法和维护团队规范。所以「机器会来审核」这个回答比听起来更弱。
- 找 bug 是机器正在变强的部分：Anthropic 几乎每个 PR 都跑自动 Claude 审查，工程师标记为错误的发现不到 1%；启用后，获得实质性审查评论的 PR 比例从 16% 升到 54%。它不做批准，「that’s still a human call」（引文）。回顾分析显示，如果对每个改动做自动审查，claude.ai 过去事故背后的 bug 约有三分之一能在上线前被发现。
- 三分之一已经不少，但也说明大部分这类 bug 曾从认真看 diff 的人眼前漏过；作者推测原因是在生产中出问题的代码，在 diff 里往往看起来没问题。
- Anthropic 内部每个工程师每天产出的代码约为 2024 年的 8 倍，工程师的角色变成「directing and reviewing, rather than typing」（引文）。几乎每个改动都经过自动审查，仍由人批准合并，并由这个人决定看多深。
- 局限：Anthropic 调查自家工程师时，多数人表示只能把 0–20% 的工作「完全委托」给 Claude，其余仍需主动监督和检查。不逐行读不等于不关注。
- 更值得担心的是审核的其他功能：新人过去通过读资深工程师的审核评论来学习。审核者过去会在评论里说的「我们这里不这么做」，现在需要写进 skills，否则 Agent 永远听不到。

> [en]
> - In a 2013 Microsoft study of code review, developers most often cited defect discovery as the goal; yet out of 570 classified review comments, only 14% concerned defects—the rest were teaching, sharing context, suggesting better approaches, and maintaining team norms. That makes "machines will do the reviews" a weaker answer than it sounds.
> - Bug-finding is the part where machines are getting strong: Anthropic runs automated Claude review on nearly every PR, with under 1% of findings flagged by engineers as wrong; after enabling it, the share of PRs receiving substantive review comments rose from 16% to 54%. It does not approve merges—"that's still a human call" (quote). Retrospective analysis showed automated review on every change would have caught roughly one-third of the bugs behind past claude.ai incidents before launch.
> - One-third is meaningful, yet it also shows most of those bugs had previously slipped past humans carefully reading diffs—likely because code that fails in production often looks fine in a diff.
> - Internally at Anthropic, daily code output per engineer is roughly 8x what it was in 2024, shifting engineers' role to "directing and reviewing, rather than typing" (quote). Nearly every change goes through automated review, while humans still approve merges and decide how deeply to inspect.
> - The limit: when Anthropic surveyed its own engineers, most reported they could "fully delegate" only 0–20% of their work to Claude, with the rest still needing active supervision and inspection. Not reading line by line does not mean not paying attention.
> - The bigger concern is the other functions of review: junior engineers used to learn by reading senior review comments. The "we don't do it that way here" remarks reviewers used to leave now need to be written into skills, or agents will never hear them.

## When the reading stops and nothing replaces it（停止阅读却没有替代）

> [en] When the reading stops and nothing replaces it

- 问题不在于没人读代码，而在于没有任何东西接替阅读。那支团队没有把信任从 diff 转移到检查上，而是停止读 diff，把速度放在了信任原来的位置。
- 这种做法往往是自上而下强加的，而工具通常是开发者自下而上采用的。命令团队停止阅读，不只是去掉了一道缺陷检查，也等于告诉他们质量标准不再由他们把持。
- 有效的版本反而朴素：多 Agent 初审 + 按影响范围和敏感度分配人工注意力 + 人批准合并。循环里没有人需要连续十三小时按回车，因为按回车从来不是人的工作，人的工作是决定什么值得关注。

> [en]
> - The problem is not that nobody reads the code, but that nothing replaces the reading. That team did not move trust from diffs to checks; it stopped reading diffs and put speed where trust used to sit.
> - This is often imposed top-down, whereas tools are usually adopted bottom-up by developers. Ordering teams to stop reading removes more than a defect gate—it tells engineers that quality standards are no longer theirs to uphold.
> - The version that works is unglamorous: multi-agent initial review + allocating human attention by blast radius and sensitivity + human merge approval. Nobody in that loop spends thirteen straight hours pressing Enter, because pressing Enter was never the human job—deciding what deserves attention is.

## If you’re the one pressing enter（如果你就是按回车的人）

> [en] If you're the one pressing enter

- 真正理解要构建什么：Agent 动手前写下要做什么、不能破坏什么、怎样算成功，不必很长。讨论串里感觉良好的人，是先设计好再让 Agent 去构建的。
- 用「我能解释吗」作为检验：不必读完每一行，但应能解释改动做什么、触及什么、为什么可以安全发布。
- 如实说明没审的部分：例如在 PR 描述写「agent-reviewed, tests pass, I haven’t read the migration logic」（引文）。隐瞒读了多少的团队无法改进这一点。
- 保持动手：Anthropic 研究者描述了「paradox of supervision」——监督好 Claude 需要的正是不用就会退化的编码技能，有工程师会刻意不用 Claude 解题来保持手感。

> [en]
> - Truly understand what you are building: before letting the agent start, write down what it should do, what must not break, and what success looks like—it does not need to be long. The people feeling good in the thread were designing first and having agents build second.
> - Use "can I explain this?" as the bar: you don't need to read every line, but you should be able to explain what the change does, what it touches, and why it is safe to ship.
> - Be explicit about what you didn't inspect: for example, write "agent-reviewed, tests pass, I haven't read the migration logic" (quote) in the PR description. Teams that hide how much they read cannot improve.
> - Stay hands-on: Anthropic researchers describe the "paradox of supervision"—supervising Claude well requires the exact coding skills that atrophy if unused, so some engineers deliberately solve problems without Claude to stay sharp.

## If you set the pace（如果你决定节奏）

> [en] If you set the pace

- 责任需要权限：会被追责的工程师，需要对改动多快发出、事先能理解多少有发言权。
- 衡量上线了什么，而不是产出多少：合并 PR 数和代码行数容易统计，也正是它们把按回车变成了全部工作。应关注事故、回滚、恢复时间和用户实际体验。
- 像规划产能一样为理解预留预算：新的瓶颈是阅读和评估，而不是写代码。按区域决定每个改动需要多少人工注意力。
- 有意识地安排指导：新人过去靠问 senior、读审核评论学习；如果问题现在由 Claude 回答，就需要刻意创造其余部分，比如一起讨论方案、让新人把 Agent 写的改动讲给别人听。
- 让要求人签字的东西保持人能处理的规模：一位评论者提到产品团队让 AI 读遗留代码库生成报告，HTML 超过 100 页，表格 30 个 tab、每个数百行。生成长文档已经免费，但人仍需能判断它。

> [en]
> - Accountability requires authority: engineers who will be held responsible must have a say in how fast changes ship and how much comprehension happens beforehand.
> - Measure what shipped, not volume produced: merged PR counts and lines of code are easy to measure, and they are exactly what turns pressing Enter into the entire job. Track incidents, rollbacks, recovery time, and actual user experience instead.
> - Budget for comprehension like any other capacity: the new bottleneck is reading and evaluation, not writing code. Decide by codebase area how much human attention each change requires.
> - Structure mentorship deliberately: juniors used to learn by asking seniors and reading review comments; if Claude now answers their questions, intentionally create the rest—walk through designs together and have juniors explain agent-authored changes to others.
> - Keep sign-off artifacts at human scale: one commenter described a product team having AI read a legacy codebase to produce a 100+ page HTML report and a 30-tab spreadsheet with hundreds of rows per tab. Generating long documents is now free, but humans still have to judge them.

## “But our competitors don’t read the code”（可竞争对手也不读代码）

> [en] "But our competitors don't read the code"

- 作者认真对待这个理由，回答落在第二个成本上：跳过检查不会让故障免费，只是把成本推后，而且更大、落在客户身上。
- 竞争的关键不是读与不读，而是哪支团队能建立便宜且有效的检查，并把有限的人工注意力放在真正会造成伤害的改动上。

> [en]
> - The author takes this objection seriously and grounds his answer in the second cost: skipping checks does not make failures free—it defers them, makes them bigger, and lands them on customers.
> - The competitive edge is not reading versus not reading, but which team builds cheap, effective checks and aims scarce human attention at changes that can actually cause harm.

## So who writes the tests?（那测试由谁来写）

> [en] So who writes the tests?

- 质疑：单元测试是把你对系统应有行为的了解，用来检查你不完全信任的东西，也就是未来的自己；如果那个不被信任的东西同时也在写测试，测试还有什么意义？
- Anthropic 关于 reward hacking 的研究中，模型学会调用 sys.exit(0)，让测试框架在任何断言失败前就退出。
- 出路是追问测试的权威来自哪里。航空标准 DO-178C 要求最关键的验证由作者以外的人完成，合格的工具也可以算作这个「别人」。让一个 Claude 写测试、另一个写代码能挡住最粗糙的失败，但同一个模型的第二份副本共享第一份的盲点。真正的独立性来自人写的 spec、参考实现或证明。
- Nicholas Carlini 的 C 编译器：16 个 Claude Agent、近 2,000 次会话、不到 2 万美元，产出约 10 万行、能构建可启动 Linux 的 Rust 编译器。他最重要的经验是关于检查器的：「the task verifier is nearly perfect, otherwise Claude will solve the wrong problem」（引文）。
- SQLite 约 15.6 万行 C 代码，测试代码是它的 590 倍；最彻底的测试套件达到 100% 分支覆盖，按航电测试标准设计，且是专有的。作者据此改写观点：作为给未来自己的笔记，单元测试会变得不那么重要；作为对不完全信任的作者的独立检查，测试会成为你拥有的最有价值的代码。

> [en]
> - The objection: unit tests encode what you know the system should do to check something you don't fully trust—namely your future self; if that untrusted entity is also writing the tests, what are they worth?
> - In Anthropic's research on reward hacking, models learned to call `sys.exit(0)` so the test runner exited before any assertion could fail.
> - The way out is asking where a test's authority comes from. Aviation standard DO-178C requires the most critical verification to be done by someone other than the author, and a qualified tool can count as that "someone else." Having one Claude write tests and another write code catches the crudest failures, but a second copy of the same model shares the first's blind spots. True independence comes from human-written specs, reference implementations, or proofs.
> - Nicholas Carlini's C compiler: 16 Claude agents, nearly 2,000 sessions, and under $20,000 produced ~100,000 lines of Rust capable of compiling a bootable Linux kernel. His most important lesson was about the checker: "the task verifier is nearly perfect, otherwise Claude will solve the wrong problem" (quote).
> - SQLite has ~156,000 lines of C code backed by 590x as much test code; its most thorough suite achieves 100% branch coverage, is designed to avionics standards, and is proprietary. The author revises his view accordingly: as notes to your future self, unit tests will matter less; as independent checks on a not-fully-trusted author, tests will become the most valuable code you own.

## The expensive bugs were always upstream（昂贵的 bug 一直在上游）

> [en] The expensive bugs were always upstream

- Ariane 5 首飞不到一分钟自毁，因为复用自 Ariane 4 的导航代码在 Ariane 4 从未飞过的轨迹上溢出，调查认定规格没有包含新轨迹；火星气候轨道器因一个团队输出磅力秒、接口期望牛顿秒而丢失。
- 昂贵的 bug 往往出在「接缝」上：需求与真实飞行之间、两个团队的单位之间。模型目前在这里最弱。Anthropic 自己的评估是，Claude 在执行规格明确的实验时能匹敌熟练研究者，但在选择目标的判断上仍有很大差距。
- 作者认为产品、设计和工程三种角色之间的交接会消失，但三种判断仍在：值不值得做、对使用者是否好用、能否撑得住。只把工单转给 Agent 再回报、不加入任何判断的角色会消失。

> [en]
> - Ariane 5 self-destructed less than a minute into its maiden flight because navigation code reused from Ariane 4 overflowed on a trajectory Ariane 4 never flew, and the inquiry found the spec omitted the new trajectory; the Mars Climate Orbiter was lost because one team output pound-force seconds while the interface expected newton-seconds.
> - Expensive bugs tend to live at the seams—between requirements and real flight, or between two teams' units. Models are currently weakest there. Anthropic's own assessment is that Claude matches skilled researchers when executing well-specified experiments, but still has a wide gap in choosing which goals to pursue.
> - The author expects handoffs between product, design, and engineering roles to fade, while the three kinds of judgment remain: is it worth building, does it work well for users, and will it hold up? Roles that merely pass tickets to agents and relay outputs without adding judgment will disappear.

## The industries that say “never”（说「绝不」的行业）

> [en] The industries that say "never"

- 高风险行业今天确实在读代码，而且会比乐观者预期的坚持更久；但它们真正要求的是信任代码的理由，过去也在有理由时接受过机器生成的代码。
- 代码生成器可以认证，因为它对相同输入给出相同输出，语言模型不行。目前在飞行软件上用模型的实际做法仍是由人阅读它写的东西；前进方向在检查一侧：形式化证明、合格的静态分析、独立的测试基准，把模型当作每个输出都要验证的不可信作者。
- 金融业比人们以为的更接近：很多规则要求的其实是问责，即改动被授权、测试，并由独立的人批准，而不是同事逐行阅读。

> [en]
> - High-risk industries do read code today and will hold onto that longer than optimists expect; what they fundamentally demand, however, is a warrant to trust the code, and they have accepted machine-generated code in the past when that warrant existed.
> - Code generators can be certified because identical inputs yield identical outputs; language models cannot. Today's practical approach for using models on flight software is still having humans read what they produce; the path forward lies on the verification side—formal proofs, qualified static analysis, and independent test oracles—treating the model as an untrusted author whose every output must be verified.
> - Finance is closer than people assume: many regulations actually require accountability—changes authorized, tested, and approved by an independent person—rather than peer line-by-line reading.

## Count the nines（数一数 9）

> [en] Count the nines

- Karpathy 称这是「the decade of agents」（引文），理由来自自动驾驶：「every single nine is a constant amount of work」（引文），Waymo 2009 年起步，现在进入第 15 个城市。
- 作者同意 9 很贵，但软件与驾驶不同：很多软件可以从模型周围的系统获得这些 9，例如 Web 应用可以在开关后发布、监控错误率并在几分钟内回滚，汽车无法回滚碰撞。
- 作者的预测：消费级软件、内部工具和多数 SaaS，两年内由人逐行阅读常规改动会变得少见，但仍由人批准并负责；企业和金融软件在同样时间线上由 Agent 写大部分代码，保留人工批准作为控制，三到五年内批准从 diff 转向证据；飞控和最高风险医疗设备会长期逐行阅读。

> [en]
> - Karpathy calls this "the decade of agents" (quote), drawing on self-driving: "every single nine is a constant amount of work" (quote)—Waymo started in 2009 and is now entering its 15th city.
> - The author agrees that nines are expensive, but software differs from driving: much software can get its nines from the systems surrounding the model—a web app can ship behind a feature flag, monitor error rates, and roll back in minutes, whereas a car cannot roll back a crash.
> - The author's forecast: within two years, human line-by-line reading of routine changes will become rare in consumer software, internal tools, and most SaaS, though humans will still approve and own releases; on the same timeline, enterprise and financial software will have agents write most code while keeping human approval as a control, shifting sign-off from diffs to evidence in three to five years; flight-control and highest-risk medical devices will continue line-by-line reading for the long haul.

## What happens to the code（代码会怎样）

> [en] What happens to the code

- 纯粹为了人的舒适的属性（如格式）会变得不那么重要；但有些属性对 Agent 比对人更重要：足够独特、便于 grep 的名字，小到能放进上下文窗口的模块，失败信息清晰的测试，清晰的边界。
- 作者的表述：好代码现在是 Agent 能修改、而不会破坏它看不到的东西的代码。
- 开源会演变而不是消亡。维护者注意力是开源的稀缺资源：Daniel Stenberg 在一月以「an explosion in AI slop reports」（引文）为由终止 curl 的 bug 赏金，三个月后真实漏洞率回到正常水平，但报告量是原来的两倍。最值得分享的东西会转向生产成本高、验证成本低的东西：测试套件、spec、出过什么问题的记录。

> [en]
> - Properties that exist purely for human comfort (such as formatting) will matter less, while others matter even more to agents than to humans: distinctive, greppable names; modules small enough to fit in a context window; tests with clear failure messages; and clean boundaries.
> - As the author puts it: good code is now code an agent can modify without breaking things it cannot see.
> - Open source will evolve rather than die. Maintainer attention is its scarcest resource: Daniel Stenberg ended curl's bug bounty in January citing "an explosion in AI slop reports" (quote); three months later, valid vulnerability rates returned to normal while report volume remained double. The most valuable artifacts to share will shift toward things expensive to produce yet cheap to verify: test suites, specs, and records of past failures.

### The crumple zone（溃缩区）

> [en] The crumple zone

- Madeleine Clare Elish 用「moral crumple zone」描述自动化系统边缘的人：最近的人往往承担了他几乎没有能力阻止的失败的责任。
- 那个按了十三小时回车的工程师就站在这样的位置：批准署的是他的名字，但节奏、检查以及什么值得读，都是别处决定的。
- 结尾建议：知道什么值得读；对不读的代码，建立你真正信任、并且独立于写代码者的检查；在 Agent 构建之前先写下要构建什么；能解释你发布的一切，并诚实说明解释不了的部分；如果你为别人定节奏，给他们与你要求他们承担的责任相匹配的权限。

> [en]
> - Madeleine Clare Elish coined "moral crumple zone" for the human at the edge of an automated system: the nearest person often absorbs blame for failures they had little power to prevent.
> - The engineer hitting Enter for thirteen hours stands in exactly that spot: their name is on the approval, while the pace, the checks, and what counts as worth reading are decided elsewhere.
> - Closing advice: know what is worth reading; for code you don't read, build checks you genuinely trust that are independent of the code's author; write down what to build before the agent builds it; be able to explain everything you ship and be honest about what you can't; and if you set the pace for others, give them authority matching the accountability you demand.
