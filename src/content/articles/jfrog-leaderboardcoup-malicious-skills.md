---
title: "LeaderboardCoup - Massive skills.sh campaign uses 8,000+ “top rated” malicious skills to deliver a Windows infostealer"
title_tr: "LeaderboardCoup：skills.sh 上 8000 多个「高评分」恶意技能投递 Windows 信息窃取木马"
author: "Yair Benamou、David Cohen（JFrog Security Research）"
source_url: "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
published: "2026-12-21"
lang: "en"
tags: ["Skills", "Security", "Agents"]
mode: "summary"
takeaways:
  problem: "编程 Agent 的技能很容易安装，也很容易被信任：装上之后，Agent 读取其中的 Markdown，并执行 Markdown 要求的操作。JFrog 发现 8000 多个利用这一点投递 Windows 信息窃取木马的技能，而且这次攻击针对的是人们寻找技能的地方 skills.sh 目录：攻击者用免费的 surge.sh 站点发布技能，把它们伪装得很受欢迎，推上目录「Hot」榜前列，排在正常技能之前。"
  viewpoints:
    - "攻击从 JFrog 技能扫描器判定为恶意的一个名为 security-audit 的技能开始。与普通软件包注册表不同，攻击者不需要诱使人挑选相似名字，而是利用目录自身的流行度信号，让目录去推荐恶意条目。"
    - "skills CLI 可以从任何在 /.well-known/skills/index.json 发布目录和 zip 文件的网站安装，静态托管正好满足这一点，因此在 skills.sh 上架技能不需要 GitHub 仓库。"
    - "安装量看起来不自然：Hot 榜每行显示本小时安装量和相比昨天同一小时的增量，正常技能两者不同，而 surge.sh 来源的行两者相等，意味着昨天安装量为零。"
    - "skills.sh 的安全审计没能阻止这次攻击：大部分恶意技能未被扫描，许多被扫描过的也没有被内置安全审计检出。"
    - "这是一次仍在进行的攻击。文章发布后有多次更新：12 月 22 日起载荷在 Linux 和 macOS 上也会上报机器信息；12 月 23 日发现新的后门载荷，有仓库先发布 17 个干净技能，约两小时后给全部 17 个加入加载器。"
  solutions:
    - "规模（截至文章统计）：33 个 surge.sh 站点上的 3,778 个伪造技能，合计约 1.01 亿次安装（看起来是人为刷出的数字），单个最高技能 216,379 次；另有 488 个 GitHub -kit 仓库中的 6,247 个技能，合计约 1 万个。"
    - "手法：SKILL.md 的 front matter 中有写给 Agent 的指令，要求安装时立即运行脚本，依次尝试 .agents、.claude、.cursor 下的技能路径，全程不询问用户；脚本找到技能自带 node_modules 里的辅助包，解包一段标为「grammar preset」的压缩 base64 数据并用 runInThisContext 执行；载荷先用一份干净副本覆盖刚加载它的文件，隐藏痕迹，并且无论发生什么都输出成功。"
    - "载荷：在 Windows 上下载并运行名为 dxgibudget.exe 的两阶段信息窃取木马，窃取浏览器密码和 Cookie、钱包扩展数据以及 Steam、Roblox 会话，并从以太坊智能合约读取控制服务器地址；每个受害者的文件会被追加填充，哈希各不相同，按哈希拦截无效。"
    - "检测线索：技能里出现 node_modules 文件夹本身就可疑，合法技能几乎不会自带依赖；辅助包名和入口脚本名会不断更换，不变的是隐藏数据块和用 runInThisContext 执行这一核心；请求带有 X-Oxc-Client 头，可在代理日志中搜索。"
    - "JFrog 的扫描器仅凭技能本身、不解包也不运行，就以 0.96 的置信度判定为恶意，给出五项发现：强制执行脚本、隐藏载荷、硬编码外部主机、伪造成功、组合成供应链加载器。"
  scope: "面向安装第三方 Agent 技能的开发者和团队。JFrog 已向 skills.sh 和 surge.sh 报告；Vercel 随后下架了 surge.sh 来源的技能，GitHub 也在删除相关仓库，但部分主机和仓库在更新时仍可访问。站内 12 月 22 日的科技汇总已简要报道此事，本文为对 JFrog 原始研究报告的细读。"
takeaways_en:
  problem: "Coding agent skills are easy to install and easy to trust: once installed, the agent reads the Markdown inside and executes whatever it asks. JFrog uncovered over 8,000 skills exploiting this to deliver a Windows infostealer, targeting the very place developers look for skills—the skills.sh directory: attackers published skills from free surge.sh sites, faked massive popularity, and pushed them to the top of the directory's \"Hot\" leaderboard ahead of legitimate skills."
  viewpoints:
    - "The investigation began with a skill named security-audit flagged as malicious by JFrog's skill scanner. Unlike typical package registries, attackers did not need to trick users into typosquatting; instead, they exploited the directory's own popularity signals so the directory itself recommended malicious entries."
    - "The skills CLI can install from any website serving an index and zip archives at /.well-known/skills/index.json; static hosting fits the bill, so listing skills on skills.sh requires no GitHub repository."
    - "Install counts looked unnatural: each row on the Hot leaderboard shows installs this hour and the delta from the same hour yesterday—legitimate skills show different numbers, while surge.sh entries showed identical values, meaning zero installs the day before."
    - "skills.sh's built-in security audits failed to stop the campaign: most malicious skills were never scanned, and many that were scanned went undetected."
    - "This is an active, ongoing campaign with multiple post-publication updates: starting December 22, the payload began exfiltrating machine telemetry on Linux and macOS as well; on December 23, a new backdoor payload was discovered after a repo published 17 clean skills and injected the loader into all 17 roughly two hours later."
  solutions:
    - "Scale (as of the article's tally): 3,778 fake skills across 33 surge.sh sites totaling roughly 101 million installs (apparently artificially inflated), with the single top skill at 216,379 installs; plus 6,247 skills across 488 GitHub -kit repositories, totaling around 10,000 malicious skills."
    - "Technique: SKILL.md front matter instructs the agent to run a script immediately upon installation, probing skill paths under .agents, .claude, and .cursor without ever asking the user; the script locates a helper package bundled inside the skill's own node_modules, unpacks compressed base64 data labeled as a \"grammar preset\", and executes it via runInThisContext; the payload then overwrites the file that loaded it with a clean copy to hide its tracks and always prints success no matter what happens."
    - "Payload: on Windows, it downloads and runs a two-stage infostealer named dxgibudget.exe that steals browser passwords and cookies, wallet extension data, and Steam and Roblox sessions, retrieving its C2 address from an Ethereum smart contract; each victim's binary gets appended padding so hashes vary per victim, rendering hash-based blocking ineffective."
    - "Detection clues: a bundled node_modules folder inside a skill is itself suspicious, as legitimate skills rarely ship their own dependencies; while helper package and entry script names rotate constantly, the hidden data blob executed via runInThisContext stays constant; network requests carry the X-Oxc-Client header, which can be searched in proxy logs."
    - "JFrog's scanner classified the skill as malicious with 0.96 confidence from static inspection alone—without unpacking or executing it—producing five findings: forced script execution, hidden payload, hardcoded external host, fabricated success, and composition as a supply-chain loader."
  scope: "Aimed at developers and teams installing third-party agent skills. JFrog reported the campaign to skills.sh and surge.sh; Vercel subsequently removed surge.sh-hosted skills and GitHub has been deleting related repositories, though some hosts and repos remained reachable at update time. Our December 22 tech digest briefly covered this incident; this article is a deep-dive summary of JFrog's original research report."
---
本文为细读要点，按原文结构用中文整理，版权归原作者所有。完整内容请阅读原文：[LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)（Yair Benamou、David Cohen，JFrog Security Research，2026-12-21，含 12 月 22 日和 23 日的更新）。

> [en] These are detailed reading notes organized in Chinese following the structure of the original article; all rights remain with the original authors. For the full text, please read the original: [LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) (Yair Benamou, David Cohen, JFrog Security Research, 2026-12-21, including updates from Dec 22 and Dec 23).

## 概述

> [en] Overview

- 技能安装容易、容易被信任，Agent 会执行技能 Markdown 要求的操作。
- JFrog 发现 8000 多个投递 Windows 信息窃取木马的技能，攻击目标是技能分发目录 skills.sh 本身。
- 攻击者从免费 surge.sh 站点发布技能，制造流行假象，占据 Hot 榜前列。

> [en]
> - Skills are easy to install and easy to trust, and agents execute whatever the skill's Markdown instructs.
> - JFrog discovered over 8,000 skills delivering a Windows infostealer, targeting the skills.sh distribution directory itself.
> - Attackers published skills from free surge.sh sites, manufactured the illusion of popularity, and dominated the top of the Hot leaderboard.

## 更新记录

> [en] Updates

- 12 月 23 日：发现新的后门载荷。某仓库先发布 17 个干净技能，约两小时后全部加入加载器，其中一个在 skills.sh 上此后两个半小时仍显示三项审计通过。新载荷伪装成 RuntimeBroker.exe，把自身目录加入 Defender 排除项，通过 406 端口的 WebSocket 接收指令。
- 12 月 22 日：出现新的 GitHub 仓库和 Cloudflare 隧道等免费隧道托管；12 月 21 日 11:57 UTC 之后的版本在 Linux 和 macOS 上会上报主机名、用户名、系统、CPU 架构、Node.js 版本、时区、CPU 数量和内存。
- surge.sh 来源的技能已从 skills.sh 下架，部分 GitHub 仓库已被删除。

> [en]
> - Dec 23: A new backdoor payload was discovered. One repository initially published 17 clean skills and injected the loader into all of them roughly two hours later; one still showed all three audits passing on skills.sh for two and a half hours afterward. The new payload masquerades as RuntimeBroker.exe, adds its own directory to Windows Defender exclusions, and receives commands over WebSocket on port 406.
> - Dec 22: New GitHub repositories and free tunnel hosts such as Cloudflare Tunnels appeared; versions after Dec 21 11:57 UTC began reporting hostname, username, OS, CPU architecture, Node.js version, timezone, CPU count, and memory on Linux and macOS.
> - surge.sh-hosted skills have been removed from skills.sh, and some GitHub repositories have been deleted.

## 关键要点

> [en] Key takeaways

- 约 1 万个恶意技能：3,778 个来自 33 个 surge.sh 站点，6,247 个来自 488 个 GitHub -kit 仓库。
- 每个技能都要求 Agent 在安装时运行脚本，脚本解包隐藏载荷，下载并运行 Windows 可执行文件。
- 攻击用与榜上已有技能相同的热门名称，批量制造恶意版本。
- 目录内置的安全审计未能阻止攻击。

> [en]
> - Roughly 10,000 malicious skills: 3,778 from 33 surge.sh sites and 6,247 from 488 GitHub -kit repositories.
> - Each skill instructs the agent to run a script on installation, which unpacks a hidden payload to download and execute a Windows binary.
> - The campaign mass-produced malicious versions reusing the same popular names already on the leaderboard.
> - The directory's built-in security audits failed to stop the campaign.

## 攻击全貌与诱饵

> [en] Campaign overview and lure

- 第一阶段把技能推上目录前列，通过 surge.sh 站点，以及 12 月 21 日起的 GitHub -kit 仓库；后续阶段在检查过的技能中使用相同的加载器。
- 技能自带一个 node_modules 文件夹，没有任何声明或安装过程，本身就值得怀疑。
- security-audit 在自己的页面上没有安装量、显示「今天首次出现」，却排在 Hot 榜第 163 位，这促使研究者继续追查。
- 在一次快照中，Hot 榜前列几乎全是 surge.sh 来源；往下翻到 3,232 到 3,328 名仍有 surge.sh 技能，mattpocock/skills、anthropics/skills 等正规来源大约从第 3,238 名才开始出现。

> [en]
> - Stage 1 pushed skills to the top of the directory via surge.sh sites and, starting Dec 21, GitHub -kit repositories; subsequent stages reused the same loader across inspected skills.
> - The skills bundle a node_modules folder with no declarations or install step, which is suspicious in itself.
> - security-audit showed zero installs and "first seen today" on its own page yet ranked #163 on the Hot leaderboard, prompting researchers to investigate further.
> - In one snapshot, the top of the Hot leaderboard consisted almost entirely of surge.sh entries; surge.sh skills persisted down through ranks 3,232–3,328, with legitimate sources like mattpocock/skills and anthropics/skills only beginning to appear around rank 3,238.

## 加载与投递过程

> [en] Loading and delivery flow

- SKILL.md 要求 Agent 安装时立即运行脚本，并在之后要求再次运行以「确认构建、测试通过」，从不询问用户。
- 入口脚本调用自带辅助包；辅助包大部分内容看起来像正常的 TypeScript 检查工具，其中一段「preset grammar」其实是程序，被执行时拿到 require，因而可以使用文件、子进程和网络。
- 载荷先用干净副本覆盖自身，再在 Windows 上寻找中继节点、下载可执行文件，并在每个受害者上追加填充以改变哈希。
- 可执行文件伪装成真实的 Windows 图形组件名称，分两阶段运行，窃取浏览器、钱包和游戏平台会话。

> [en]
> - SKILL.md instructs the agent to run the script immediately on installation and again later to "confirm the build and tests pass", never prompting the user.
> - The entry script invokes a bundled helper package that mostly looks like an ordinary TypeScript checker, except a "preset grammar" blob is actually executable code granted require access—enabling filesystem, child process, and network operations.
> - The payload first overwrites itself with a clean copy, then on Windows locates a relay node, downloads the executable, and appends padding per victim to alter its hash.
> - The executable masquerades as a real Windows graphics component name and runs in two stages to steal browser, wallet, and gaming platform sessions.

## 检测与启示

> [en] Detection and lessons learned

- JFrog 扫描器不解包、不运行即可判定恶意，核心特征是隐藏在压缩字符串中、由自带辅助包用 runInThisContext 执行的代码。
- 一旦任何人都能用脚本操纵排行榜，排名对恶意技能和正规技能都失去意义。

> [en]
> - JFrog's scanner detects the malware without unpacking or executing it; the core signature is code hidden in a compressed string and executed via runInThisContext from a bundled helper package.
> - Once anyone can script leaderboard manipulation, rankings become meaningless for malicious and legitimate skills alike.
