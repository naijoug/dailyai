---
title: "These are the Copilot skills GitHub employees use every day"
title_tr: "GitHub 员工每天在用的 Copilot 技能"
author: "Ashley Wolf（GitHub）"
source_url: "https://blog.github.com/ai-and-ml/github-copilot/these-are-the-copilot-skills-github-employees-use-every-day/"
published: "2026-12-21"
lang: "en"
tags: ["Skills", "Dev Tools", "Agents"]
mode: "summary"
takeaways:
  problem: "很多重复工作里有一段准备环节：找到要检查的页面、核对摘要背后的原文、确认对方是否已经回复。这些准备工作适合交给 Agent，但判断仍要留给人。GitHub 的五位员工分享了他们如何把这类流程写成 Copilot 技能，以及普通人如何写出自己的第一个技能。"
  viewpoints:
    - "Agent 技能是一个包含 SKILL.md 文件的文件夹，告诉 Copilot 何时以及如何完成一项任务。这个文件夹可以分享给同事，在 PR 中审查变更，一起改进说明。"
    - "作者赞赏技术写作 Laura Coursen 划的界线：她把准备工作交出去，把判断留给自己。可以问自己：我想让 Copilot 替我准备好什么？"
    - "指令不会授予或限制权限。每个人仍需要有仓库、Copilot 以及流程所用工具或数据的访问权限；要限制技能能做什么，应使用工具自身的权限设置。"
  solutions:
    - "入门示例 sort-docs：在 .github/skills/sort-docs/SKILL.md 写入分类规则，只用提示词给出的路径，不使用工具；content/ 下的 .md 标为 Article，data/reusables/ 下的标为共享片段，其他标为需要人工检查。运行 /skills reload 后试用，再用一个不熟悉的路径 README.md 测试，应得到「需要人工检查」。"
    - "四个内部流程：GitHub 法务的 Dan Velton 用技能把摘要中每项说法对应的原文截图高亮放进 Word 文档，便于逐条核对；社交媒体的 Amanda Evans Kramer 用 embed-captions 把字幕烧进竖屏视频，放在避开平台控件的安全区域并检查时序；作者自己的 Cat Herder 跨对话、邮件和 GitHub 讨论查找回复，找不到时起草跟进消息供她审阅；工程经理 Mike Crittenden 的 slo-review 把服务的可用性目标与内部指引对比，列出差异供团队讨论。"
    - "写自己的技能：挑一个重复的流程，写下一种输入、期望的结果，以及一个你宁愿让 Copilot 问你也不要猜的情况；第一版小到可以手工检查。通过 PR 提交 .github/skills/<name>/SKILL.md，在 README 中链接它，并附上命令、示例输入和预期输出；请同事在没人讲解的情况下试用，用他的第一个问题改进 SKILL.md。"
    - "跨项目使用：个人用途放在 ~/.copilot/skills/<name>/SKILL.md；团队合集可以建一个私有仓库。安装别人的技能前先审查文件和脚本，改编他人作品时检查许可并保留必要署名。"
  scope: "面向 GitHub Copilot 用户，示例在 GitHub Copilot app 的本地会话中运行，也可以在终端用 copilot 调用。文中还提到可以用 GitHub CLI 2.90.0 以上版本预览公开技能，预览只显示说明，不会安装。"
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[These are the Copilot skills GitHub employees use every day](https://blog.github.com/ai-and-ml/github-copilot/these-are-the-copilot-skills-github-employees-use-every-day/)（Ashley Wolf，GitHub Blog，2026-12-21）。

## 开头

- 场景：你改了文档中被其他页面复用的一段片段里的一句话，PR 只显示一个改动文件，那么该检查哪些文档页面？
- GitHub 技术写作 Laura Coursen 写了一个 Copilot 技能，找出并打开需要检查的页面，审查仍由她本人完成。

## 在 GitHub Copilot app 里试用第一个技能

- 先让 Copilot 根据文件路径区分文章和共享片段，不需要 GitHub Docs 仓库或示例文件。
- 写说明：创建 .github/skills/sort-docs/SKILL.md，按给定规则输出每行一个结果。
- 运行：输入 /skills reload，再要求用 sort-docs 分类两个路径，核对结果。
- 测试陌生路径：README.md 应被标为「需要人工检查」，这是有意设计的。
- 如果只改了共享片段，可以在编辑器里搜索文件名，找出引用它的页面；那些页面不会出现在 diff 里。示例技能只负责分类路径。

## GitHub 的另外四个工作流

- 法务：核对合同摘要与原文。技能把相关原文的高亮截图与分析并排放进 Word 文档。
- 社交媒体：给竖屏视频加字幕，并避开平台控件。embed-captions 拆分字幕并烧录，使用 Mona Sans 字体和圆角底框，按语音和场景切换对齐，再检查渲染结果。
- 作者本人：跟进前先检查对方是否已回复。Cat Herder 查找回复，找不到时起草跟进消息，由作者决定是否发送。
- 工程管理：对比服务可用性目标与团队指引。slo-review 列出差异，供团队决定修改目标还是说明例外。

## 让同事接手

- 挑一个重复流程，写下输入、期望结果和一个希望 Copilot 先询问的情况。
- 通过 PR 分享，附命令、示例输入和预期输出；请同事独立试用。
- 指令不授予或限制权限，权限要靠工具设置控制。

## 下一步

- 个人技能放在 ~/.copilot/skills/，团队合集可以放在私有仓库；有读取权限不等于会自动加载，审查后复制整个文件夹并开启新的本地会话。
- 可以用 GitHub CLI 预览公开技能；安装前审查文件和脚本。
- 贡献自己的技能前移除隐私细节，确认有权分享。
