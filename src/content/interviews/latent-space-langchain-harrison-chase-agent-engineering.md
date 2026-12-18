---
title: "The State of Agent Engineering — Harrison Chase & Julia Schottenstein, LangChain"
title_tr: "Agent 工程现状：LangChain 团队内部运行真实 Agent 的一线经验"
show: "Latent Space"
kind: "podcast"
guests: ["Harrison Chase", "Julia Schottenstein"]
company: "LangChain"
date: "2026-12-17T00:00:00+08:00"
url: "https://latent.space/p/langchain-agents"
duration: "80:00"
lang: "en"
products: ["langchain"]
tags: ["Agents", "Engineering"]
score: 4
summary: "LangChain's Harrison Chase and Julia Schottenstein share lessons from running their own internal agents—from Open SWE evolving into generalist Robin, to when to use one generalist vs. specialized agents, memory vs. skills, and finding recurring failures with LangSmith Engine."
summary_tr: "LangChain 联合创始人 Harrison Chase 与 Julia Schottenstein 分享内部落地 Agent 的经验：Open SWE 演进为通用 Agent Robin、人机在场与离线时的通用/专职分工、记忆与 Skill 的边界，以及用 LangSmith Engine 发现高频失败请求。"
---
## 要点

- Evaluating goal-oriented agents is harder than checking tool traces: Harrison Chase uses a thought experiment where an agent eliminates every bug by deleting the repo—and notes a subtler real-world case where a writing agent produces a clean draft with traceable reads and tool calls, yet teams still have to verify real-world outcomes like whether anyone actually published it.
  > [zh] 面向目标的 Agent 评测比检查工具调用链更难：Harrison Chase 举例「为消灭所有 bug 而删掉整个仓库」的思想实验，并指出真实业务里更隐蔽的问题——写作 Agent 交出看似完好的草稿、每次读文档和调工具都可追溯，但团队仍需核验最终真实结果（比如是否真被采用发布）。
- LangChain's internal coding agent Open SWE grew into a company-wide generalist called Robin once it gained access to company tools, forcing the team to weigh how much of a sales agent's workflow it should absorb.
  > [zh] LangChain 内部编程 Agent Open SWE 在接入公司各类工具后演进为通用内部 Agent「Robin」，也促使团队重新界定它与销售 Agent 等专职角色之间的职责边界。
- On whether a company needs one generalist or several specialists, Chase's working theory depends on human presence: when a human is at the keyboard to supply context, steer, and catch mistakes, a generalist works well; when working unattended, separate specialists with scoped instructions and permissions are safer.
  > [zh] 关于「一个通用 Agent 还是多个专职 Agent」，Chase 的经验法则取决于人是否在场：人在键盘前能随时补充上下文、纠偏和兜底时，通用 Agent 更高效；无人值守异步运行时，拆成指令和权限各自隔离的专职 Agent 更稳妥。
- The discussion also digs into practical governance and harness questions: who sets spending limits on agents, how to keep proactive agents from becoming noisy in Slack, deciding which user corrections belong in memory versus reusable skills, and using LangSmith Engine to surface unmet requests and recurring failures.
  > [zh] 对谈还深入探讨了工程治理细节：由谁设定 Agent 的花费上限、如何避免主动型 Agent 在 Slack 里沦为刷屏噪音、哪些人工纠正应沉淀进记忆（memory）而哪些应抽象为技能（skill），以及如何借助 LangSmith Engine 定位反复未被满足的请求和系统性失败。
