---
title: "State of agent skills"
title_tr: "Agent Skills 现状报告"
author: "Amelia Charles、Andrew Qu、Jonathan Hefner（Vercel）"
source_url: "https://vercel.com/blog/state-of-agent-skills"
published: "2026-09-25"
lang: "en"
tags: ["Skills", "Agents", "Industry"]
mode: "summary"
takeaways:
  problem: "Agent Skills 在 2025 年 10 月由 Anthropic 推出，Vercel 三个月后上线 skills.sh 注册表。七个月后注册表已有 100 万个技能、近 2.8 亿次安装。Vercel 用注册表的汇总数据回答：人们在教 Agent 做什么、哪些技能真正被安装、价值接下来往哪里走。"
  viewpoints:
    - "写一个技能，需要把一项工作背后的判断说清楚：遵循哪些步骤、什么算好、怎么评估结果。会描述工作该怎么做的人，远多于会写程序的人，所以技能的创作者群体比传统软件大得多。"
    - "供给偏技术：一半以上的技能条目教软件工程、Agent 工作流、数据、基础设施或安全，软件工程一类就约占四分之一。需求更分散，软件工程占安装量 18%，Agent 工作流 15%，业务运营和写作各接近 11%。"
    - "安装高度集中：近一半技能只被安装过一次；375 个技能（占注册表 0.04%）拿走了 62% 的安装量，前 1.2% 拿走 94%。但没有单一赢家，安装最多的技能也占不到总安装量的 1%。"
    - "跨行业通用的技能占分类样本的 66%、安装量的 87.5%，平均每个条目的安装量是行业专用技能的 3.6 倍。"
    - "报告判断：第一个 100 万个技能教给 Agent 的是人人都知道的东西，下一个 100 万个会教给 Agent 只有你自己知道的东西。"
  solutions:
    - "按每条目安装量与平均水平相比：业务运营技能高 74%，写作与文档高 50%，云与基础设施高 42%；软件工程低约 30%，教育与效率低 39%，研究低 55%。"
    - "改善 Agent 自身工作方式的技能（规划、路由、使用工具、浏览器自动化）占安装量 14.8%，在安装量超过 10 万的技能里是最大的一类。"
    - "衡量技能好坏的标准会从流行度转向有效性：技能只有在用了之后比不用做得更好时才站得住，未来会出现衡量这一点的测试和基准。"
    - "组织会在公共目录之上写下只有自己掌握的知识，并像维护代码一样维护这些技能。"
  scope: "统计口径：目录总数按唯一条目计；安装量是注册表的汇总计数，不代表独立用户或独立选择；功能分类和行业分类基于一个分类样本，而不是全部目录。"
takeaways_en:
  problem: "Anthropic introduced Agent Skills in October 2025, and Vercel launched the skills.sh registry three months later. Seven months in, the registry holds 1 million skills and nearly 280 million installs. Vercel uses aggregate registry data to answer what people are teaching agents to do, which skills actually get installed, and where value goes next."
  viewpoints:
    - "Authoring a skill means articulating the judgment behind a piece of work: which steps to follow, what good looks like, and how to evaluate the output. Far more people can describe how a job should be done than can write code, so the creator pool for skills is vastly larger than for traditional software."
    - "Supply skews technical: more than half of skill listings teach software engineering, agent workflows, data, infrastructure, or security, with software engineering alone accounting for roughly a quarter. Demand is more spread out—software engineering makes up 18% of installs, agent workflows 15%, and business operations and writing nearly 11% each."
    - "Installs are heavily concentrated: nearly half of all skills have been installed only once; 375 skills (0.04% of the registry) capture 62% of installs, and the top 1.2% take 94%. Yet there is no single dominant winner—even the most-installed skill accounts for under 1% of total installs."
    - "Cross-industry skills represent 66% of the classified sample and 87.5% of installs, averaging 3.6x more installs per listing than industry-specific skills."
    - "The report's thesis: the first million skills taught agents what everyone knows; the next million will teach agents what only you know."
  solutions:
    - "Installs per listing relative to average: business operations skills are 74% above average, writing and documentation 50% above, and cloud and infrastructure 42% above; software engineering is ~30% below average, education and productivity 39% below, and research 55% below."
    - "Skills that improve how agents themselves work (planning, routing, tool use, browser automation) account for 14.8% of installs and form the largest category among skills with over 100,000 installs."
    - "How skills are evaluated will shift from popularity to effectiveness: a skill only earns its keep when using it beats not using it, driving new tests and benchmarks to measure that delta."
    - "Organizations will layer proprietary knowledge on top of public catalogs and maintain those skills with the same rigor as code."
  scope: "Methodology notes: catalog totals count unique entries; installs are aggregate registry counts rather than unique users or independent choices; functional and industry breakdowns are based on a classified sample rather than the entire catalog."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[State of agent skills](https://vercel.com/blog/state-of-agent-skills)（Vercel，2026-09-25）。

> [en] This article summarizes the key takeaways in the section order of the original piece; all rights belong to the original authors. Read the full article here: [State of agent skills](https://vercel.com/blog/state-of-agent-skills) (Vercel, 2026-09-25).

## 开头

> [en] Introduction

- 七个月里，skills.sh 注册表增长到 100 万个 Agent 技能，记录了近 2.8 亿次安装。
- 技能给 AI Agent 提供针对某项工作的可复用说明。Agent 能力强但通用，不知道某个具体的人、团队或公司是怎么做事的，技能补上的就是这部分上下文，最简单时就是一份用普通语言写的文件。
- 报告用注册表汇总数据追踪这个新市场的第一个 100 万个技能。

> [en]
> - Within seven months, the skills.sh registry grew to 1 million agent skills and recorded nearly 280 million installs.
> - Skills give AI agents reusable instructions for a specific job. Agents are capable yet generic—they do not know how a particular person, team, or company operates—and skills supply that missing context, at their simplest as a plain-language file.
> - The report uses aggregate registry data to trace the first million skills of this emerging market.

## 技能把专业知识变成软件

> [en] Skills Turn Expertise into Software

- 写技能时，要把一项工作背后的判断显性化：步骤、什么算好、如何评估结果。底层能力多半已由 Agent 和工具提供，技能只需提供这项工作特有的判断和说明，因此比传统软件更快、更容易创建。
- skills.sh 上线七个月达到 100 万个技能；作为对比，GitHub 用了 27 个月达到 100 万个仓库，Apple App Store 用了五年多达到 100 万个应用，npm 用了九年多达到 100 万个包。
- 技能写好后可以分发安装，不必为每个 Agent 重写。更大的创作者群体加上软件的复用能力，推动了生态的爆发式增长。

> [en]
> - Writing a skill makes the judgment behind a job explicit: the steps, what good looks like, and how to evaluate results. Because the agent and tools already provide most of the underlying capability, a skill only needs the domain-specific judgment and guidance, making it faster and easier to create than traditional software.
> - skills.sh reached 1 million skills in seven months; by comparison, GitHub took 27 months to hit 1 million repos, the Apple App Store took over five years to hit 1 million apps, and npm took over nine years to reach 1 million packages.
> - Once written, skills can be distributed and installed without rewriting them for every agent. A much larger creator base combined with software-like reuse fueled explosive ecosystem growth.

## 人们在教 Agent 做什么

> [en] What People Are Teaching Agents to Do

- 作者按技能帮助 Agent 完成的工作类型，对安装量最高的技能做了分类，这些技能合计占全部安装量的五分之四以上。条目反映供给，安装反映需求。
- 软件工程是条目最多的类别，但超过五分之四的安装流向其他类型的工作。
- 供给偏技术，需求更分散，没有任何一个类别的安装量超过五分之一。
- 按每条目安装量对比平均水平：业务运营、写作与文档、云与基础设施的需求集中在较少的技能上；软件工程、教育与效率、研究则供过于求。
- 写技能需要理解一项工作，安装技能只需要想把这件事做完。技能大多偏技术，是因为它们起源于开发者工具；安装覆盖的工作范围宽得多，因为 Agent 在公司各个部门都有用。

> [en]
> - The authors categorized the most-installed skills—representing over four-fifths of all installs—by the type of work they help agents perform. Listings reflect supply; installs reflect demand.
> - Software engineering has the most listings, yet over four-fifths of installs go to other kinds of work.
> - Supply skews technical while demand is broadly distributed, with no single category exceeding one-fifth of total installs.
> - Comparing installs per listing against the average: demand in business operations, writing and documentation, and cloud and infrastructure concentrates on fewer skills, whereas software engineering, education and productivity, and research are oversupplied.
> - Writing a skill requires understanding the work, while installing one only requires wanting the job done. Most skills skew technical because they originated in developer tools, whereas installs span a far wider range of work because agents are useful across every department.

## 改善 Agent 工作方式的技能位居安装前列

> [en] Skills That Improve How Agents Work Lead in Installs

- Agent 工作流与自动化占分类数据集安装量的 14.8%，仅次于软件工程；在安装量至少 10 万的技能中，它是最大的类别。
- 这类技能教 Agent 规划、路由工作、使用工具和自动化浏览器，适用于 Agent 承接的许多工作。合同审查技能只适用于合同，规划技能却适用于任何工作。
- 人们在用 Agent 改进 Agent；Agent 也参与编写技能，目录在不断改进用来构建它的机制本身。

> [en]
> - Agent workflows and automation account for 14.8% of installs in the classified dataset, second only to software engineering—and the largest category among skills with at least 100,000 installs.
> - These skills teach agents how to plan, route work, use tools, and automate browsers, applying broadly across tasks. A contract-review skill only applies to contracts, whereas a planning skill applies to almost any task.
> - People are using agents to improve agents; agents also help author skills, so the catalog is continuously improving the very machinery that builds it.

## 少数技能拿走大部分安装

> [en] A Small Number of Skills Capture Most Installs

- 近一半技能只安装过一次。另一端，375 个技能（0.04%）占 62% 的安装量，前 1.2% 占 94%，底部 98.8% 合计不到 6%。
- 尽管如此，安装最多的单个技能也占不到总安装量的 1%。
- 技能在同一项工作内部相互竞争，在不同工作之间相互叠加。团队选定一个报销技能后，很少再装另一个报销技能，但可以同时使用表格、研究和演示的技能。每项工作各有赢家，这些赢家合起来带走大部分安装。

> [en]
> - Nearly half of all skills have been installed only once. At the other end, 375 skills (0.04%) account for 62% of installs, the top 1.2% take 94%, and the bottom 98.8% combine for under 6%.
> - Even so, the single most-installed skill accounts for less than 1% of all installs.
> - Skills compete within the same job and stack across different jobs. Once a team adopts an expense-reporting skill, it rarely installs another, yet it will combine spreadsheet, research, and presentation skills. Each job has its own winners, and together those winners capture most installs.

## 八分之七的安装流向任何行业都能用的技能

> [en] Seven in Eight Installs Go to Cross-Industry Skills

- 清理表格、部署网站这类任务在银行、医院、律所和餐厅都会出现。
- 跨行业技能占分类技能的 66%、安装量的 87.5%，平均每条目安装量是行业专用技能的 3.6 倍。
- 只有八分之一的安装与特定行业绑定。优势来自可迁移性：安装最多的技能，是最多人能用的技能。

> [en]
> - Tasks like cleaning spreadsheets or deploying a website show up at banks, hospitals, law firms, and restaurants alike.
> - Cross-industry skills make up 66% of classified listings and 87.5% of installs, averaging 3.6x more installs per listing than industry-specific skills.
> - Only one in eight installs is tied to a specific industry. The advantage comes from portability: the most-installed skills are the ones the most people can use.

## 下一代技能

> [en] The Next Generation of Skills

- 第一个 100 万个技能教给 Agent 人人都知道的东西，下一个 100 万个将教给 Agent 只有你知道的东西（原文观点）。
- 公共技能和更好的模型让通用专业知识人人可得，它会变成基线而不再是优势；差异化价值更多转向公司特有的判断，例如什么情况下给客户退款、什么可以不经再次审查就发布。
- 技能的衡量标准会从流行度转向有效性：如今判断技能质量最好的信号是安装量，随着模型进步，技能只有让 Agent 做得比不用时更好才站得住，会出现相应的测试和基准。
- 组织会在公共目录之上写下只有自己掌握的知识，并像维护代码一样维护它。

> [en]
> - The first million skills taught agents what everyone knows; the next million will teach agents what only you know (the authors' thesis).
> - Public skills and stronger models make general expertise accessible to everyone, turning it into a baseline rather than an edge; differentiated value shifts toward company-specific judgment, such as when to refund a customer or what can ship without another review.
> - Skill evaluation will move from popularity to effectiveness: today install count is the best quality proxy, but as models improve, a skill only holds up if it makes the agent perform better than going without it, giving rise to dedicated tests and benchmarks.
> - Organizations will write down the knowledge only they possess on top of public catalogs and maintain it like code.

## 关于本报告

> [en] About This Report

- 目录总数按唯一注册条目计；安装量是汇总计数，不代表独立用户或独立选择；功能和行业结论基于分类样本；数据和方法更新后数字可能修订。

> [en]
> - Catalog totals count unique registered listings; installs are aggregate counts and do not represent unique users or independent choices; functional and industry findings are based on a classified sample; figures may be revised as data and methodology evolve.
