---
title: "How to Measure Your AI Features, with Sumit Chauhan, EVP of Microsoft Office"
title_tr: "如何衡量你的 AI 功能：对话微软 Office 执行副总裁 Sumit Chauhan"
show: "The Growth Podcast"
kind: "podcast"
guests: ["Sumit Chauhan"]
company: "Microsoft"
date: "2026-12-10T22:04:15+08:00"
url: "https://www.news.aakashg.com/p/excel-agent-ship-decision"
lang: "en"
products: ["microsoft-365-copilot"]
tags: ["Agents", "Products"]
score: 4
summary: "Microsoft Office's product head explains why Excel's agent shipped at 57% on SpreadsheetBench when humans score 71%, and how offline evals, live traces, a take-away test and three weekly metrics decide what ships."
summary_tr: "微软 Office 产品负责人讲解：Excel Agent 在 SpreadsheetBench 上只有 57%（人类 71%）时为何照样上线，以及离线评测、线上轨迹、「拿走测试」和每周三个指标如何决定发布。"
---
## 要点

- Sumit Chauhan runs product for Excel, Word, PowerPoint and Outlook and wrote some of Excel's original pivot-table code. Excel Agent Mode shipped in September 2025 at 57.2% on SpreadsheetBench, below the 71.3% human score but above the old Copilot in Excel (20.0%) and the best outside tool (46.6%); per the show notes, the bar is beating what users can pick today, and the human score is where you hill-climb after shipping.
  > [zh] Sumit Chauhan 负责 Excel、Word、PowerPoint 和 Outlook 的产品，Excel 早期的数据透视表代码有一部分是她写的。Excel Agent Mode 于 2025 年 9 月上线时在 SpreadsheetBench 上得 57.2%，低于人类的 71.3%，但高于旧版 Excel Copilot（20.0%）和最强外部工具（46.6%）；节目笔记的结论是：及格线是超过用户眼下能选的替代品，人类分数是上线后继续爬坡的目标。
- Before launch she ran a "take-away test" on the person who runs GPU allocation for all of Microsoft, asking how he'd feel if the agent were taken away and what he'd pay. Aakash notes that his own test had Copilot get 1 of 5 real spreadsheet jobs right versus 5 of 5 for Claude for Excel, yet Sumit says Copilot dwarfs the Anthropic and OpenAI plugins in usage inside Office — evals are only one input.
  > [zh] 上线前她对负责微软全公司 GPU 分配的人做了「拿走测试」：问他如果把这个 Agent 拿走会怎样、愿意付多少钱。Aakash 提到自己的测试里 Copilot 在 5 个真实表格任务中只对 1 个，同一窗口里的 Claude for Excel 全对，但 Sumit 说在 Office 内部的使用量上 Copilot 远超 Anthropic 和 OpenAI 的插件——评测只是输入之一。
- Excel's evals are layered: L1 checks a single action such as a formula or pivot table, L2 chains a few into medium tasks, L3 checks whole finance jobs like a full reconciliation; they ace L1 and need work on L2/L3. Factual tasks like spreadsheets get code-based graders, while taste-driven ones like slides get LLM judges with binary checks that humans keep calibrating.
  > [zh] Excel 的评测分层：L1 检查单个动作（公式、透视表是否正确），L2 把几个动作串成中等任务，L3 检查完整的财务工作（如一次完整对账）；L1 已基本拿满，L2/L3 还要加强。表格这类事实性任务用代码评分，幻灯片这类靠品味的任务用二元判断的 LLM 评审，并由人持续校准。
- After launch she reads three numbers in one weekly report across Office: usage growth, retention and thumbs-down rate. For Excel, thumbs-down fell from about 30% at launch to single digits and retention is above 60%, the highest she has seen on any product she has shipped; PowerPoint lagged until a month with customers showed decks had to match brand kits, and after brand-kit support she says it is back in Excel's range.
  > [zh] 上线后她在一份覆盖整个 Office 的周报里只看三个数：使用量是否增长、留存是否上升、点踩率是否下降。Excel 的点踩率从上线时约 30% 降到个位数，留存超过 60%，是她做过的产品里最高的；PowerPoint 一度落后，和客户磨了一个月才发现演示稿必须匹配品牌套件，加上品牌套件支持后她说已回到和 Excel 相近的水平。

## 金句

- “When we first rolled it out, I'll frankly admit the product was not great.”
  > [zh] 「我坦白承认，刚推出时这个产品并不好。」
- “Copilot is the majority. It doesn't even compare. It dwarfs.”
  > [zh] 「Copilot 占大多数，根本没法比，完全碾压。」
- “I asked him, you know, if I took away Excel agent from you, how would you feel about that? And he was like, no, you know, you can't take that away.”
  > [zh] 「我问他：如果我把 Excel Agent 从你这儿拿走，你会怎么想？他说：不行，你不能把它拿走。」
