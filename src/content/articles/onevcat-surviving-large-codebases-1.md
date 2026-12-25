---
title: "一些关于开发的杂谈话题 - 中大型 AI 项目工程治理（上）"
title_tr: "Dev Notes: Engineering Governance for Mid-to-Large AI Projects (Part 1)"
author: "王巍 (onevcat)"
source_url: "https://onevcat.com/2026/12/surviving-large-codebases-1/"
published: "2026-12-05"   # 原文发布于 2026-12-05 10:00 JST（北京时间 09:00）
lang: "zh"
tags: ["AI Engineering", "Agents", "Dev Tools"]
license: "CC BY 4.0"
license_url: "https://creativecommons.org/licenses/by/4.0/deed.zh"
mode: "full"
takeaways:
  problem: "在有效代码约 10 万到数百万行的中大型项目里，放手让 AI 持续开发和维护，项目会逐渐腐烂、失控。作者把「聊天驱动开发」（CDD，在一个聊天会话里直接描述需求、让 agent 立刻开发）称为 agent 时代项目腐烂的万恶之源：人会越来越依赖 agent 的提议，最后被它「绑架」、沦为只会点头的批准机器；上下文有限，也让 agent 可能在不知情时推翻之前的决策。其他腐烂路径还包括过度 review 带来的过度防御、拆分不及时，以及决策漂移和左右横跳。"
  viewpoints:
    - "几万行以内的小项目可以全部交给 AI；中大型项目虽然不再由人亲自写代码，仍需要工程化的方法来避免失控。"
    - "「许愿式编程」式的聊天驱动开发，至少目前行不通，会让项目快速失控。"
    - "持久化的记忆是进步的基石：agent 自带的项目记忆零散易失，也难以在不同 agent 之间共享，需要人和 agent 都能读写、人能监督确认的规格文档。"
    - "写代码已经被解决了，开发者的核心能力转向「指导编码」：研究 AI 时代的软件生命周期，为 agent 搭建更舒心的工作环境。"
  solutions:
    - "项目锚与决策持久化：在仓库里准备类似 docs/ai 的目录，配合辅助 skill，为每个决策（新功能、修复、重大调研）建立决策锚点，把决策路径和取舍理由记下来。"
    - "决策切片：复杂修改先拆成若干个各自可测试、可验证的切片，实践中从几个到二三十个都能 hold 住，更多就考虑重新拆分 feature。"
    - "分离讨论和委托：讨论阶段与 agent 紧密协作、形成决策文档；执行阶段把决策放权给 agent 自主实现并验收，相当于更长期、更大规模的「计划模式」。"
    - "认知四象限校准：讨论前先梳理「已知的已知 / 已知的未知 / 未知的已知 / 未知的未知」，目标是把更多信息变成已知，并共同发现未知的未知。"
    - "先有自己的方案：不要一上来就让 agent「给我一个方案」；先不借助 AI 想清楚「如果我来做会怎么做」，再用中立的提问让 agent 出方案，对比差异，找出双方遗漏的未知。作者在这一阶段投入七八成的时间和精力。"
    - "把「脏」工作前置：双方都未知的内容，先让 agent 在干净的最小上下文里做 spike 或 PoC，把可行路径和证据固化下来，再进入实现。"
    - "委托、执行和验收：每个切片控制在一两千行（含测试），必须能发布并能端到端验收；验收标准在讨论阶段就和切片一起写进决策文档，agent 交付时必须拿出证据，切片汇合处另设更大范围的检查点。"
    - "长 loop：按依赖顺序逐个切片，每个切片开新 session，只读决策文档中相关的部分，实现、自测、附证据、提 PR、走完 review 再合并；互不依赖的切片可多 agent 并行。实现中发现决策站不住，要停下回到讨论阶段修改决策文档，而不是在实现的 session 里就地拐弯。"
  scope: "面向有效代码约 10 万行以上的中大型项目，小型项目不必照搬。上篇只讲失控的成因和讨论阶段的对策，实现与校准、review 和重构留给下篇。决策锚点的具体做法见作者此前的代码审核文章和 write-ai-doc skill。"
takeaways_en:
  problem: "In mid-to-large codebases of roughly 100k to several million lines of effective code, letting AI continuously develop and maintain the project unchecked causes gradual rot and loss of control. The author calls \"Chat Driven Development\" (CDD—describing requirements directly in a chat session and having an agent implement immediately) the root of all project rot in the agent era: humans grow dependent on agent proposals until they are \"hijacked\" into rubber-stamp approval machines, while limited context leads agents to unknowingly overturn earlier decisions. Other rot paths include over-defensive code from excessive review, delayed modularization, and decision drift or flip-flopping."
  viewpoints:
    - "Small projects under a few tens of thousands of lines can be handed entirely to AI; mid-to-large projects no longer require humans to write code by hand, yet still require engineering discipline to avoid spinning out of control."
    - "\"Wish-driven\" Chat Driven Development does not work—at least not today—and causes projects to lose control rapidly."
    - "Persistent memory is the foundation of progress: an agent's built-in project memory is scattered, fragile, and hard to share across different agents; teams need specification docs readable and writable by both humans and agents, with human oversight and sign-off."
    - "Writing code is a solved problem; a developer's core skill shifts to \"directing coding\"—studying the AI-era software lifecycle and building a better working environment for agents."
  solutions:
    - "Project anchors and persistent decisions: maintain a repo directory like docs/ai paired with a helper skill to create a decision anchor for every feature, bug fix, or major investigation, recording decision paths and trade-offs."
    - "Decision slicing: break complex changes upfront into independently testable, verifiable slices; in practice anywhere from a handful to 20–30 slices stays manageable, and beyond that the feature should be split."
    - "Separate discussion from delegation: collaborate closely with the agent during the discussion phase to produce the decision doc, then delegate execution so the agent implements and verifies autonomously—a longer-horizon, larger-scale \"plan mode\"."
    - "Four-quadrant knowledge calibration: before discussing, map out \"known knowns / known unknowns / unknown knowns / unknown unknowns\" with the goal of moving more information into knowns and jointly surfacing unknown unknowns."
    - "Form your own proposal first: do not open by asking the agent \"give me a plan\"; first work out \"how I would do it\" without AI, then prompt the agent neutrally for its proposal and compare differences to uncover blind spots on both sides. The author spends 70%–80% of total effort in this phase."
    - "Front-load the \"dirty\" work: for areas unknown to both human and agent, have the agent run a spike or PoC in a clean minimal context to lock down viable paths and evidence before implementation begins."
    - "Delegation, execution, and verification: keep each slice to ~1,000–2,000 lines (including tests), shippable, and verifiable end-to-end; define acceptance criteria alongside slices in the decision doc, require evidence upon delivery, and place broader checkpoints where slices converge."
    - "Long loop: execute slices in dependency order, opening a fresh session per slice that reads only the relevant sections of the decision doc, then implements, self-tests, attaches evidence, opens a PR, completes review, and merges; independent slices can run in parallel across multiple agents. If a decision breaks down during implementation, stop and return to the discussion phase to update the decision doc rather than improvising inside the implementation session."
  scope: "Intended for mid-to-large projects above roughly 100k lines of effective code; small projects do not need this ceremony. Part 1 covers root causes of loss of control and discussion-phase practices, leaving implementation/calibration, review, and refactoring to Part 2. See the author's earlier code-review article and write-ai-doc skill for decision-anchor details."
---
古法手工编程的时代显然已经离我们远去，我相信时至今日，还在坚持自己开个 IDE 或编辑器手写代码的工程师应该已是凤毛麟角了。AI 对软件开发行业的渗透和浸入速度远超想象，我自己周围也充满了各种疑惑：软件开发的出路何在，新时代下人类开发者是否还有必要。

最近不论是在公司业务上、还是在个人开发里，我都算高强度积攒了一些在中型乃至大型项目里的和 AI 一同开发的经验。对于有效代码几万行以内的小型项目来说，全部交给 AI 是可行的。但是在我接触的范围内，当有效代码量级别达到 10 万往后接近 20 万，甚至到数百万行时，我认为答案依然是明确的：虽然我们不再亲自编写代码，但是想让这类中大型项目的开发和维护继续正确运作和避免失控，我们依然需要一些工程化的方法。（之后本文如果没有特别说明，所提到和讨论的项目基本都默认在这个尺寸范围的复杂度中）

这篇文章里我会分享一些在和这类项目相处了大半年后的心得，放在一篇里的话会有点儿长，所以我拆分了一下。在上篇里，我会着重分析一下重度 AI 项目失控的一般情况，以及在讨论阶段避免这类失控的对策。在稍后的下篇里，我会介绍一些实现和校准方面的技巧与方法。希望这两篇文章能够给在此类项目中失控边缘行走的朋友们一些建议。

## 代码腐烂和复杂度来源

AI 可以快速写出优秀的代码，它拥有充足的知识，可以查阅最新的资料，无休止地尝试，然后完成产品目标。但是同时，即使是最强的 AI，在持续维护一个项目上，如果不加干涉放手去让它自行处理，结果也会一团糟：无数隐藏的细节、随意放置的代码、硬编码魔法值导致的易碎代码、工程中的冲突等等都是项目持续发展的噩梦。

我观察过一些 AI 主导的项目的代码腐烂来源（当然也包括自己踩的坑），大致有几条经典的路径：基于 Chat 的开发流程，特别是跨 session 的聊天驱动开发；过度 review 带来的过度防御；项目拆分不及时导致的牵一发动全身；代码和决策漂移和无意义的左右横跳。

围绕这几条路径，我们分别看看它们是什么，以及怎么办。上篇专注于开发流程，下篇会谈如何做好 review 以及重构。

### 聊天驱动开发的问题

“我想要 xxx，你帮我做一下”，模型越来越强，“许愿式编程”变得非常有吸引力，毕竟谁不想一句话就能做出产品呢？在一个 Chat Session 里直接描述需求，让 agent 立即进行开发和验证，我把这个叫做 Chat Driven Development (CDD)。

我认为 agent 时代项目腐烂的万恶之源是 CDD。至少目前为止，我认为它行不通：这样做的项目会快速失控。

相比 agent 这样的硅基生物，以人类为代表的碳基生物的缺点是显而易见的：无法超长期专注，脑容量有限，喜欢偷懒（某种意义上这可能是优点？）。叠加上 agent 和模型能力的进化，这带来一个必然发生的路径：人类一开始把任务交给 agent，但是还对结果负责；接下来 agent 的提案看起来都很正确，于是人类依赖 agent 的提议并倾向于接受；但是在一段时间后，由于人类的局限性，无法回忆起之前决策的路径，于是越来越依赖 agent 的提议；最终只能被 agent 完全“绑架”，被迫卸载自己的大脑，选择全盘接受。

<img class="oimg oimg-light" src="https://onevcat.com/assets/images/2026/cdd-slide-light.svg" alt="聊天驱动开发的失控路径" loading="lazy" /> <img class="oimg oimg-dark" src="https://onevcat.com/assets/images/2026/cdd-slide-dark.svg" alt="聊天驱动开发的失控路径" loading="lazy" />

但是 agent 也不是（至少当前还不是）全能的上帝。它往往给出相对还不错的方案，但是很难给出神之一手；而概率模型的本质决定了它一定会犯错，一定会有给出错误方案的时候。如果在这种时候人类无法通过对项目和工程的理解进行纠正，那么项目就会向腐烂的悬崖滑动。

这个问题的本源来自于 LLM 和人类大脑类似的缺陷，上下文窗口（脑子能记的东西）是有限的。想不起来的知识，自然无法参与决策；“全能”的必要条件是“全知”，agent 确实很强，但当信息不足时，agent 便可能在无知的情况下推翻之前的决策（特别是如果这个决策本身就很暧昧，或者并没有经过仔细考虑），给出错误的方案。于是，项目中出现了矛盾，就好像大雪掩盖了本来通向黎明的道路那样，后续推理路径也变得逐渐模糊。

## 对策：项目锚、决策切片和持久化

往小了说，开发者在超出自己记忆能力时，会使用文档或者笔记将知识固定下来，并在之后参考；往大了说，人类在遇到重大事件时，会把它们写进历史，传承给下一代作为教训。持久化的记忆是进步的基石。

现在的 agent 大部分有基于项目的“记忆”，遇到决策或者有意义的行为时，会向自己的项目文件夹里写上一条。但是这样的记忆是零散且易失的，作为用户偏好使用时可能可行，但是在实际工程中，我们需要的更多的是决策路径和判断这样更“形而上”（或者用更时髦的词，第一性原理）的东西。更不要说当我们使用不同 agent 协作或迁移（这经常发生，我自己也同时使用各个前沿模型）时，这些在 agent 护城河内部的杂乱知识应该如何共享的问题了。

我们对此应该要有对策，最简单的就是准备 agent 长期能读能写，但同时人类也能监督/确认/签字的规格文档，文件系统和代码仓库就是放它们的天然最好的地方。对于中大型项目中的每一个决策，不管它是新的 feature，还是已有问题的修复，或者是一次重大且完整的调研，我都会为它建立一个所谓的决策锚点。这一点，我在之前[关于 review 的文章](https://onevcat.com/2026/10/agent-review/#%E7%94%A8-docs-ai-%E8%AE%A8%E8%AE%BA%E5%92%8C%E8%AE%B0%E5%BD%95-spec)里已经详细介绍过。简单来说，就是在项目中准备一个类似于 `docs/ai` 这样的文件夹，配合[辅助 skill](https://github.com/onevcat/Prowl/blob/main/.claude/skills/write-ai-doc/SKILL.md)，将讨论得到的决策持久化。我们之后马上就会介绍和 AI 进行高效讨论的一些技巧。

对于一个稍微复杂的 feature，我不指望、也还不愿意用一个超长的 prompt 或者 session 完全放手。如果那么做的话，我会很快失去对项目的掌控，沦为批准机器和点头工具人。我需要至少在我能理解的范围内，对项目的行为和今后的方向继续做出解释（也许这是旧时代开发者的一点儿可怜的自尊？）。因此，对于复杂修改，我都会提前进行决策的切片，让每个切片专注负责可测试可验证的一个部分，然后再根据切片安排实际的实现。

比如下图就是一个我最近在做的功能的决策切片，实践下来，这类切片从若干个到二三十个时，都能比较准确地 hold 住。再往上可能会拉长交付时间和出现更多决策矛盾。所以如果切片更多的话，可能重新考虑 feature 拆分会是好主意。

<img class="oimg oimg-light" src="https://onevcat.com/assets/images/2026/slice-dep-light.svg" alt="决策切片依赖关系" loading="lazy" /> <img class="oimg oimg-dark" src="https://onevcat.com/assets/images/2026/slice-dep-dark.svg" alt="决策切片依赖关系" loading="lazy" />

在捋清所有关系后，我基本就可以把实现的工作用一个长 loop 做完。每个切片基本都可以保证收束在一个干净的不会压缩的上下文窗口中，取得最好的效果。关于这部分，在文中也会稍微介绍。

这套做法不仅在我的开源项目中使用，在企业开发里也有很好的效果。在长期开发中，agent 对产品的理解不仅来源于代码，它也在手边有一套决策来源的信息。在进行新的决策时，人类和 agent 都能参考以前的决策，弄明白现有的取舍从何而来，有何顾虑。

## 对策：分离讨论和委托

可以说，这份决策文档的质量，决定了最终交付的质量。如何形成这样一份决策文档，就变得非常关键了。

另外，对于复杂 feature，以现在的前沿模型能力来说，在一个 session 中直接从讨论到实现完成并非不可能，但是这必然远超人类的认知能力。如果我们选择这么做，那么一定最终会回到被迫卸载大脑的境地。

我对此的对策是，我们应该尽可能分离讨论阶段（形成决策文档）和执行阶段（将任务分解并委托给 agent）。前半部分我们和 agent 紧密协作，心灵相通，形成决策；后半部分我们将决策放权，让 agent 自主工作，并完成验收。你可以把它看成一个更加长期和大规模的“计划模式”，它帮助人类和 agent 在中大型项目里尽可能长时间地“生存”下去。

## 如何讨论

### 认知四象限校准

在开始和 agent 讨论前，人类最好先进行一次思维的校准，对于想要做的内容，必要信息会分布在四个信息象限中：

1. 已知的已知：在系统中，这对我是明确且清晰的知识，这是人类推理的原点
2. 已知的未知：需要研究和确认，我有可能将不知道的东西转换为知道
3. 未知的已知：存在于认知中的知识，但它们在沉睡，需要某种连接才能唤醒
4. 未知的未知：信息的盲点，待认知和待学习的东西，单凭自己的力量很难利用它们

在这个话题上，agent 面临的问题和人类几乎一致：

1. 已知的已知：Agent 能直接读取的已有的代码和文档，可以用来直接解决问题，是最准确的信息
2. 已知的未知：隐含的条件和通过读取的外部能获取的信息，可以在需要时连接外部或者询问人类
3. 未知的已知：沉睡在模型参数深处没有激活的神经元或者一个无人参照的文件引用，具备相关知识，但没有意识到可以应用于当前问题，需要人类提示
4. 未知的未知：隔绝于模型读取能力的外部信息，包括无法查证的对项目细节的依赖等

<img class="oimg oimg-light" src="https://onevcat.com/assets/images/2026/knowledge-quadrant-light.svg" alt="认知四象限" loading="lazy" /> <img class="oimg oimg-dark" src="https://onevcat.com/assets/images/2026/knowledge-quadrant-dark.svg" alt="认知四象限" loading="lazy" />

形成高质量决策的要点，在于更全面的信息和知识，以及一点点闪光的想法，把尽可能多的信息转换到“已知的已知”。避免项目失败和失控的要点，则在于人类和 agent 共同挖掘和意识到“未知的未知”，把它们转换到前两种情况。这就是讨论阶段的核心命题，它是一个开发者和 agent 一起，取长补短，将信息梳理清晰，并以此制定目标和计划的过程。

### 预讨论和你的方案

落实到具体执行，也有一些小技巧。

对 LLM 来说，空上下文是注意力最为集中的时候，对人来说也是如此。当一个想法已经“注入”到你的脑子时，你就会倾向于不再批判性地思考，而是接受和顺从，于是“未知的未知”便不再被纳入思考，决策的质量也可能因此下降。因此，在进行决策讨论时，想清楚你到底是想让 agent 代替你思考，还是想让 agent 协助你思考。

一个良好的习惯是，不要直接上来就和 agent 说“给我一个关于 xxx 的方案”这样的话，这种做法让渡了你作为人类的思考。更好的做法是，先不要借助 AI，自己从“已知的已知”开始，先形成一个假设：大致回答“如果我来做，我会怎么做”这个问题。这个假设只存在于你的脑子里，或者有点儿复杂的话，可以存在于白板或者纸张上（但不要告诉 agent！请不要剥夺它自己的思考）。这是基于你当前对系统的理解，所得到的你的版本。猜得不好也没关系，想法幼稚也没关系（我们都没有 agent 聪明，但是我们更有个性），有遗漏也没关系，你要做的是把这个想法记下来。

然后你就可以去问 agent “给我一个方案”的问题了，当然，你需要调整你的 prompt，用相对中立和不带预设的文法，并提供它足够的“已知的已知”，看它的做法与你的有什么不同。一般来说，agent 被训练得只能给出中庸和保险的方法，在工程上这当然没有错，有时候甚至是唯一答案。如果 agent 的建议和你的想法很不一致时，停下来观察并思考：是不是你或者 agent 漏掉了一些未知，你和 agent 的未知是否能够互补（比如 agent 考虑到了你完全没想到的地方，或者你知道但 agent 不知道的信息造成了方案的差异）。如果在这个过程中你们能互相发现彼此的“未知的未知”，那么最后的方案一定会是更好的方案。

我自己总会在这个阶段花费最多的时间，可能整个工作里七八成的时间和精力都会在和 agent 讨论并确定方案。这些时间确保了我依然理解整个系统，以及在这种项目中我的“已知”能够保持新鲜，“未知”不会过度堆积。

### 把“脏”工作前置，腾出干净上下文

没有必要让 agent 在巨型的代码泥潭里挣扎。在 agent 辅助的当下，像是 spike 和 PoC 这类东西已经变得非常廉价，我们甚至也可以在这个阶段就建立合理的 benchmark，在写下第一行代码前，就在原型阶段把优化都做完。

在决策期间，如果有一些人类和 agent 双方都未知的内容，我会主动先安排 agent 进行 spike 阶段，在一个相对干净的最小上下文中，通过快节奏的实验，把所有的可能性都探索清楚，消除技术或需求上的未知。

相比于在实际任务（不要忘记 agent 将要在一个中大型代码库中工作）期间，分散注意力去做探索，甚至出现问题后切换方向尝试，在开始阶段就把可行的路径确定清楚，然后把结论和证据找地方固化下来。这样一来，实现阶段就能有已经经过实际验证的内容，并在干净清晰的上下文里工作，这能提升任务成功率，避免未经确认的方向和无意义的来回纠结修改，而它们正是烂代码出现的一大来源。

### 委托、执行和验收标准

当讨论清楚后，实现就变得非常简单了。

我一般会把一个大的 feature 在讨论阶段进行拆分，在本文早些时候的图里，你应该已经看到过一个典型的切片拆分例子了。

比如一个中型的 feature，可能被拆分成若干小的交付切片。每个切片被刻意控制在一两千行（包含测试。纯产品代码的话可能控制在几百行的规模），各个切片都应该能被发布：比如能够部署或者通过桩能够实际运行。这个发布必须要能被某种程度地 E2E 验收：单纯只是 unit test 的验收并不可靠，单元测试很有用，它能保证“逻辑上应该没问题”，但它和“实际上没问题”还有差距。

每个切片的验收可以是一段能实际跑起来的 E2E 脚本和成功信号，可以是一组 CLI 命令和经过判断的真实输出，也可以是 agent 自己驱动模拟器或浏览器留下的截图和录屏（这也是我之前折腾 [sim-use](https://onevcat.com/2026/07/sim-use/) 的初衷）。不论形式如何，验收标准都要在讨论阶段就和切片一起写进决策文档，而不是等代码写完了再去想，甚至让 agent 去决定什么算对；其次，agent 交付时必须拿出证据，而不是一句轻飘飘的“我已经验证过了”。

另外，对于切片汇总的地方，我会安排额外的检查。前面切片图里那些 C 开头的节点就是这类检查点：几个可以通过小检查（比如单元测试）的切片汇合之后，在这里做一次范围更大的验收，确认它们拼在一起以后依然能用。

有了切片和验收标准，前面提到的“长 loop”也就顺理成章了：按依赖顺序取出下一个切片，开一个新的 session，让 agent 只读决策文档里和它相关的部分，然后实现、自测、附上证据、提交 PR、走完 review，合并后再进入下一个。切片的边界就是上下文的边界，每一轮都从干净的状态开始，不需要压缩，也不会被上一个切片的细节干扰。而互相没有依赖的切片，也可以用多个 agent 并行起来开发，达到真正的效率解放。

人类在这个阶段的工作，主要是在检查点看证据，有空的话亲手用一用。如果实现到一半发现某个决策站不住了，正确的做法是停下来，回到讨论阶段修改决策文档，再继续 loop，而不是在实现的 session 里就地拐弯。后者正是决策漂移和左右横跳的开始，关于这部分，我们留到下篇再细说。

把整个流程串起来，大概是这个样子：

<img class="oimg oimg-light" src="https://onevcat.com/assets/images/2026/discuss-delegate-light.svg" alt="分离讨论和委托" loading="lazy" /> <img class="oimg oimg-dark" src="https://onevcat.com/assets/images/2026/discuss-delegate-dark.svg" alt="分离讨论和委托" loading="lazy" />

## 小结

编写代码这件事已经被解决了，再勤奋的人类也不可能有前沿模型的编码效率。但是软件工程中依然有大量需要改造的余地，需要合理且符合新时代的工程治理方式。将更多精力从编码本身转移到指导编码，研究软件在 AI 时代的生命周期，为 agent 搭建更“舒心”的工作环境，并尝试和它们共存，互相补充和提供信息以推进工作，可能是接下来一段（也许是一小段？谁知道明天的模型会怎样..）时间里，一个有追求的开发者需要打磨的核心能力。

这部分关于工程治理的内容，还另有一些关于后期维护和避免混乱的想法。但这里已经够长了，请允许我在下篇里继续。

许愿简单，但让这个愿望长久持续地熠熠发光，并不容易。
