---
title: "The State of Agentic Commerce — Jan Čurn, CEO of Apify"
title_tr: "Agent 电商现状：Apify CEO Jan Čurn"
show: "Latent Space"
kind: "podcast"
guests: ["Jan Čurn"]
company: "Apify"
date: "2026-12-09T00:00:00+08:00"
url: "https://latent.space/p/apify"
duration: "24:12"
lang: "en"
products: ["apify"]
tags: ["Agents", "Dev Tools", "Industry"]
score: 3
summary: "Recorded at AI Engineer CODE, swyx and Apify CEO Jan Čurn discuss what happens when an AI agent, not a person, pays for a tool: Apify's creator payouts, x402 and the Machine Payments Protocol, and pricing jobs whose cost is unknown up front."
summary_tr: "在 AI Engineer CODE 现场，swyx 与 Apify CEO Jan Čurn 聊当付钱的是 AI Agent 而不是人时会发生什么：Apify 给开发者的分成、x402 与 Machine Payments Protocol，以及事先不知道成本的任务该怎么定价。"
---
## 要点

- Apify runs a two-sided marketplace where developers sell web scrapers and other automation tools as "Actors." According to the show notes, Apify paid developers more than $2 million in October alone, four times what it paid a year earlier, and the episode looks at what those developers sell (web scraping, lead generation, automated workflows) and why a scraper with just 20 customers can still be worth maintaining.
  > [zh] Apify 是一个双边市场，开发者把网页爬虫等自动化工具做成「Actor」出售。据节目说明，仅 10 月 Apify 就向开发者支付了 200 多万美元，是一年前的四倍。节目讨论这些开发者卖的是什么（网页抓取、获客线索、自动化工作流），以及为什么一个只有 20 个客户的爬虫也值得维护。
- The central question is how an agent pays for a tool. The episode opens with an example: an agent wants a list of Luma events and finds a scraper that charges per result, so how much money should it hand over when running the scraper is the only way to learn how many events there are? The conversation covers why an agent can need a wallet even when it already holds an API key, how x402 and the Machine Payments Protocol handle payment, and an annotated demo at 11:21 of an agent paying for the Luma scraper.
  > [zh] 核心问题是 Agent 怎么为工具付钱。节目开头举例：Agent 想要一份 Luma 活动列表，找到一个按结果收费的爬虫，可只有跑完爬虫才知道有多少活动，那事先该给它多少钱？对话谈到为什么 Agent 已有 API key 仍可能需要钱包、x402 和 Machine Payments Protocol 如何处理支付，并在 11:21 演示了 Agent 为 Luma 爬虫付费的过程。
- Operating details from building the billing system: a three-digit invoice number once capped Apify at 1,000 invoices a day. The pair also debate whether Apify is "the OpenRouter for tools," how security assumptions change when agents are the buyers, and designing for agents with MCP and plain text. The public show notes have no transcript, so this write-up has no quotes section.
  > [zh] 搭计费系统时的实际问题：三位数的发票编号曾让 Apify 每天最多只能开 1000 张发票。两人还讨论了 Apify 算不算「工具界的 OpenRouter」、买家变成 Agent 后安全假设如何改变，以及如何用 MCP 和纯文本为 Agent 设计产品。公开节目说明没有文字稿，因此这篇不设金句小节。
