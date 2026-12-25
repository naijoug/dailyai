---
title: "automatically verifying software via loops of agony"
title_tr: "通过「痛苦循环」自动验证软件"
author: "Geoffrey Huntley"
source_url: "https://ghuntley.com/agony/"
published: "2026-12-14"
lang: "en"
tags: ["AI Engineering", "Agents", "Dev Tools"]
mode: "summary"
takeaways:
  problem: "AI 生成软件的正确性让形式化验证走向主流，但 Huntley 提醒要当心炒作：真正有形式化验证经验的人极少，而且形式化方法容易承诺过多、交付不足。他提出用基于属性的测试加上故障注入，自动验证现有软件。"
  viewpoints:
    - "辨别是否真懂形式化方法的简单办法：如果对方开始谈形式化方法，就问「哪一种？」，答不出更深层的分类和取舍就可以离开。"
    - "证明中找不到证明不代表定理错误，反馈有限；而找到违反定理的反例一定能说明定理错误。这就是基于属性的随机测试在证明生态中仍然重要的原因。"
    - "基于样例的单元测试只测你指定的内容，边界情况会漏掉；基于属性的测试应该被日常使用。"
    - "当前模型写属性的能力还不好，但在变好：写好属性的难点在于 LLM 必须推断领域中什么重要，真正的价值来自领域专家指导 LLM 写出高价值的属性。"
    - "不一定需要形式化方法；用合适的技术去「摇动」现有软件，就能找到问题。"
  solutions:
    - "Antithesis 的平台是确定性虚拟机管理程序加模糊测试器，结合基于属性的测试，在故障注入和混沌场景中寻找属性不再成立的情况，并能精确复现缺陷。作者建议构建严肃分布式系统时使用它。"
    - "日常可用两个开源库：Hegel，用 Rust 编写的通用属性测试引擎，通过 FFI 适配主流语言，用于后端和桌面应用；Bombadil，面向网站和应用（移动端、桌面端、终端）的通用属性测试引擎。两者都带有引导 LLM 编写测试的 skill 包。"
    - "属性目录：用 Antithesis 的 skill 包遍历代码库生成属性目录，再结合 Hegel 或 Bombadil 的 skill 包生成高价值的基于属性的测试；发现的问题不直接修，而是每个问题写成 faults/ 下的一份 markdown 报告。"
    - "验证现有软件：用一段提示让多个 Agent 相互协作，在 Linux 上对软件做混沌测试和故障注入（偏移时钟、破坏磁盘读写、丢弃 IO、用 netem 断开网络、干扰 CPU 和内存），寻找基于属性的测试会被打破的反例；同样只写报告不修问题，并限制对外网络访问。"
    - "如果使用 Nix，可以结合确定性的 Rewind VM，回放到任意步骤、附加 gdb、用新种子分叉。"
  scope: "作者写作时刚离开 Antithesis，加入 Shopify；他说明文章不是推广。文中提到这种循环的 token 成本可能超过 1 万美元。"
takeaways_en:
  problem: "Correctness concerns around AI-generated software have pushed formal verification into the mainstream, yet Huntley warns against the hype: very few people have real formal-verification experience, and formal methods frequently overpromise and underdeliver. Instead, he proposes automatically verifying existing software using property-based testing combined with fault injection."
  viewpoints:
    - "A quick litmus test for whether someone actually knows formal methods: when they bring it up, ask \"which kind?\"—if they cannot dive into the deeper taxonomy and trade-offs, walk away."
    - "Failing to find a proof does not mean a theorem is false, giving limited feedback; finding a counterexample that violates a theorem guarantees it is false. That is why randomized property-based testing remains vital even in proof ecosystems."
    - "Example-based unit tests only test what you thought to specify and miss edge cases; property-based testing should be part of everyday engineering."
    - "Current models are still bad at writing properties, though improving: the hard part is inferring what matters in a domain, so the real leverage comes from domain experts guiding LLMs to write high-value properties."
    - "You do not necessarily need formal methods; shaking existing software with the right techniques already uncovers real bugs."
  solutions:
    - "Antithesis pairs a deterministic hypervisor with a fuzzer and property-based testing to hunt for property violations under fault injection and chaos, reproducing bugs deterministically. The author recommends it for serious distributed systems."
    - "Two open-source libraries for everyday use: Hegel, a universal property-based testing engine in Rust targeting mainstream languages via FFI for backend and desktop apps; and Bombadil, a universal property-based testing engine for websites and apps (mobile, desktop, terminal). Both ship with skill packs that guide LLMs in writing tests."
    - "Property catalog: use Antithesis's skill pack to traverse a codebase and build a property catalog, then combine it with the Hegel or Bombadil skill pack to generate high-value property-based tests; instead of fixing bugs immediately, log each discovered issue as a Markdown report under faults/."
    - "Verifying existing software: prompt a swarm of collaborating agents on Linux to run chaos testing and fault injection (skewing clocks, corrupting disk reads/writes, dropping I/O, partitioning networks with netem, perturbing CPU and memory) in search of counterexamples that break property-based tests—again writing reports without fixing bugs, while restricting outbound internet access."
    - "If you use Nix, pair this with the deterministic Rewind VM to replay to any step, attach gdb, and fork execution with a fresh seed."
  scope: "Written right after the author left Antithesis to join Shopify; he notes the post is not a promotion, and mentions that running these loops can exceed $10,000 in token costs."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[automatically verifying software via loops of agony](https://ghuntley.com/agony/)（Geoffrey Huntley，2026-12-14）。

> [en] This is a structured reading summary organized in the order of the original sections, with all rights belonging to the original author. Read the full post: [automatically verifying software via loops of agony](https://ghuntley.com/agony/) (Geoffrey Huntley, 2026-12-14).

## 开头：对形式化方法的提醒

> [en] Opening: A Caution on Formal Methods

- 作者借用《沙丘》中贝尼·杰瑟里特的「痛苦之盒」作比喻，介绍如何构建自己的「痛苦之盒」，用来自动验证 AI 生成的软件。
- 对 AI 生成软件正确性的关注让形式化验证走向主流，但作者强调真正有形式化验证经验的人极少。
- 作者提到过去五个月在 Antithesis CEO Will Wilson 手下工作，并引用其演讲。
- 辨别方法：如果对方开始谈形式化方法，就问「哪一种？」，如果回答不能深入到相关主题和取舍，就可以离开。
- 形式化方法的最大问题之一是承诺过多、交付不足。验证中可以证明定理正确或错误，但找不到证明不代表定理错误，因此写证明时的反馈有限。基于属性的测试的作用是证伪：找到违反定理的反例就能确定定理错误。
- 作者引用 TLA+ 书籍作者 Hillel Wayne 关于形式化验证陷阱、以及他本人倾向基于属性测试的讨论。作者说明自己上周已离开 Antithesis，加入 Shopify。

> [en]
> - Borrowing the Bene Gesserit "box of agony" from *Dune* as a metaphor, the author shows how to build your own "box of agony" to automatically verify AI-generated software.
> - Concern over the correctness of AI-generated software has pushed formal verification into the mainstream, yet the author stresses that very few people have genuine formal-verification experience.
> - He notes he spent the past five months working under Antithesis CEO Will Wilson and cites Wilson's talk.
> - Litmus test: when someone starts talking about formal methods, ask "which kind?"—if they cannot go deep on specific branches and trade-offs, walk away.
> - One of formal methods' biggest flaws is overpromising and underdelivering. While you can prove a theorem true or false, failing to find a proof does not prove it false, giving weak feedback while authoring proofs. Property-based testing focuses on falsification: finding a single counterexample proves the theorem wrong.
> - The author cites TLA+ book author Hillel Wayne on the pitfalls of formal verification and his own preference for property-based testing, and discloses that he left Antithesis the previous week to join Shopify.

## what is antithesis（Antithesis 是什么）

> [en] What Is Antithesis

- Antithesis 的旗舰产品是确定性虚拟机管理程序和模糊测试器，能在操作码级别复现最棘手的 bug；作者建议构建分布式系统时使用。
- 原理是把基于属性的测试与模糊测试结合：平台运行你定义的属性测试，作为「痛苦之盒」探索故障注入和混沌场景，寻找属性不再成立的情况；由于虚拟机管理程序是确定性的，缺陷可以精确复现。

> [en]
> - Antithesis's flagship product is a deterministic hypervisor and fuzzer capable of reproducing the gnarliest bugs down to the opcode level; the author recommends it for anyone building distributed systems.
> - It works by combining property-based testing with fuzzing: the platform executes your property tests inside a "box of agony" that explores fault injection and chaos scenarios looking for broken properties—and because the hypervisor is deterministic, every bug reproduces reliably.

## property-based testing（基于属性的测试）

> [en] Property-Based Testing

- 基于样例的单元测试只测你指定的内容，边界情况会漏掉；基于属性的测试已经存在多年，作者认为应该使用。
- Hegel：用 Rust 编写的通用属性测试引擎，通过 FFI 适配主流语言，适用于后端和桌面应用。
- Bombadil：面向网站和应用（移动端、桌面端、终端）的通用属性测试引擎。

> [en]
> - Example-based unit tests only check what you explicitly write down and miss edge cases; property-based testing has been around for years and should be used.
> - Hegel: a universal property-based testing engine written in Rust and exposed to mainstream languages via FFI, suited for backend and desktop apps.
> - Bombadil: a universal property-based testing engine for websites and applications across mobile, desktop, and terminal.

## these models currently suck at writing properties（模型目前不擅长写属性）

> [en] These Models Currently Suck at Writing Properties

- 作者认为模型目前写属性的能力不好，但在变好。难点在于 LLM 必须推断领域中什么重要。
- 基于样例的测试可以写出大量低价值测试；真正的价值在于领域专家指导 LLM 写出高价值内容，例如支付处理中「客户只被扣款一次」「只被退款一次」这样的属性，然后让机器探索状态空间寻找反例。
- Hegel 和 Bombadil 都带有引导 LLM 编写测试的 skill 包。

> [en]
> - The author notes that current models are still bad at writing properties, though improving—the hard part is that the LLM has to infer what matters in the domain.
> - Example-based tests easily churn out low-value tests; real value comes from domain experts guiding LLMs to write high-value properties—such as "a customer is charged only once" or "refunded only once" in payment processing—and letting machines search the state space for counterexamples.
> - Both Hegel and Bombadil ship with skill packs that guide LLMs in writing tests.

## you need a property catalog（你需要一份属性目录）

> [en] You Need a Property Catalog

- 写属性最难的地方之一是让人以属性的方式思考。Antithesis 提供了不依赖平台也能使用的 skill 包，会遍历代码库生成属性目录。
- 有了属性目录，再结合 Bombadil 和 Hegel 的 skill 包生成高价值的属性。
- 作者给出的提示要求使用 antithesis-research skill 生成属性目录，可以用任意数量的 Agent，然后用 Hegel 或 Bombadil 编写基于属性的测试；不要修复测试暴露的问题，而是每个问题在 faults/ 下写一份 markdown 报告。
- 之后再开始修复发现的缺陷。

> [en]
> - One of the hardest parts of writing properties is learning to think in properties. Antithesis provides a platform-independent skill pack that traverses a codebase to generate a property catalog.
> - Once you have the property catalog, combine it with the Bombadil and Hegel skill packs to generate high-value properties.
> - The author's prompt instructs agents to use the `antithesis-research` skill to build the property catalog (using as many agents as needed), then write property-based tests with Hegel or Bombadil—without fixing any exposed bugs, instead logging each issue as a Markdown report under `faults/`.
> - Only afterward do you begin fixing the uncovered defects.

## verifying existing software（验证现有软件）

> [en] Verifying Existing Software

- 作者再次强调，构建严肃的分布式系统应该使用 Antithesis 平台，虽然昂贵但效果很好。
- 如果不是这类工作，有了目录后可以用一段提示验证现有软件：让一群 Agent 相互通信，在 Linux 上对软件做混沌测试，偏移时钟、破坏磁盘和磁盘读写、丢弃 IO、用 netem 断开网络、干扰 CPU 和内存，寻找基于属性的测试会被打破的反例；可以通过 sudo 安装所需软件，但不要在 Antithesis 平台上运行负载。
- 提示还要求发现问题时不要修复，而是分别写成 fault/ 下的 markdown 文件；可以使用网页搜索，但总体上限制对外网络访问，工作在本机自包含完成。
- 作者说多跑几轮这样的循环，token 成本可能超过 1 万美元。
- 结论：不一定需要形式化方法；形式化方法很好，但用合适的技术摇动现有软件就能找到有价值的问题。
- 使用 Nix 的读者可以结合 Rewind VM：它在确定性的 KVM 虚拟机中运行 Nix 构建、测试套件或任意 Linux 命令，可以回放到任意步骤、在那里附加 gdb，并用新种子分叉。

> [en]
> - The author reiterates that teams building serious distributed systems should use the Antithesis platform—expensive, but highly effective.
> - Otherwise, once you have the catalog, a single prompt can verify existing software: have a swarm of communicating agents run chaos testing on Linux—skewing clocks, corrupting disks and disk reads/writes, dropping I/O, cutting networks with `netem`, and interfering with CPU and memory—to find counterexamples that break your property-based tests; they may install needed tools via `sudo`, without running workloads on the Antithesis platform.
> - The prompt also instructs agents not to fix bugs they discover, instead writing individual Markdown reports under `fault/`; web search is permitted, but outbound internet access is generally restricted so the work stays self-contained locally.
> - Running multiple rounds of these loops can easily exceed $10,000 in token costs.
> - Conclusion: you do not necessarily need formal methods—formal methods are great, yet shaking existing software with the right techniques already turns up valuable bugs.
> - Readers using Nix can pair this with Rewind VM, which runs Nix builds, test suites, or arbitrary Linux commands inside a deterministic KVM VM, allowing replay to any step, attaching `gdb` there, and forking with a new seed.
