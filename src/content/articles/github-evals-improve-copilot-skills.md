---
title: "How to use evals to make GitHub Copilot more effective"
title_tr: "如何用评估让 GitHub Copilot 更有效：用评估驱动开发和改进 Skill"
author: "Ronnie Geraghty、Kay Venkatrajan（GitHub）"
source_url: "https://blog.github.com/ai-and-ml/github-copilot/how-to-use-evals-to-make-github-copilot-more-effective/"
published: "2026-12-16"
lang: "en"
tags: ["Skills", "Dev Tools", "AI Engineering"]
mode: "summary"
takeaways:
  problem: "人们用 Skill 让 GitHub Copilot 处理重复任务，但如何知道一个 Skill 在不同输入和不同模型下都能把工作的每个部分做对？评估可以检查这一点：运行任务，把结果与期望对比。这篇分步指南帮助用户制作和改进日常使用的 Skill。"
  viewpoints:
    - "评估驱动开发：先定义什么是好结果，把它变成评估，再根据评估结果编写或改进 Skill。"
    - "评估已有的 Skill 也值得做：即使每天都在用，也要写下它做什么、好结果是什么样、成功标准是什么。如果标准只是重复 Skill 本身的指令，可能会漏掉 Skill 遗漏的东西。"
    - "失败不一定说明 Skill 有问题，也可能是评估本身有问题：评分规则太严、不清楚或写错，测试用例不符合真实工作，或评估无法运行。"
    - "一次通过的证据有限，因为 AI 输出会变化；通过后要检查 Copilot 是否放宽了评分规则，或把测试用例里的细节抄进了 Skill，这两种情况都会让弱 Skill 显得更好。"
  solutions:
    - "第一步，定义任务：挑一个经常做、会重复交代或纠正的任务，例如整理每周汇报、把会议记录整理成行动项、审查 PR 描述。写出任务说明：何时需要、要做什么、提供什么输入、期望什么结果、成功标准（必须包含、做对、避免什么，哪些只是加分项）、信息缺失时怎么办。标准要具体到能看着结果判断是否通过，例如用「不超过五条要点」来检验「保持简短」。示例：会议记录转行动项，没有负责人的任务标为「需要负责人」，而不是猜测。"
    - "第二步，构建评估：先创建一个只有名称和简短描述、没有指令的空 Skill，再让 GitHub Copilot Evals 根据任务说明创建评估。评估由两部分组成：stimuli（测试用例，每个是一个示例输入加一个请求）和 graders（评分规则）。检查测试用例是否像真实工作、遗漏关键要求时是否会失败、正确答案换种说法是否仍能通过、是否记录了 Copilot 有没有使用该 Skill。测试请求中不要出现 Skill 名称，让 Copilot 像平时一样自己选择。先对空 Skill 跑一次评估，看 Copilot 本来能做到什么。"
    - "第三步，构建能通过评估的 Skill：写 Skill 并运行评估，确认每个测试用例都有回答，对照评分规则阅读答案，因为通过的评分规则也可能漏掉较弱的答案。对每个失败判断该改 Skill 还是评估，每次只做一个聚焦的修改再重跑，对比前后结果。通过后再跑三次，确认稳定通过。"
    - "附加：比较模型。选三个模型，保持测试用例、Skill、评分规则和其他设置不变，比较评分通过情况、是否加载了 Skill、耗时、token 用量和成本。每个模型跑几次再做决定。针对某个模型改进 Skill 后，要用所有目标模型重新评估，因为帮助一个模型的改动可能损害另一个。"
  scope: "使用 GitHub Copilot Evals，可以在 VS Code 扩展、VS Code Agents、Visual Studio、GitHub Copilot app 或 Copilot CLI 中通过对话创建、运行和查看评估，也可以使用 Evals Canvas。运行评估会消耗 Copilot AI 额度，AI 评分也会消耗额度。底层由 Vally 运行评估。可选扩展包括：新模型发布时运行评估、在评分仍通过的前提下把平均 token 用量降低 20%、放入两个 Skill 检查哪个被加载（包括两者都不应加载的无关请求）、把团队 Skill 和评估放进同一个插件市场仓库，以及用 Evals Action 在 PR 中运行评估。"
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[How to use evals to make GitHub Copilot more effective](https://blog.github.com/ai-and-ml/github-copilot/how-to-use-evals-to-make-github-copilot-more-effective/)（Ronnie Geraghty、Kay Venkatrajan，GitHub Blog，2026-12-16）。

## 开头

- Skill 用来处理重复任务，评估用来检查它在不同输入和模型下是否做对每个部分。
- 流程：选定任务，定义好结果，用 GitHub Copilot Evals 写成评估，构建 Skill，运行评估找出问题并修复，再比较不同模型。
- 评估已有 Skill：写下它做什么、好结果和成功标准。

## 开始之前

- 安装工具，打开并信任本地项目文件夹，Skill 和评估保存在其中。
- 评估已有 Skill 时打开包含其文件的项目；如果只安装在 Copilot 设置中，可以把文件夹复制进项目。
- GitHub Copilot app 中要启动绑定到该文件夹的会话。
- 运行评估和 AI 评分会消耗额度；默认情况下未经批准不会运行任何内容。

## 1 定义任务

- 挑一个重复任务，可以让 Copilot 从过去的会话中找出经常重复或纠正的任务。选一个你自己能判断结果的工作。
- 给 Copilot 真实例子：平时用的提示词或 Skill 名称，加上两三个真实输入，其中包括一次需要纠正结果的输入。
- 任务说明包括：要完成的工作、提供的输入、期望的结果、成功标准、信息缺失或不清楚时的处理。
- 阅读并修正 Copilot 写出的任务说明，标准要具体可判断。
- 示例：会议记录转行动项，列出每个约定的任务，给出负责人和提到的截止日期，排除非任务讨论，按负责人分组是加分项；没有负责人时标为「需要负责人」。

## 2 构建评估

- 先创建空 Skill，再创建评估，这样在写指令之前就知道 Skill 必须做对什么。
- Copilot 通常会建议几个测试用例并询问覆盖哪些，选择符合真实工作的。
- 评估包含 stimuli 和 graders。
- 审查评估：测试用例像真实工作；遗漏关键要求会失败；正确答案换说法或包含额外细节仍能通过；记录是否使用了 Skill；请求中不出现 Skill 名称。
- 对空 Skill 先跑一次，了解基线。

## 3 构建能通过评估的 Skill

- 写 Skill 并运行评估，或对已有 Skill 运行评估。
- 审查结果：确认每个用例都有回答，对照评分规则阅读答案。
- 修复失败：先判断是 Skill 还是评估需要改；只有在不符合成功标准或真实工作时才改评分规则或测试用例；每次做一个聚焦修改，再重跑并对比。
- 确认稳定：通过后检查评分规则是否被放宽、测试细节是否被抄进 Skill；再跑三次。

## 附加：比较模型

- 选三个模型分别运行评估，比较通过情况、是否加载 Skill、耗时、token 和成本。
- 保持其他设置不变，只比较模型。
- 模型可能不加载 Skill 也给出好答案。
- 每个模型多跑几次再决定。
- 针对某模型改进后，在所有目标模型上重新评估。

## 可选扩展

- 新模型发布时运行评估。
- 在评分仍通过的前提下把平均 token 降低至少 20%。
- 放入两个不同任务的 Skill，检查每个请求加载了哪个，并加入两者都不应加载的无关请求。
- 用插件市场模板共享团队 Skill，把评估放在同一仓库，并配置在 PR 修改 Skill 时运行评估的 GitHub Actions 工作流。
- 用 Evals Action 在 PR 中运行评估。
- GitHub Copilot Evals 底层使用 Vally。
