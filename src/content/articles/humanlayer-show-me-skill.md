---
title: "show-me: a coding agent skill for compact visual representations"
title_tr: "show-me：让编程 Agent 用紧凑的可视化方式交流的技能"
author: "Dex（HumanLayer）"
source_url: "https://www.humanlayer.dev/blog/show-me-skill"
published: "2026-08-12"
lang: "en"
tags: ["Skills", "Dev Tools", "Agents"]
mode: "summary"
takeaways:
  problem: "作者认为编程 Agent 的输出变得越来越难读：模型在纸面上更聪明了，但使用体验在表达方式上明显变差，经常给出大段术语堆砌的文字，让人看不下去。有人专门写了 /bro 技能，要求模型用更简单、更口语的方式重述上一条消息。"
  viewpoints:
    - "作者的主张是让 Agent 用简洁的可视化方式解释正在发生的事，而不是大段文字。灵感之一是 Coda Hale 关于基础设施系统中直觉与注意力的演讲：分析信息很难也很累，而人的视觉皮层经过长期演化，能毫不费力地处理丰富的视觉信息，工具应该据此优化。"
    - "这对程序设计阶段特别有用。作者认为很多人现在跳过这一步，但在 Agent 开始写代码之前，应该先讨论代码的形状：类型、函数签名、调用栈。"
    - "同样的方法也可以在事后用来浏览大型 diff，判断代码审查时该深入看哪里。"
    - "比 HTML 更轻、更快，对大多数开发类问题已经够用。"
  solutions:
    - "组件树：保留关键的状态 hook 和模块边界，省略其他内容。"
    - "调用栈：适合编排、控制流或后端类问题，用缩进表示调用层级。"
    - "图表：如果聊天界面支持内联 mermaid，状态图和时序图效果最好。"
    - "文件布局：浅层文件树，每一项用一行说明职责，适合回答「这个东西放在哪」和划定重构范围。"
    - "伪代码：算法类内容用伪代码往往更简洁。"
    - "类型和签名：在代码存在之前先给出代码的形状，这些内容对架构文档来说太内部，但 Agent 仍可能写错。"
    - "diff 语法：大部分内容不变时，可以用 diff 形式展示组件、调用树、文件布局或状态流转的变化。"
    - "HTML 原型和 HTML 图解：HTML 已经在很多原型工作中取代了 Figma。"
  scope: "show-me 已在 HumanLayer 中内置，也可以通过 npx skills add humanlayer/skills --skill show-me 安装到其他编程 Agent。安装后输入 /show-me，或让 Agent 使用 show-me 技能，可以指向某个路由、服务、功能、PR 或当前话题。作者还提到 Matt Pocock 的 /teach 技能生成的 HTML 讲解是另一个灵感来源。"
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[show-me: a coding agent skill for compact visual representations](https://www.humanlayer.dev/blog/show-me-skill)（Dex，HumanLayer，2026-08-12）。

## 摘要

- 让 Agent 用可视化方式交流，而不是堆砌大段文字。
- 比 HTML 更轻、更快，对大多数开发类问题够用。

## 编程 Agent 的输出很难读

- 作者引用了几位开发者对 Agent 输出可读性的抱怨，以及 Dillon Mulroy 写的 /bro 技能：要求模型重述上一条消息，不用术语，像人与人交谈一样更简单、更简洁。

## 我受够了

- 模型在纸面上更聪明，但体验在这个维度上明显变差。
- 作者举例：类似的大段术语输出一天会出现好几次。

## 我的提议：show-me

- HumanLayer 内部尝试了一些让编程沟通更清晰的工具，整理成 show-me 技能发布。
- 借鉴 Coda Hale 的观点：分析信息费力，视觉处理轻松，软件应该顺应人的认知方式。
- /show-me 让 Agent 用简洁的可视化解释情况。
- 适合写代码前的程序设计讨论，也适合事后浏览大 diff，决定审查重点。

## 里面有什么

- 组件树：前端场景，保留关键 hook 和模块边界。
- 调用栈：后端或控制流场景，缩进表示层级。
- 图表：内联 mermaid，偏好状态图和时序图。
- 文件布局：浅层文件树，每项一行职责说明。
- 伪代码：算法内容更简洁。
- 类型和签名：代码写出之前的形状。
- diff 语法：用 + / - 展示组件、调用树、文件布局或状态变化。
- HTML 原型和 HTML 图解。

## 其他灵感

- 感谢 Matt Pocock 的 /teach 技能生成的 HTML 讲解。

## 去试试

- 安装命令：npx skills add humanlayer/skills --skill show-me。
- 用法：输入 /show-me，或要求 Agent 使用 show-me 技能；也可以说「内容太多了，show me」，或要求用 HTML 讲解的形式展示。
