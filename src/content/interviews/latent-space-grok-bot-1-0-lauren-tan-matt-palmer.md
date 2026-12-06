---
title: "Deep Dive on Grok Bot 1.0 — Lauren Tan & Matt Palmer, SpaceXSI"
title_tr: "Grok Bot 1.0 深访：Lauren Tan 与 Matt Palmer（SpaceXSI）"
show: "Latent Space"
kind: "podcast"
guests: ["Lauren Tan", "Matt Palmer"]
company: "xAI / SpaceXSI"
date: "2026-12-04T12:16:07+08:00"
url: "https://latent.space/p/deep_dive_on_grok_bot_1_0_lauren_tan_matt_palmer_spacexsi/"
duration: "1:03:00"
lang: "en"
products: ["grok-bot"]
tags: ["Agents", "Dev Tools", "Products"]
score: 4
summary: "Lauren Tan and Matt Palmer discuss Grok Bot 1.0: bots that sit in Slack and meetings, pick up work afterward, and how to evaluate skills when a team is merging thousands of pull requests a month."
summary_tr: "Lauren Tan 与 Matt Palmer 谈 Grok Bot 1.0：Bot 可以进 Slack 和会议、会后再接手工作，以及团队一个月合并数千个 PR 时该如何评测 skill。"
---
## 要点

- Matt Palmer joined Cursor and tried to onboard without messaging his manager, Lee Robinson: he gave an early Grok Bot access to the team's knowledge bases and found that a surprising amount of the answers were already in Slack. The more interesting question in the episode is what happens when the same bot joins a Slack thread, sits in a meeting, and can pick up the work afterward.
  > [zh] Matt Palmer 加入 Cursor 后给自己出了道入职题：尽量不找经理 Lee Robinson 提问。他把早期的 Grok Bot 接到团队知识库里，发现相当一部分答案其实已经在 Slack 里。节目里更值得听的问题是：同一个 Bot 进了 Slack 线程、坐进会议之后，能不能把活再接下去。
- Lauren describes a client-engineering case: if she misses a meeting where someone proposes a performance speedup, a bot that was on the call can notice why it matters to her work and bring it back. Matt takes it further: one bot can look for feedback on X and hand it to a second bot that starts cloud coding agents in Cursor Projects, moving from an answer to an assigned piece of work in tools the team already uses.
  > [zh] Lauren 举了客户工程的例子：如果她错过了一次有人提出性能优化的会议，在场的 Bot 可以判断这件事和她的工作有关，再把要点带回给她。Matt 走得更远：一个 Bot 可以在 X 上找反馈，再交给第二个 Bot，在 Cursor Projects 里拉起云端编程 Agent，从而从回答问题变成在团队已有工具里分出一份活。
- Lauren's team merged about 11,000 pull requests in October; she estimates that less than a fifth went to new features, with most of the work in bugs, polish, reliability and speed. The conversation also covers why a skill should restate the task before it starts, how to grade skills with rubrics and blind comparisons, what the harness still owns as models improve, and what a dedicated computer gives an always-on agent. The public show notes do not include a full transcript excerpt, so this write-up has no quotes section.
  > [zh] Lauren 所在团队在 10 月合并了大约 11,000 个 PR；她估计其中不到五分之一是新功能，大部分是修 bug、打磨、可靠性和速度。节目还谈到 skill 开工前应先复述任务、用评分标准和盲评来给 skill 打分、模型变强之后 harness 仍要负责什么，以及一台专属电脑能给常驻 Agent 带来什么。公开 show notes 没有可用的文字稿摘录，因此这篇不设金句小节。
