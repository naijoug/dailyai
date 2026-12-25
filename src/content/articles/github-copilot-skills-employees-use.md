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
takeaways_en:
  problem: "Many repetitive tasks include a preparation step: finding which pages need checking, verifying the source text behind a summary, or confirming whether someone has already replied. That prep work is well suited to an agent, while judgment should remain with humans. Five GitHub employees share how they turned these workflows into Copilot skills and how anyone can write their first skill."
  viewpoints:
    - "An agent skill is a folder containing a SKILL.md file that tells Copilot when and how to complete a task. The folder can be shared with teammates, reviewed in PRs, and iterated on collaboratively."
    - "The author praises the boundary drawn by technical writer Laura Coursen: handing off the prep work while keeping the judgment for herself. A useful question to ask is: what do I want Copilot to prepare for me?"
    - "Instructions do not grant or restrict permissions. Every user still needs access to the repository, Copilot, and any tools or data the workflow uses; to limit what a skill can do, rely on the tool's own permission settings."
  solutions:
    - "Starter example sort-docs: write classification rules in .github/skills/sort-docs/SKILL.md using only the paths provided in the prompt without tools—label .md files under content/ as Article, files under data/reusables/ as shared snippets, and everything else as needing human review. Run /skills reload to try it, then test an unfamiliar path like README.md, which should be flagged as needing human review."
    - "Four internal workflows: Dan Velton from GitHub Legal uses a skill to place highlighted screenshots of the original text beside each claim in a summary inside a Word doc for line-by-line verification; Amanda Evans Kramer on Social uses embed-captions to burn captions into vertical videos in safe zones clear of platform UI controls and check timing; the author's own Cat Herder searches chats, email, and GitHub Discussions for replies and drafts a follow-up message for review if none is found; engineering manager Mike Crittenden's slo-review compares a service's availability targets against internal guidelines and lists discrepancies for team discussion."
    - "Writing your own skill: pick a repetitive workflow, specify one input, the expected result, and one case where you would rather have Copilot ask than guess; keep the first version small enough to check by hand. Submit .github/skills/<name>/SKILL.md via PR, link it in the README with commands, sample inputs, and expected outputs, and ask a teammate to try it without walkthroughs—using their first question to improve SKILL.md."
    - "Cross-project reuse: place personal skills in ~/.copilot/skills/<name>/SKILL.md, and create a private repository for a team collection. Always review files and scripts before installing someone else's skill, and check licenses and preserve required attribution when adapting others' work."
  scope: "Targeted at GitHub Copilot users; examples run in local sessions of the GitHub Copilot app and can also be invoked via copilot in the terminal. The article also notes that GitHub CLI 2.90.0+ can preview public skills—previewing only displays instructions without installing them."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[These are the Copilot skills GitHub employees use every day](https://blog.github.com/ai-and-ml/github-copilot/these-are-the-copilot-skills-github-employees-use-every-day/)（Ashley Wolf，GitHub Blog，2026-12-21）。

> [en] These are detailed reading notes organized in Chinese following the section order of the original article; all rights remain with the original author. For the full text, please read the original: [These are the Copilot skills GitHub employees use every day](https://blog.github.com/ai-and-ml/github-copilot/these-are-the-copilot-skills-github-employees-use-every-day/) (Ashley Wolf, GitHub Blog, 2026-12-21).

## 开头

> [en] Opening

- 场景：你改了文档中被其他页面复用的一段片段里的一句话，PR 只显示一个改动文件，那么该检查哪些文档页面？
- GitHub 技术写作 Laura Coursen 写了一个 Copilot 技能，找出并打开需要检查的页面，审查仍由她本人完成。

> [en]
> - Scenario: you edit one sentence in a documentation snippet reused across other pages, and the PR shows only a single changed file—which documentation pages should you inspect?
> - GitHub technical writer Laura Coursen wrote a Copilot skill to find and open the pages needing inspection, while keeping the review itself in her own hands.

## 在 GitHub Copilot app 里试用第一个技能

> [en] Try your first skill in the GitHub Copilot app

- 先让 Copilot 根据文件路径区分文章和共享片段，不需要 GitHub Docs 仓库或示例文件。
- 写说明：创建 .github/skills/sort-docs/SKILL.md，按给定规则输出每行一个结果。
- 运行：输入 /skills reload，再要求用 sort-docs 分类两个路径，核对结果。
- 测试陌生路径：README.md 应被标为「需要人工检查」，这是有意设计的。
- 如果只改了共享片段，可以在编辑器里搜索文件名，找出引用它的页面；那些页面不会出现在 diff 里。示例技能只负责分类路径。

> [en]
> - Start by having Copilot distinguish articles from shared snippets based on file paths, without needing the GitHub Docs repository or sample files.
> - Write instructions: create .github/skills/sort-docs/SKILL.md to output one result per line according to the given rules.
> - Run it: enter /skills reload, then ask it to classify two paths with sort-docs and verify the results.
> - Test an unfamiliar path: README.md should be flagged as needing human review, which is by design.
> - If you only edited a shared snippet, you can search for its filename in the editor to locate pages referencing it, since those pages will not appear in the diff. The starter skill only classifies paths.

## GitHub 的另外四个工作流

> [en] Four more workflows at GitHub

- 法务：核对合同摘要与原文。技能把相关原文的高亮截图与分析并排放进 Word 文档。
- 社交媒体：给竖屏视频加字幕，并避开平台控件。embed-captions 拆分字幕并烧录，使用 Mona Sans 字体和圆角底框，按语音和场景切换对齐，再检查渲染结果。
- 作者本人：跟进前先检查对方是否已回复。Cat Herder 查找回复，找不到时起草跟进消息，由作者决定是否发送。
- 工程管理：对比服务可用性目标与团队指引。slo-review 列出差异，供团队决定修改目标还是说明例外。

> [en]
> - Legal: verifying contract summaries against source text. The skill places highlighted screenshots of the relevant source passages side by side with the analysis in a Word document.
> - Social media: adding captions to vertical videos while avoiding platform controls. embed-captions splits and burns in captions using the Mona Sans font and rounded background boxes, aligns them with speech and scene cuts, and checks the rendered output.
> - The author herself: checking whether someone has already replied before following up. Cat Herder searches for replies and drafts a follow-up message when none is found, leaving the decision to send up to the author.
> - Engineering management: comparing service availability targets against team guidelines. slo-review lists discrepancies so the team can decide whether to adjust targets or document exceptions.

## 让同事接手

> [en] Handing it off to teammates

- 挑一个重复流程，写下输入、期望结果和一个希望 Copilot 先询问的情况。
- 通过 PR 分享，附命令、示例输入和预期输出；请同事独立试用。
- 指令不授予或限制权限，权限要靠工具设置控制。

> [en]
> - Pick a repetitive workflow and write down the input, expected result, and one case where you want Copilot to ask first.
> - Share it via PR with commands, sample inputs, and expected outputs, and ask a teammate to try it independently.
> - Instructions neither grant nor restrict permissions; permissions must be controlled through tool settings.

## 下一步

> [en] Next steps

- 个人技能放在 ~/.copilot/skills/，团队合集可以放在私有仓库；有读取权限不等于会自动加载，审查后复制整个文件夹并开启新的本地会话。
- 可以用 GitHub CLI 预览公开技能；安装前审查文件和脚本。
- 贡献自己的技能前移除隐私细节，确认有权分享。

> [en]
> - Store personal skills in ~/.copilot/skills/ and team collections in a private repository; having read access does not auto-load them—review first, copy the entire folder, and start a new local session.
> - You can preview public skills with the GitHub CLI; always review files and scripts before installing.
> - Before contributing your own skill, strip out private details and confirm you have the right to share it.
