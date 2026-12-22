---
title: "Unhobbling agent harnesses"
title_tr: "给 Agent harness 松绑"
author: "Lance Martin"
source_url: "https://claude.dev/blog/unhobbling-agent-harnesses/"
published: "2026-12-08"
lang: "en"
tags: ["AI Engineering", "Agents"]
mode: "summary"
takeaways:
  problem: "Harness 工程常常通过增加规定性指令等结构来弥补模型局限或修复观察到的失败。但随着 Claude 能力提升，昨天的最佳实践可能变成今天的反模式，继续保留只会增加成本而不提升效果。"
  viewpoints:
    - "Agent harness 需要在「增加结构」和「给 Claude 让路」之间取得平衡，而结构的「刚刚好」区间会随模型变化。"
    - "反模式分三类：修补 Claude 已经不再存在的短板；告诉 Claude 如何解决问题；隐藏或扭曲资源信号。"
    - "更强的模型能更好地利用接口简单、用途广泛的通用工具；狭窄工具可能成为上限，因为工具作者事先决定了它能做什么。"
  solutions:
    - "验证：对完成的工作按清晰的完成标准做检查，把具体的验证失败反馈给 Claude 并限制重试；避免多余的验证指令或中间质量审查步骤。"
    - "投入程度：用 effort 参数控制 Claude 的工作强度；避免 IMPORTANT、MUST、CRITICAL 这类加强词和脚本化推理；工作显得肤浅时，先提高 effort 再考虑加指令。"
    - "流程指导：给出目标、背后的原因和完成标准；除非步骤顺序或完整性很重要，否则不要规定步骤；删除过时规则，保留的规则说明适用场景和原因。"
    - "工具设计：提供接口简单的通用工具（如 shell 或 SQL），避免重叠的单一用途工具；保留用于强制边界或经测试证明有用的狭窄工具。"
    - "多 Agent：告诉 Claude 何时值得委派子 Agent，避免强制委派；让 Claude 按各部分所需的上下文划分工作，避免固定的子 Agent 角色。"
    - "资源信号：向 Claude 展示它应据此规划的真实时间和 token 限制，说明是要尽快完成还是用足可用资源；避免对任务来说过小的资源限制，但保留硬限制作为兜底。"
  scope: "文中数据来自一个玩具级客服台基准，作者提醒审计效果的数据属于说明性质。建议不一定适用于所有 harness，应用前后应跑评估比较得分和成本。claude-api skill 中提供 harness-audit 和 prompt-audit 两个命令帮助查找和修复这些反模式。"
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/)（Lance Martin，claude.dev，2026-12-08）。

## Patching a gap that Claude no longer has（修补已不存在的短板）

- 验证仪式：早期 Claude 模型会在未检查的情况下宣布完成，于是 harness 加入「double-check your work」之类的指令。从 Opus 5 开始，更先进的模型会主动检查自己的工作，文档现在建议移除这类指令。实验中，要求 Claude Opus 5.5 在每次退款或升级处理后重新查询订单，成本上升约 23%，性能没有提升。
- 多余的审查步骤：早期模型长周期任务不够可靠，harness 会加入中间审查。用 Claude Opus 4.5 做游戏生成器时，每个构建阶段后都有评估 Agent 测试应用；到 Opus 4.6，评估移到了最终的完成检查。客服台基准上，逐个检查每次工具调用的审查者让每单成本上升约 89%，准确率没有提升。
- 推理脚手架：内置思考出现之前，harness 会要求 Claude 把思考写出来，或提供专门的「think」工具。从 Claude 4 模型开始，交错思考让 Claude 能在工具调用之间原生推理。在 Opus 5.5 上，要求 Claude 写出推理过程的指令甚至可能导致请求被拒绝。

## Telling Claude how to solve problems（告诉 Claude 如何解决问题）

- 固定流程指导：对 Claude Opus 5 和 Claude Fable 5 等模型，Claude Code 删除了超过 80% 的系统提示，包括许多固定规则，编码评估上没有可测量的损失。例如，旧提示默认要求避免写注释，新提示改为让 Claude 匹配周围代码的「comment density, naming, and idiom」（引文）。
- 费马大定理形式化：早期尝试中 Agent 会迷失项目方向，于是改用 Prove2Me 平台组织分工和跟踪进度。后来的一次运行用 git 和 SQL 数据库等通用工具取代 Prove2Me，由早期版本的 Fable 5.2 自己决定如何协调团队；在之前证明的部分基础上，团队完成得更快，输出 token 只用了三分之一。
- 狭窄工具：消息工具能让能力较弱的模型有明确的沟通方式；但在费马大定理工作中，团队给 Agent 的是共享 SQL 数据库，Claude 自己创建了公告、分配、笔记、子任务和已完成工作等表。
- 校准不当的子 Agent：在多个企业部署中，单个 Agent 用 skills 管理上下文，常常优于预先定义的专家子 Agent 团队。客服台基准上，强制把事实查找交给专家（而不是只提供专家可选），每单成本上升约 55%，因为专家会自己查询，而 Claude 常常又查一遍同一个订单。

## Hiding or distorting resource signals（隐藏或扭曲资源信号）

- token 预算过小：Opus 4.8 及更早的 Opus 模型默认关闭思考，Opus 5.5 则始终开启，为一个模型设定的预算对另一个可能太小。客服台基准上，给 12 单的一个班次 6,000 token 预算并显示倒计时，倒计时见底时 Claude 停下来写交接说明，但没有人接手；每个班次最后五单只解决了 41%，而 40,000 token 预算下为 100%。
- 缺乏时间感：没有显示已用时间与限制对比的时钟时，Claude 可能误判剩余时间，开始无法在超时前完成的工作，或在仍有时间检查时就停止。Opus 5.5 对显示出来的已用时间高度敏感。
- 加强词：早期模型对指令不够敏感，harness 会用 IMPORTANT、MUST、CRITICAL 等词促使它更努力。Claude 现在对系统提示更敏感，也可以用 effort 参数控制工作量。基准上，「be extra careful on every ticket」（引文）让成本上升约 11%。

## Adding and removing structure（增减结构）

- 原文给出了按验证、投入程度、流程指导、工具设计、多 Agent、资源信号与持续性分组的具体建议清单。
- 应用方式：在 Claude Code 中可用 /claude-api 相关命令审计 CLAUDE.md 和 skills；自定义 harness 可以审计提示、工具描述、skills 以及 harness 代码本身。
- 在客服台基准中逐个植入八个反模式，审计命令平均让每单成本下降约 23%。作者说明这些模式是自己植入的，结果仅作说明。
- 在无人值守运行中，给 Claude 一个报告任务或环境问题的工具（例如缺失文件、凭证无效、工具静默失败），这些报告能揭示原本容易忽略的 harness 问题。
