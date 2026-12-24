---
title: "pstack 新手教程"
title_tr: "pstack Beginner Guide: poteto's Agent Skills Explained"
author: "小小东（Xiaoxiaodong）"
source_url: "https://pstack.xiaoxiaodong.ai/"
published: "2026-11-10"
lang: "zh"
tags: ["Skills", "AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "用 AI 写代码常遇到几类毛病：AI 没读懂就改，改在看着对其实不对的地方；只治表面，根因还在；没试过就说「做好了」；越改越多，下一个 bug 藏在多出来的代码里。中文社区称「土豆姐」的 Lauren Tan（网名 poteto，谐音 potato）把自己每天写代码用的一套做法做成插件 pstack。小小东的这份中文教程用大白话把它讲清楚，并说明怎么在 Claude Code、Cursor、Codex 和 Antigravity 里使用。"
  viewpoints:
    - "pstack 是装进 AI 编程工具里的一包做事规矩，模型不变，变的是 AI 做事的顺序和标准：先搞懂，再动手，改完自己检查。"
    - "平时只需记住一个命令 /poteto-mode（Claude Code 里写作 /pstack:poteto-mode）：你说目标和怎么算做完，它从 22 套剧本里挑一套，把步骤抄进待办清单，再按步骤调用其他技能。"
    - "验证要看真实证据：「能编译」不算证据。按改动类型要证据：命令行就跑一遍真实命令，界面就在运行的应用里走一遍，性能要前后两次测量对比。"
    - "代价是更慢、更费 token，因为会多派帮手 AI、让几个模型互相检查；小改动不用它。"
    - "poteto 本人在 12 月 6 日的回复里把 pstack 称为「会消失的插件」，认为它会越缩越小，是模型自然具备这些能力之前的临时补丁。"
  solutions:
    - "规模（按教程统计）：22 套剧本、36 个技能、24 条工程原则，另有 2 个帮手 AI（一个被派出去干活时守同样规矩，一个专门审注释）。"
    - "安装后先跑 /setup-pstack 选模型和推理预算，再用 /poteto-mode 开始任务；不清楚该用哪个技能时问 /poteto-help。"
    - "验证与交付：先写明怎么算做完；可以给项目生成一个验证技能，让 AI 交付前自己试跑；开 PR 后处理冲突、评审意见和 CI，停在「可以合并」，不替你合并；合并一串 PR 时，每个 PR 由没写过它的 AI 再验一遍。"
    - "用熟以后：用原则名一句话纠偏（如 prove it works、fix root causes、subtract before you add）；/reflect 把一次的教训沉淀成技能修改，需你批准；/correct 从历史里找反复出现的错并从仓库里堵住；/no-prose 清理写给 AI 的冗长说明；/automate-me 按你的习惯生成自己的模式；改技能之前先做盲评对照。"
  scope: "适用于 Claude Code、Cursor、Codex、Antigravity，教程称 OpenCode、Pi 也可以。pstack 官方仓库为 cursor/plugins 下的 pstack 目录，MIT 许可；本教程基于每日同步官方版的 backnotprop/pstack 镜像。教程文字采用 MIT 许可，但站内按细读要点收录，不搬运全文。"
---
本文为细读要点，按原文结构用中文整理，版权归原作者所有。完整内容请阅读原文：[pstack 新手教程](https://pstack.xiaoxiaodong.ai/)（小小东，教程仓库首次提交于 2026-11-09 20:41 太平洋时间，即 UTC 2026-11-10）。官方插件见 [cursor/plugins 的 pstack 目录](https://github.com/cursor/plugins/tree/main/pstack)。

## 关于「土豆姐」

- 教程的技能速查页写明：poteto 是作者 Lauren Tan 的网名，谐音 potato（土豆），/poteto-mode 就是「土豆姐的干活模式」。中文社区里「土豆姐」指的就是她。
- 站内此前已多次收录她的动态，例如 10 月 30 日 pstack 的 /statechart 技能进入稳定版、11 月 24 日新出的 /reframe 技能，以及已收录为长文的「用具体技术取代『软件工厂』」。这份教程是对整套 pstack 技能的系统讲解。

## pstack 是什么

- 一包装进你已经在用的 AI 编程工具里的做事规矩，支持 Claude Code、Cursor、Codex 等。
- 装上以后，AI 按资深工程师的规矩写代码：先搞懂，再动手，改完自己检查。
- 它针对的毛病：没读懂就改、只治表面、没试过就说做完了、越改越多。
- 好处：改动更小且改完都试过；每个 AI 守同一套规矩、各用各的工作目录，可以放心同时开几个；同样的错不犯第二次。
- 代价：更慢、更费 token，小改动不用它。

## 只记一个命令

- 平时只打 /poteto-mode，说清目标和怎么算做完即可，不必点名剧本或技能。
- 背后有 22 套剧本（修 bug、加功能、重构等每类任务一套做法）、36 个技能（如 /how 讲清代码、/bro 翻成大白话）和 24 条原则（如「先删再加」「证明它能用」）。
- 开始前准备：一个能改代码、能执行命令的 AI 编程工具；可用的模型；一个放在 Git 里的真实项目；只有用 npx skills 安装时才需要 Node.js 22.20 以上。

## 验证和交付

- 第一句就写明怎么算做完，回复里应有真实的命令和输出，跑不了的要写明「说不准」。
- 按改动要证据：命令行跑真实命令；界面在运行的应用里走一遍；解析器或数据迁移回放存好的输入；性能做前后测量对比；存储把写进去的值读出来。
- 让 AI 自己在应用里验证：给项目配一个验证技能，AI 交给你之前自己试跑，试跑没通过就不用它生成的东西；把验证技能提交进仓库并定期复查。
- 开 PR 时整理成几个小提交；盯 PR 时依次处理冲突、评审意见和 CI，停在「可以合并」。
- 合并一串 PR 时，每个 PR 由没写过它的 AI 再验一遍，从最底下开始只合并连续通过的几个。
- 卡住时可以回它「apply prove it works」，要求看真实输出而不是构建日志。

## 用熟以后

- 从小处开始：第一天不需要很多技能，同一个错出现第二次，再加一个技能或检查。
- 用原则名一句话纠偏：编译通过就说成功，回 prove it works；出错后补个判断就说修好了，回 fix root causes；同一修法失败两次还在试，回 attack the premise；想在旧适配器上再加一个，回 subtract before you add。
- /reflect 把一次走弯路的教训整理成技能修改建议，分为采纳、拒绝、待定，你批准后才改。
- /correct 翻最近的提交和评审意见，把反复出现的错归类，挑最牢的办法从仓库里堵住。/reflect 改的是技能，/correct 改的是仓库。
- /no-prose 清理写给 AI 的说明：重复代码的删掉，能写成检查的改成 lint 或测试，剩下的做对照试验，没帮上忙的删掉。
- /automate-me 读你在项目里的对话，找出你的习惯，确认后写出你自己的模式技能。
- 改技能之前先评测：改过的技能和原版做同一批任务，做题的 AI 不知道自己在被测，能用命令判断的用命令判，否则交给另一家公司的模型盲评。

## 技能速查

- 教程把技能分为入口、先听懂你、看懂代码等几组。入口有 /poteto-mode、/poteto-help（只回答该用哪个技能，不替你开工）和 /setup-pstack。
- 「先听懂你」一组：/in-your-own-words 让 AI 用自己的话复述你的目标和问题；/sharpen 把提示词改准，补上行家会想到的步骤和检查办法；/reframe 在你说不清要做什么时，给出行家术语并用这些词重写你的描述。
- 「看懂代码」一组：/how 讲清代码现在怎么跑；/why 翻提交记录和 PR 讨论，查清当初为什么这么做；/teach 把两者合成一篇讲解。
