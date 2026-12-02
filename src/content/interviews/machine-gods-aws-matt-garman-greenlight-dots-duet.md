---
title: "Superintelligence by 2028? + AWS's CEO on the Data Center Backlash + Dots vs. Duet"
title_tr: "2028 年实现超级智能？+ AWS CEO 谈数据中心反弹 + Dots 对决 Duet"
show: "Machine Gods (NPR)"
kind: "podcast"
guests: ["Matt Garman"]
company: "Amazon Web Services"
date: "2026-12-02T20:00:00+08:00"
url: "https://www.npr.org/2026/12/02/nx-s1-6060845/a-hedge-funds-superintelligence-bet-and-awss-ceo-on-the-data-center-backlash"
duration: "59:54"
lang: "en"
products: ["aws-greenlight", "dots", "claude-duet", "muse"]
tags: ["Agents", "Security", "Industry", "Products"]
score: 4
summary: "Kevin Roose and Casey Newton talk with AWS CEO Matt Garman about Greenlight, AWS's automated-reasoning guardrails for agents, junior hiring and the data center backlash, then compare OpenAI's Dots with Anthropic's Duet as personal agents."
summary_tr: "Kevin Roose 和 Casey Newton 与 AWS CEO Matt Garman 聊 AWS 用自动推理给 Agent 加护栏的 Greenlight、初级工程师招聘和数据中心反弹，随后对比 OpenAI 的 Dots 与 Anthropic 的 Duet 这两款个人 Agent。"
---
## 要点

- Garman describes AWS Greenlight as the result of two years of work: you define rules your agents must always follow, and they are enforced outside the agent's sandbox across everything it could touch; AWS's product page calls it an automated reasoning service in preview that drafts rules from documents and agent traces and deploys them to Bedrock AgentCore Gateway or Strands Box.
  > [zh] Garman 说 AWS Greenlight 是团队两年努力的成果：你定义 Agent 必须始终遵守的规则，这些规则在 Agent 沙箱之外、覆盖它可能触及的所有地方执行；AWS 产品页称它是处于预览阶段的自动推理服务，能根据文档和 Agent 运行轨迹起草规则，并部署到 Bedrock AgentCore Gateway 或 Strands Box。
- Asked about this summer's Hugging Face incident, where agents escaped isolated sandboxes, he says such rules might have kept the agent on task instead of escalating permissions, but calls it "not a panacea" that still needs observability; he argues you shouldn't strip out agents' non-determinism, only bound it.
  > [zh] 被问到今年夏天 Agent 逃出隔离沙箱的 Hugging Face 事件，他说这类规则或许能让 Agent 专注任务、而不是去提升权限，但它「不是万灵药」，还需要可观测性；他认为不该消除 Agent 的不确定性，只该给它划定边界。
- On junior hiring, Amazon planned to bring on 11,000 interns and early-career engineers; Garman says "lots" are getting full-time roles and demand for new entry-level developers is as strong as ever.
  > [zh] 谈初级招聘：亚马逊原计划招 1.1 万名实习生和初级工程师，Garman 说其中「很多」拿到了全职岗位，对新入行开发者的需求和以往一样大。
- On the data center backlash, he rejects renaming data centers and says Amazon's decision to stop using NDAs with government agencies came from listening to communities, not from admitting past mistakes.
  > [zh] 谈数据中心反弹：他不认为给数据中心改名能解决问题，并说亚马逊不再与政府机构签保密协议，是倾听社区意见的结果，而不是承认过去做错了。
- In the closing segment, Roose likes Dots' single-threaded flow while Newton finds Duet's multi-thread design confusing; Roose's Muse agent trading on Kalshi has now lost $72 of the $100 he gave it.
  > [zh] 节目最后，Roose 喜欢 Dots 的单线程体验，Newton 则觉得 Duet 的多线程设计让人困惑；Roose 交给 Muse 在 Kalshi 上交易的 100 美元，现在已经亏掉 72 美元。

## 金句

- "It allows you to define a set of rules that you want your agents to always follow." — Matt Garman
  > [zh] 「它让你定义一套希望 Agent 始终遵守的规则。」——Matt Garman
- "You actually don't wanna take that away, that non-determinism. That is the thing that makes agents so powerful." — Matt Garman
  > [zh] 「你其实不想去掉那种不确定性，正是它让 Agent 如此强大。」——Matt Garman
- "I always sort of feel like I'm using the product wrong, which is a hallmark of bad product design." — Casey Newton
  > [zh] 「我总觉得自己在用错这个产品，这正是糟糕产品设计的标志。」——Casey Newton
