---
title: "对话 Persom：记下你在电脑上的完整轨迹，这还不是 Context 层的共识"
title_tr: "Persom: recording your complete trajectory on the computer is not yet the consensus for the context layer"
show: "Founder Park"
kind: "article"
guests: ["张天翊", "Cecilia"]
company: "Persom"
date: "2026-12-01T00:42:20+08:00"
url: "https://www.163.com/dy/article/LD19OC8405566TJ2.html"
lang: "zh"
products: ["persom", "codex", "claude-code"]
tags: ["Agents", "Products", "Chinese Community"]
score: 4
summary: "Persom 联合创始人张天翊、Cecilia 讲述从做 Proactive Agent 转向给 Agent 搭个人数据库：持续记录电脑屏幕上的长程工作轨迹和偏好，不自己做执行，交给用户已付费的 Codex、Claude Code 读取和调用"
summary_tr: "Persom co-founders Zhang Tianyi and Cecilia explain their pivot from proactive agents to a personal database for agents: continuously recording long-horizon work trajectories and preferences on screen, leaving execution to the Codex or Claude Code users already pay for"
---
## 要点

- 团队先后做过好几款 Proactive Agent，最后都砍掉了：主动帮人在今天噪音太多，执行能力也很难超过 Claude Code、Manus。于是往下深挖，7、8 月做了开源项目 Personal Model，后 pivot 成给 Agent 用的 Personal Database，自称一层 Personal Harness。
  > [en] The team built and killed several proactive agents: acting on a user's behalf is still too noisy, and their execution could hardly beat Claude Code or Manus. Digging deeper, they built the open-source Personal Model in July–August and then pivoted to a Personal Database for agents, which they describe as a personal harness layer.
- 产品本身不执行：通过协议把任务交给用户已经充值的 Codex 或 Claude Code，Agent 也能连回来读取同一套数据库，由模型自己判断读什么；屏幕常驻小球可标记重点、把重复性工作记成 Playbook，人主动标记的内容权重更高。
  > [en] The app doesn't execute anything itself: it routes tasks to the Codex or Claude Code users have already paid for, and agents connect back to read the same database, letting the model decide what to read. A floating on-screen ball lets users flag key information or record repetitive work as a Playbook, and manually flagged items carry more weight.
- 非共识判断是长程工作流轨迹比单个 App 的 connector 数据更有价值：比如红人营销从建联到数据回收可能持续一个月，只有完整轨迹才能复现。他们认为模型厂知道行为数据的价值，应用厂却低估了；而且模型厂看不到用户把 PPT 发给老板后的反馈，Persom 能看到。
  > [en] Their non-consensus bet is that long-horizon workflow trajectories are worth far more than per-app connector data: influencer marketing, from outreach to collecting results, can run a month, and only the full trajectory can be replayed. They argue model labs know the value of behavioral data while app makers underestimate it, and that labs never see how a boss replies to the deck Claude made, whereas Persom can.
- 采集靠 OCR 加 Accessibility，目前都存在本地，截屏是自适应的：一分钟没动只发一张图，打字时只截输入框变化部分，闲置或合盖就不截。原始数据尽量少加工，按公司、项目、人等 entity 粗分类；静态信息每周或每一两周派 AI 检查一次，项目进展每天甚至每 6–8 小时一次，重复出现至少 3 天的模式会被识别为高价值工作流。
  > [en] Capture uses OCR plus Accessibility and currently stays on-device, and screenshots are adaptive: one image if nothing changes for a minute, only the changed input box while typing, nothing when idle or closed. Raw data is processed as little as possible and roughly tagged by entities such as companies, projects and people; static facts are re-checked weekly or biweekly, project status daily or every 6–8 hours, and a pattern recurring on at least three days is flagged as a high-value workflow.

## 金句

- 「长程工作流的轨迹数据，价值远高于单个 App 的数据。」
  > [en] "Trajectory data from long-horizon workflows is worth far more than data from any single app."
- 「在今天这个时间点，执行能力已经可以被消费了。」
  > [en] "At this point in time, execution capability is already something you can just consume."
- 「数据的价值，是跟着 Agent 的能力一起涨的。」
  > [en] "The value of the data rises along with the capability of agents."
