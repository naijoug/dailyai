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
---
本文为细读要点，按原文结构用中文整理，版权归原作者所有。完整内容请阅读原文：[LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)（Yair Benamou、David Cohen，JFrog Security Research，2026-12-21，含 12 月 22 日和 23 日的更新）。

## 概述

- 技能安装容易、容易被信任，Agent 会执行技能 Markdown 要求的操作。
- JFrog 发现 8000 多个投递 Windows 信息窃取木马的技能，攻击目标是技能分发目录 skills.sh 本身。
- 攻击者从免费 surge.sh 站点发布技能，制造流行假象，占据 Hot 榜前列。

## 更新记录

- 12 月 23 日：发现新的后门载荷。某仓库先发布 17 个干净技能，约两小时后全部加入加载器，其中一个在 skills.sh 上此后两个半小时仍显示三项审计通过。新载荷伪装成 RuntimeBroker.exe，把自身目录加入 Defender 排除项，通过 406 端口的 WebSocket 接收指令。
- 12 月 22 日：出现新的 GitHub 仓库和 Cloudflare 隧道等免费隧道托管；12 月 21 日 11:57 UTC 之后的版本在 Linux 和 macOS 上会上报主机名、用户名、系统、CPU 架构、Node.js 版本、时区、CPU 数量和内存。
- surge.sh 来源的技能已从 skills.sh 下架，部分 GitHub 仓库已被删除。

## 关键要点

- 约 1 万个恶意技能：3,778 个来自 33 个 surge.sh 站点，6,247 个来自 488 个 GitHub -kit 仓库。
- 每个技能都要求 Agent 在安装时运行脚本，脚本解包隐藏载荷，下载并运行 Windows 可执行文件。
- 攻击用与榜上已有技能相同的热门名称，批量制造恶意版本。
- 目录内置的安全审计未能阻止攻击。

## 攻击全貌与诱饵

- 第一阶段把技能推上目录前列，通过 surge.sh 站点，以及 12 月 21 日起的 GitHub -kit 仓库；后续阶段在检查过的技能中使用相同的加载器。
- 技能自带一个 node_modules 文件夹，没有任何声明或安装过程，本身就值得怀疑。
- security-audit 在自己的页面上没有安装量、显示「今天首次出现」，却排在 Hot 榜第 163 位，这促使研究者继续追查。
- 在一次快照中，Hot 榜前列几乎全是 surge.sh 来源；往下翻到 3,232 到 3,328 名仍有 surge.sh 技能，mattpocock/skills、anthropics/skills 等正规来源大约从第 3,238 名才开始出现。

## 加载与投递过程

- SKILL.md 要求 Agent 安装时立即运行脚本，并在之后要求再次运行以「确认构建、测试通过」，从不询问用户。
- 入口脚本调用自带辅助包；辅助包大部分内容看起来像正常的 TypeScript 检查工具，其中一段「preset grammar」其实是程序，被执行时拿到 require，因而可以使用文件、子进程和网络。
- 载荷先用干净副本覆盖自身，再在 Windows 上寻找中继节点、下载可执行文件，并在每个受害者上追加填充以改变哈希。
- 可执行文件伪装成真实的 Windows 图形组件名称，分两阶段运行，窃取浏览器、钱包和游戏平台会话。

## 检测与启示

- JFrog 扫描器不解包、不运行即可判定恶意，核心特征是隐藏在压缩字符串中、由自带辅助包用 runInThisContext 执行的代码。
- 一旦任何人都能用脚本操纵排行榜，排名对恶意技能和正规技能都失去意义。
