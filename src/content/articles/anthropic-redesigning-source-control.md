---
title: "Redesigning source control at Anthropic"
title_tr: "Anthropic 重新设计源代码管理"
author: "Anthropic Engineering"
source_url: "https://www.anthropic.com/research/redesigning-source-control"
published: "2026-10-13"
lang: "en"
tags: ["AI Engineering", "Dev Tools", "Industry"]
mode: "summary"
takeaways:
  problem: "在 Anthropic，写代码已经不再是构建系统或做研究的瓶颈，瓶颈变成了按人类规模设计的开发基础设施：源代码管理、构建和 CI。2026 年 5 月，Anthropic 平均每天合并约 2,500 个代码变更；到 9 月，每天超过 30,000 个。为支撑这种增长，团队自研版本控制系统 Scion，并在五个月内把 monorepo 从 git 完整迁移过来。"
  viewpoints:
    - "git 是去中心化系统，每个克隆都是完整仓库，适合离线工作；但 Anthropic 的客户端几乎都是按定义在线的 Agent 和任务，git 为分布式离线工作设计的特性反而妨碍了扩展。"
    - "主分支历史接近 100 GB，压缩后的工作副本超过 25 GB；仅 CI 每天就有约 2500 万次代码检出，如果朴素拉取，每天会产生超过 600 PB 的 git 流量。"
    - "Claude 写代码的能力既是造成这一局面的原因，也是团队能快速构建高质量、可扩展系统的方式。"
    - "工程师并没有变得不那么重要，但工作在变化：工程师仍提供对系统间组件和设计取舍的理解，很多时候工程师的角色是对 Claude 说「不」。"
  solutions:
    - "面向 Agent 规模的原则：客户端始终在线；客户端与服务器不对称，查询通过 API 暴露，很多任务不需要本地仓库；所有组件水平扩展，任何地方都不保留完整物化的仓库副本；提交必须便宜、增量和无锁；工作副本可选且默认稀疏。"
    - "数据模型：工作单元是 changeset，即预写日志中的一条记录，保存相对第一个父提交变化的文件列表，以及指向 blob 存储中压缩文件内容的内容寻址指针。changeset 在服务器端创建，立即可在各处使用。"
    - "blame、路径历史、提交图跳表等「派生数据」通过一个通用的递归机制从 changeset 计算，可以按需新增类型，并选择即时或延迟计算。"
    - "检出架构：客户端只请求自己需要的 tree 和 blob，逐层递归；节点上的 scion-daemon、区域缓存 scion-cache 和权威 scion-servers 分层，每层缓存命中率超过 99%。"
    - "结果：Scion 基础设施的 CPU 和内存占用比之前的 git 镜像基础设施小 200 倍；CI 和研究任务检出代码快两个数量级（从分钟级到秒级）；仅 CI 就获得 25% 的 CPU 容量收益。"
  scope: "Anthropic 的工作负载很特殊，原文也说明不指望很多组织近期遇到同样的问题，但认为其他使用 AI 编码工具的组织不久也会遇到这些压力点。原文注明 10 月 15 日更新，补充了开创相关技术的项目细节。"
takeaways_en:
  problem: "At Anthropic, writing code is no longer the bottleneck for building systems or doing research—the bottleneck has become developer infrastructure designed for human scale: source control, builds, and CI. In May 2026, Anthropic merged roughly 2,500 code changes per day on average; by September, that exceeded 30,000 per day. To sustain this growth, the team built an in-house version control system, Scion, and migrated its entire monorepo off git within five months."
  viewpoints:
    - "Git is decentralized—every clone is a full repository built for offline work—but Anthropic's clients are almost all online-by-definition agents and automated jobs, so git's distributed offline assumptions actively hinder scaling."
    - "Main-branch history is approaching 100 GB with a compressed working copy over 25 GB; CI alone performs ~25 million checkouts per day, which under naive fetches would generate over 600 PB of daily git traffic."
    - "Claude's coding capability is both what created this pressure and how the team was able to build a high-quality, scalable replacement so quickly."
    - "Engineers have not become less important, though their job is changing: they still provide understanding of cross-system components and design trade-offs, and much of their role is saying \"no\" to Claude."
  solutions:
    - "Principles for agent-scale source control: always-online clients; asymmetric client/server where queries are exposed via API and many jobs need no local repo; horizontal scaling across every component with no fully materialized repo copy anywhere; cheap, incremental, lock-free commits; and optional, sparse-by-default working copies."
    - "Data model: the unit of work is a changeset—an entry in a write-ahead log storing the list of files changed relative to its first parent plus content-addressed pointers to compressed file contents in blob storage. Changesets are created server-side and immediately available everywhere."
    - "Derived data—such as blame, path history, and commit-graph skip lists—is computed from changesets via a general recursive framework, allowing new types to be added easily and computed eagerly or lazily."
    - "Checkout architecture: clients recursively request only the trees and blobs they need; a strict three-tier hierarchy—per-node scion-daemon, regional scion-cache, and authoritative scion-servers—achieves over 99% cache hit rates at every tier."
    - "Results: Scion's infrastructure uses 200x less CPU and memory than the previous git mirror fleet; checkouts for CI and research jobs are two orders of magnitude faster (minutes down to seconds); and CI alone gained 25% CPU capacity."
  scope: "Anthropic's workload is unusual, and the post notes it does not expect many organizations to hit the exact same scale soon, though other teams adopting AI coding tools will likely encounter similar pressure points before long. An October 15 update added details crediting earlier projects that pioneered related techniques."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[Redesigning source control at Anthropic](https://www.anthropic.com/research/redesigning-source-control)（Anthropic Engineering，2026-10-13）。

> [en] This article provides detailed reading notes organized in the original section order. All rights belong to the original author. Read the full piece here: [Redesigning source control at Anthropic](https://www.anthropic.com/research/redesigning-source-control) (Anthropic Engineering, 2026-10-13).

## 背景

> [en] Background

- 在 Anthropic，Claude 能自主迭代研究循环、微优化复杂程序、从零构建新服务，写代码不再是瓶颈；瓶颈变成按人类规模构建的源代码管理、构建和 CI。
- 2026 年 5 月平均每天合并约 2,500 个代码变更；到 9 月每天超过 30,000 个。
- 团队构建了自研版本控制系统 Scion，五个月内把 monorepo 从 git 完整迁移；同期还构建了代码审查界面 Antique、代码搜索、源代码管理 IAM 系统等。本文聚焦 Scion。

> [en]
> - At Anthropic, Claude autonomously iterates research loops, micro-optimizes complex programs, and builds new services from scratch, so writing code is no longer the bottleneck—human-scale source control, builds, and CI are.
> - Average daily merges jumped from ~2,500 in May 2026 to over 30,000 by September.
> - The team built an in-house version control system called Scion and completed a full monorepo migration off git in five months, alongside a code review UI (Antique), code search, and source-control IAM. This post focuses on Scion.

## Growing our monorepo（monorepo 的增长）

> [en] Growing our monorepo

- Anthropic 使用 Claude 写软件的程度远超几乎所有公司，因此往往最早看到按人类规模构建的工具开始吃紧。
- git 的每个克隆都是完整、自包含的仓库，可以离线计算 diff、读取历史和 blame。对绝大多数仓库这是正确设计。
- 主分支历史接近 100 GB，压缩工作副本超过 25 GB；仅 CI 每天约 2500 万次检出，朴素拉取每天会超过 600 PB 的 git 流量。
- 团队用过浅克隆、稀疏检出、promisor remote、内部 git 镜像和 blob 存储中的仓库快照；高峰时运行了几百个内部 git 镜像。随着合并速度上升，这些方案越来越难运维。
- 团队意识到自己和大多数公司一样把 git 当中心化系统使用，而客户端几乎都是在线的 Agent 和任务，于是提出：如果从一开始就按客户端始终在线来设计源代码管理，会是什么样？

> [en]
> - Anthropic relies on Claude to write software far more heavily than almost any other company, so it tends to be the first to see human-scale tooling strain.
> - Every git clone is a complete, self-contained repository capable of offline diffs, history reads, and blame—the right design for the vast majority of repositories.
> - Main-branch history approaches 100 GB and a compressed working copy exceeds 25 GB; CI alone runs ~25 million checkouts per day, which would mean over 600 PB of daily git traffic if fetched naively.
> - The team stacked shallow clones, sparse checkouts, promisor remotes, internal git mirrors (hundreds at peak), and repo snapshots in blob storage, all of which grew harder to operate as merge velocity climbed.
> - Recognizing that, like most companies, they used git as a centralized system—and that clients were almost entirely online agents and jobs—they asked what source control would look like if designed from day one for always-online clients.

## Principles for agent-scale source control（面向 Agent 规模的源代码管理原则）

> [en] Principles for agent-scale source control

- 参考了 Google 的 Piper 和 Meta 的 Sapling 等大型 monorepo 的经验。
- 客户端始终在线：Scion 的客户端和协议围绕始终可达的服务器设计，客户端按需取数据。
- 客户端与服务器不对称：Scion 客户端使用的所有源代码管理查询都通过 API 暴露，很多任务不需要本地仓库；自动 bisect 和 revert 流水线等内部工具依赖这种低成本的程序化访问。
- 一切都必须水平扩展：Scion 的仓库数据是分布式的，每个组件可独立扩展，任何地方都没有完整物化的仓库副本，也没有 packfile，因此不需要仓库维护。
- 提交必须便宜、增量和无锁：Scion 中每次提交、rebase 或合并都发生在服务器端；创建提交和更新下游数据结构的成本要随变更大小而不是仓库大小增长。开发流程不鼓励使用分支和标签这类 ref，因为需要所有服务器达成一致的全局状态是扩展隐患。
- 工作副本可选且默认稀疏：例如只需要某个提交与 merge base 之间 diff 的 CI 任务，可以直接向服务器请求。协议以稀疏检出和按需物化文件的虚拟化检出为中心。

> [en]
> - Draws on lessons from large monorepo systems like Google's Piper and Meta's Sapling.
> - Always-online clients: Scion's client and protocol assume an always-reachable server, fetching data on demand.
> - Asymmetric client and server: every source-control query used by the Scion client is exposed via API, so many jobs need no local repository; internal tools like automated bisect and revert pipelines rely on this cheap programmatic access.
> - Everything must scale horizontally: repository data is distributed, each component scales independently, no fully materialized repo copy exists anywhere, and there are no packfiles—eliminating repo maintenance.
> - Commits must be cheap, incremental, and lock-free: every commit, rebase, and merge happens server-side; commit creation and downstream data updates scale with change size rather than repo size. Workflows discourage refs like branches and tags, because global state requiring consensus across servers is a scaling hazard.
> - Optional, sparse-by-default working copies: CI jobs that only need a diff between a commit and its merge base can ask the server directly. The protocol centers on sparse checkouts and virtualized checkouts that materialize files on demand.

## How Scion works（Scion 如何工作）

> [en] How Scion works

### Data structures（数据结构）

> [en] Data structures

- 工作单元是 changeset，即预写日志中的一条记录。与 git commit 指向 tree 不同，changeset 保存相对第一个父提交变化的文件列表，以及指向 blob 存储中压缩文件内容的内容寻址指针。
- 没有 packfile 要接收，没有锁或跨服务器协调，也没有 ref 要移动，因此可以以很高吞吐接收 changeset。移动 ref 是对单个 Spanner 行的 compare-and-swap，与创建 changeset 分开进行。
- changeset 只记录变化内容，无法快速回答某一行最后由谁修改等问题。blame、路径历史的专用结构和提交图跳表等「派生数据」由一个通用机制计算，每种派生数据递归定义，由父 changeset 的值算出。
- 好处：可以方便地新增派生数据类型；可以选择即时或延迟计算；客户端看不到内部结构，因此可以在不改客户端的情况下优化。

> [en]
> - The unit of work is a `changeset`, an entry in a write-ahead log. Unlike a git commit pointing to a full tree, a changeset stores the list of files modified relative to its first parent plus content-addressed pointers to compressed file contents in blob storage.
> - With no packfiles to ingest, no locks or cross-server coordination, and no refs to move, changesets can be ingested at very high throughput. Moving a ref is a compare-and-swap on a single Spanner row, decoupled from changeset creation.
> - Because changesets record only deltas, they cannot directly answer queries like who last touched a line. "Derived data"—such as blame, specialized path-history structures, and commit-graph skip lists—is computed by a general framework where each type is defined recursively from parent changeset values.
> - Benefits: new derived data types are easy to add; computation can be eager or lazy; and because clients never see internal structures, optimizations require zero client changes.

### Scaling Scion（扩展 Scion）

> [en] Scaling Scion

- 一小组 Scion 服务器提供获取 changeset、计算 diff、查找 merge base、获取 blob 等 API。所有数据按内容寻址，存储后不再变化，任何服务器都可以缓存。服务器本质上是大型缓存，也能即时计算派生数据并写回 Spanner。
- 迁移早期，在自有客户端、仓库格式和协议出现之前，Scion 只回答「元数据」查询。
- scn 客户端的协商不告诉服务器客户端已有什么，只围绕客户端想要的 tree 和 blob：从根 tree 开始，递归请求本地缺少的 tree，再对 blob 重复。每个请求针对一个不会变化的具体对象，任何缓存都能响应，过程可恢复，也没有单个数 GB 的 packfile 响应。
- 节点上的客户端通过 socket 与 scion-daemon 通信，后者为整个节点存储对象；daemon 从定期刷新的快照开始，只与本区域的 scion-cache 通信；缓存缺失时再请求权威的 scion-servers。
- 三层对同一协议响应相同的 RPC，客户端不需要知道缓存拓扑；团队严格强制分层以隔离故障域，避免区域缓存故障压垮上游服务器。
- 每层缓存命中率超过 99%，不需要长期状态，易于扩容。基础设施 CPU 和内存占用比之前的 git 镜像基础设施小 200 倍；检出快两个数量级；仅 CI 就获得 25% 的 CPU 容量收益。

> [en]
> - A small fleet of Scion servers serves APIs for fetching changesets, computing diffs, finding merge bases, and fetching blobs. All data is content-addressed and immutable once stored, so any server can cache it; servers act primarily as large caches that can also compute derived data on the fly and write it back to Spanner.
> - Early in the migration—before Scion had its own client, repository format, or protocol—it answered only "metadata" queries.
> - The `scn` client's negotiation never tells the server what it already has; instead it asks only for the trees and blobs it wants, starting at the root tree, recursively fetching missing trees, and then doing the same for blobs. Every request targets a specific immutable object that any cache can serve, making transfers resumable and eliminating multi-gigabyte packfile responses.
> - Clients on a node talk over a socket to `scion-daemon`, which stores objects for the entire node; the daemon starts from a periodically refreshed snapshot and talks only to its regional `scion-cache`, which falls back to authoritative `scion-servers` on misses.
> - All three tiers speak the exact same RPC protocol, keeping cache topology invisible to clients; the team strictly enforces tiering to isolate failure domains so a regional cache outage cannot overwhelm upstream servers.
> - Cache hit rates exceed 99% at every tier, with no long-lived state and trivial scaling. Infrastructure CPU and memory usage dropped 200x compared to the previous git mirror fleet, checkouts sped up by two orders of magnitude, and CI alone gained 25% CPU capacity.

## What we learned building Scion（构建 Scion 的经验）

> [en] What we learned building Scion

- 构建 Scion 的时间与 Claude Mythos Preview 和 Claude Tag 在内部可用的时间大致重合，两者既放大了 Scion 的需求，也加快了构建速度。
- 例子：团队早先手写了 git 到 Scion 的导入流水线第一版原型，拿到 Claude Mythos Preview 的早期内部快照后让它重写整个流水线，在没有进一步指示的情况下，新版本内存占用减少 20 倍、速度快 4 倍，并保留了导入顺序和数据结构上的隐含不变式。
- 小团队快速开发会更常见：七人团队构建了 Scion、Antique 和另外约六个相关系统，并在五个月内完成迁移，期间每天合并的代码量增长了 10 倍。
- 工程师的工作在变化：参与的工程师都会评价 Claude 写代码比自己好，但工程师仍提供高层组件理解和设计取舍。Agent 有时会为满足某个模式而违反核心系统约束，例如多个系统试图线性读取提交日志来查合并时间，而不是询问代码审查工具。对抗式审查很有效但也可能短视，例如一次审查对信任另一个内部服务过于防御，导致 Claude 加入过多校验和复杂度。团队成员仍审查系统的每个变更请求，但现在审查的是变更意图，而不是逐行读代码。
- 质量和优化显著提升：团队构建了对遇到过的每一种非平凡基础设施和源代码管理交互的封闭模拟，以及模糊测试和复杂的限流；Claude 还找到了重要优化，例如一处祖先查询的算法优化。
- 为 monorepo 安全打下基础：Scion 支持仓库级访问控制，也可以对单个目录设置权限；代码审查工具能表达复杂的语义审批约束，区分仅注释变更和敏感逻辑变更。
- 新的运维水平：团队大量使用 Claude Tag，在 Slack 频道中让 Claude 专注监控单个组件的健康，称为「superfans」，它们能发现传统告警难以捕捉的细微和新出现的问题。
- 重新审视其他按人类规模设计的流程：例如合适的合并队列在 Agent 规模下意义不大；当测试运行期间可能有成百上千个变更合并时，CI 意味着什么也需要重新思考。

> [en]
> - Building Scion overlapped with internal availability of Claude Mythos Preview and Claude Tag, which both amplified the need for Scion and accelerated building it.
> - Example: the team had hand-written a first prototype of the git-to-Scion import pipeline; once they got an early internal snapshot of Claude Mythos Preview, they asked it to rewrite the entire pipeline, and with no further guidance the rewrite used 20x less memory, ran 4x faster, and preserved subtle ordering and data-structure invariants.
> - Small teams shipping fast will become more common: a seven-person team built Scion, Antique, and roughly six related systems and completed the migration in five months, even as daily merged code volume grew 10x.
> - Engineers' work is shifting: engineers on the project say Claude writes better code than they do, yet humans still supply high-level system comprehension and design trade-offs. Agents sometimes violate core constraints to fit a pattern—such as multiple systems linearly scanning commit logs for merge timestamps instead of querying the code review tool. Adversarial reviews help but can be myopic, such as an overly defensive review regarding trust in another internal service that led Claude to add excessive checks and complexity. Team members still review every change request, but now review intent rather than reading line by line.
> - Quality and optimization jumped markedly: the team built hermetic simulations for every nontrivial infrastructure and source-control interaction they encountered, along with fuzz testing and sophisticated rate limiting; Claude also uncovered key optimizations, including an algorithmic improvement for ancestry queries.
> - Foundation for monorepo security: Scion supports repo-level access control as well as per-directory permissions; the code review tool can express rich semantic approval rules distinguishing comment-only edits from sensitive logic changes.
> - A new operational tier: the team uses Claude Tag heavily in Slack channels, assigning dedicated Claude instances—called "superfans"—to watch the health of individual components, catching subtle and emerging issues that traditional alerts miss.
> - Rethinking other human-scale workflows: conventional merge queues make little sense at agent scale, and when hundreds or thousands of changes may land while a test suite is running, what CI even means has to be reconsidered.
