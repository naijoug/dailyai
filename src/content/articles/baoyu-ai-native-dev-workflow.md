---
title: "我的 AI 原生开发流程：一个真实案例的完整复盘"
title_tr: "My AI-Native Development Workflow: A Full Retrospective of a Real Case"
author: "宝玉"
source_url: "https://baoyu.io/blog/2026-08-24/ai-native-dev-workflow"
published: "2026-08-24"
lang: "zh"
tags: ["AI Engineering", "Agents", "Dev Tools", "Skills"]
mode: "summary"
takeaways:
  problem: "很多人把 AI 开发理解成「让 AI 帮我写代码」，但写代码只是软件开发中的一个环节，而且在 AI 时代反而是变化最小的环节。宝玉用给自己的字幕转录翻译 App（BaoCut）加「远程转录」功能的真实案例，复盘了需求、设计、原型、实现和测试各环节里，人和 Agent 各自做什么。"
  viewpoints:
    - "AI 原生开发本质上仍是传统软件开发流程：可行性分析、方案设计、原型设计、编码实现、测试验证，一个都没少；变的是执行主体，人从一线程序员变成技术总监，只在关键路径上做确认和决策。"
    - "文档在 AI 时代成了人和 Agent、Agent 和 Agent 之间的桥梁，是跨 Session 传递上下文的「记忆载体」。"
    - "确认环节可以合并，但不能省略；人的判断力是整个流程中不可替代的部分。"
    - "瓶颈转移到了代码两侧：左边的设计确认，右边的测试验证与部署。"
  solutions:
    - "可行性分析先行：把用户的原始需求交给 Claude Code 结合项目现状分析，Agent 罗列方案，人基于产品判断和技术直觉拍板，选定方案并补上附加功能。"
    - "设计文档作为桥梁：让 Agent 写出混合产品设计和技术设计的文档，固化需求、架构和接口；进入开发的新 Session 只需一句「按文档实现」。理想状态下每个阶段都产出可留档的交付物，并纳入 git 管理，兼作审计记录。文档版本不及时更新反而会成为错误的上下文。"
    - "高精度原型三合一：借助 Design Skill，把需求、原型、UI 合并成接近成品的高保真原型；原型阶段改布局只是一句话，开发完成后再改成本会指数级上升，所以值得反复打磨（案例中从列表改成 Tab、加状态图标、再从设置页挪到主界面）。"
    - "实现阶段让 Agent 自验证：配合 /goal 按里程碑推进，Agent 自己规划顺序、写代码、跑测试、截图验证，减少人介入的次数。"
    - "测试时把自己当普通用户做黑盒测试，不按开发者预期路径操作；发现的问题直接交给 Agent 修。作者本人没有 Review 代码，但指出金融核心逻辑这类项目仍可能需要 Code Review。"
    - "Skills 只补两侧：辅助设计确认的 Design 类 Skill，和自动部署、发布、/goal 这类减少体力劳动的 Skill；编码本身模型已经足够好，把精力花在流程设计上比花在 prompt 优化上回报更大。"
  scope: "以个人 App 的单个功能开发为例；作者说明是否跳过 Code Review 取决于项目重要程度。"
takeaways_en:
  problem: "Many people treat AI development as \"having AI write code for me,\" yet coding is just one step in software development—and ironically the step that changes least in the AI era. Using a real case of adding a \"remote transcription\" feature to his subtitle transcription and translation app (BaoCut), Baoyu walks through what humans and agents each do across requirements, design, prototyping, implementation, and testing."
  viewpoints:
    - "AI-native development is still fundamentally the traditional software development workflow—feasibility analysis, technical design, prototyping, implementation, and testing verification are all still there; what changes is who executes: humans shift from hands-on programmers to technical directors, confirming and deciding only on the critical path."
    - "Documentation in the AI era becomes the bridge between humans and agents, and between agents themselves—serving as a \"memory carrier\" that passes context across sessions."
    - "Confirmation checkpoints can be merged, but never skipped; human judgment remains the irreplaceable part of the entire workflow."
    - "The bottlenecks have shifted to both sides of coding: design confirmation on the left, and testing, verification, and deployment on the right."
  solutions:
    - "Start with feasibility analysis: hand the raw user request to Claude Code to analyze against the current codebase; the agent enumerates options while the human makes the final call using product judgment and technical intuition, picking an option and adding useful extras."
    - "Use design docs as a bridge: have the agent write a hybrid product-and-technical design doc that locks down requirements, architecture, and interfaces, so a new development session only needs \"implement according to the doc.\" Ideally, every phase produces an archivable deliverable tracked in git that also serves as an audit log—whereas outdated docs become poisoned context."
    - "Merge requirements, prototyping, and UI into high-fidelity prototypes: with a Design Skill, combine all three into a near-production prototype. Changing layouts at the prototype stage takes one sentence, whereas changing them after coding costs exponentially more—making iteration worthwhile (here moving from a list to tabs, adding status icons, and relocating from Settings to the main screen)."
    - "Have the agent self-verify during implementation: pair with /goal to advance milestone by milestone while the agent plans order, writes code, runs tests, and takes screenshots to verify, minimizing human intervention."
    - "Test as a regular user doing black-box testing rather than following developer-expected paths, and hand any issues straight back to the agent to fix. The author skipped code review here, while noting that high-stakes systems like core financial logic may still require it."
    - "Use Skills only to reinforce the two sides: Design Skills to aid design confirmation, and automation Skills like deployment, release, and /goal to eliminate manual toil. Frontier models are already strong enough at coding itself, so investing in workflow design yields far higher returns than prompt tuning."
  scope: "Based on developing a single feature in an indie app; the author notes whether to skip Code Review depends on how critical the project is."
---
本文为细读要点，按原文小节顺序用中文整理，版权归原作者所有。完整内容请阅读原文：[我的 AI 原生开发流程：一个真实案例的完整复盘](https://baoyu.io/blog/2026-08-24/ai-native-dev-workflow)（宝玉，2026-08-24）。

> [en] This is a structured reading summary organized in the order of the original sections, with all rights belonging to the original author. Read the full post: [My AI-Native Development Workflow: A Full Retrospective of a Real Case](https://baoyu.io/blog/2026-08-24/ai-native-dev-workflow) (Baoyu, 2026-08-24).

## 先说结论：流程没变，角色变了

> [en] Conclusion First: The Workflow Hasn't Changed, the Roles Have

- 作者认为，AI 原生开发本质上还是传统的软件开发流程，可行性分析、方案设计、原型设计、编码实现、测试验证一个都没少。
- 变的是执行主体：以前每个环节都由人亲手做，现在人变成指挥官，Agent 变成执行者，人只在关键路径上确认和决策。
- 比喻是从一线程序员升级成技术总监：不再写每一行代码，但要决定做不做、怎么做、做得对不对。

> [en]
> - The author argues that AI-native development is still fundamentally the traditional software development workflow: feasibility analysis, technical design, prototyping, implementation, and testing/verification are all still required.
> - What changes is the executor: previously humans did every step by hand, whereas now humans act as commanders and agents as executors, with humans confirming and making decisions only along the critical path.
> - The analogy is moving from a frontline programmer to a technical director: you no longer write every line of code, but you decide whether to build it, how to build it, and whether it is right.

## 需求从哪来

> [en] Where the Requirement Came From

- 功能来自一个 GitHub Issue：用户有一台算力强的电脑 A 和一台日常办公的电脑 B，希望在 B 上使用 BaoCut 时，把需要算力的转录任务交给 A。
- 作者判断这个需求场景合理、对用户有价值、和产品定位吻合，但没有马上打开编辑器写代码。

> [en]
> - The feature originated from a GitHub Issue: a user had a high-compute machine A and an everyday office machine B, and wanted to offload compute-heavy transcription tasks to A while using BaoCut on B.
> - The author judged the scenario reasonable, valuable to users, and aligned with product positioning—yet did not immediately open an editor to write code.

## 第一关：可行性分析——先决定要不要做

> [en] Gate 1: Feasibility Analysis — Decide Whether to Build It First

- 这是最容易被跳过、但最不该跳过的一步。作者提到前几天做的「本地文本模型辅助拆分对齐字幕」功能，可行性分析时觉得没问题，做完体验很糟，最后砍掉，浪费了几天和不少 token。
- 可行性分析看两个层面：产品上有没有价值、是否匹配定位；技术上能否做到、成本是否可控。
- 这次产品层面已经判断值得做，于是把原始需求发给 Claude Code 做技术可行性分析。Agent 判断可行并列出几个方案，作者比较后选定方案 A（装了 App 就能启动自己的转录服务），并加上方案 0 中「提供 HTTP 转录 API」的附加功能。
- 模式是：Agent 做分析和罗列方案，人做最终判断和拍板。

> [en]
> - This is the easiest step to skip and the one you least should. The author cites a recent "local text model for subtitle splitting and alignment" feature that seemed fine during feasibility analysis, turned out to have a terrible UX once built, and had to be cut—wasting several days and plenty of tokens.
> - Feasibility analysis covers two layers: on the product side, whether it delivers value and fits the positioning; on the technical side, whether it is achievable and cost-controlled.
> - Here, product value was already clear, so the raw requirement was sent to Claude Code for technical feasibility analysis. The agent confirmed it was feasible and listed several options; after comparing them, the author picked Option A (any installed app can spin up its own transcription service) and added an extra capability from Option 0 ("expose an HTTP transcription API").
> - The pattern is: the agent analyzes and enumerates options, while the human makes the final judgment and call.

## 第二关：设计文档——Agent 之间的桥梁

> [en] Gate 2: Design Documentation — The Bridge Between Agents

- 文档有两个新角色：一是给人确认和修改的载体；二是在 Agent Session 之间传递上下文的媒介，因为进入开发往往是新的 Session。
- 作者让 Agent 写的是产品设计和技术设计的混合文档，写清需求、架构和接口。
- 理想状态下，每个阶段结束都生成可留档的交付物，并和 git 结合跟踪变更，这些交付物还可以作为审计记录。
- 作者承认这次设计文档写完后直接去做原型，没有仔细审查，因为信任前面的可行性分析和所用模型；更复杂的项目应仔细审查设计文档，成本远低于写完代码再推翻。
- 确认后的文档就是下一个 Session 的全部起点，只需告诉 Agent「按 docs/remote-transcription.md 实现」。

> [en]
> - Documentation takes on two new roles: a medium for human confirmation and revision, and a vehicle for passing context across agent sessions, since implementation usually begins in a fresh session.
> - The author had the agent write a hybrid product-and-technical design doc clearly specifying requirements, architecture, and interfaces.
> - Ideally, every phase ends with an archivable deliverable tracked in git to follow changes, which also doubles as an audit trail.
> - The author admits jumping straight to prototyping without carefully reviewing this design doc due to trust in the prior feasibility analysis and the model; for more complex projects, thoroughly reviewing the design doc is far cheaper than tearing down finished code.
> - Once confirmed, the document becomes the complete starting point for the next session—you simply tell the agent: "Implement according to docs/remote-transcription.md."

## 第三关：高精度原型设计——需求、原型、UI 三合一

> [en] Gate 3: High-Fidelity Prototyping — Merging Requirements, Prototypes, and UI

- 传统流程中需求文档、原型设计、UI 设计由不同角色完成，每次交接都有信息损耗。AI 加持下三者可以合并成高精度原型，直接包含交互逻辑和视觉设计。
- 作者提到可使用 Claude Design 或自己的 baoyu-design，在对话中说「原型设计」即可触发。
- 原型出来后还要反复调整：布局从列表改成 Tab，把「开启服务」和「访问其他节点」分开；加图标显示服务状态；发现放在设置页太深，又挪到主界面。
- 每次调整只需用自然语言描述想要的变化，人的注意力放在交互是否友好、界面是否美观、使用是否自然这些产品判断上。
- 不建议省掉原型确认：界面和交互开发完成后再改，要同时改代码逻辑、样式、状态管理和测试用例。

> [en]
> - In traditional workflows, PRDs, prototypes, and UI designs are handled by separate roles, with information loss at every handoff. With AI, all three merge into a high-fidelity prototype that directly embeds interaction logic and visual design.
> - The author notes you can use Claude Design or his own `baoyu-design`, triggering it simply by saying "prototype design" in chat.
> - Even after a prototype appears, it still needs iteration: switching the layout from a list to tabs to separate "Enable Service" and "Connect to Other Nodes," adding icons for service status, and moving the entry point from Settings (too deep) onto the main screen.
> - Each adjustment only takes a natural-language description of the desired change, keeping human attention focused on product judgment—whether interactions feel friendly, visuals look good, and usage feels natural.
> - Skipping prototype confirmation is not recommended: changing UI and interactions after implementation requires updating code logic, styling, state management, and test cases all at once.

## 第四关：实现——代码已经不是瓶颈

> [en] Gate 4: Implementation — Code Is No Longer the Bottleneck

- 有了设计文档和确认过的高精度原型，让 Agent 写代码对现在的模型来说很简单。作者配合 /goal，把设计文档和原型一起交给 Claude Code，让它按里程碑实现。
- 作者强调的技巧：让 Agent 自行验证，写完跑测试、失败自己调试，改完界面自己截图确认，相当于给 Agent 自己的反馈循环。
- 这也是为什么跳过 Code Review 直接黑盒测试相对安全：Agent 自身能力加上开发过程中的自验证，产出质量较高。
- 这个阶段人主要是等待，偶尔看一眼进度。

> [en]
> - With a design doc and a confirmed high-fidelity prototype in hand, having an agent write the code is straightforward for today's models. Using `/goal`, the author handed both the design doc and prototype to Claude Code to implement milestone by milestone.
> - A key technique emphasized by the author: let the agent self-verify—running tests after writing code, debugging failures on its own, and capturing screenshots after UI changes—effectively giving the agent its own feedback loop.
> - This is also why skipping Code Review and going straight to black-box testing is relatively safe: the agent's capability combined with in-loop self-verification produces high-quality output.
> - During this stage, the human mostly waits and occasionally checks on progress.

## 第五关：测试——把自己当普通用户

> [en] Gate 5: Testing — Put Yourself in an Ordinary User's Shoes

- Agent 会写测试、跑测试，但不代表可以完全信赖，人需要自己动手试。
- 关键心态：把自己当普通用户而不是开发者。开发者会下意识避开边界情况，普通用户会乱点、输入没想到的内容。
- 作者打开 App，假装第一次看到这个功能，凭直觉使用，看提示是否清楚、交互是否自然、出错时有没有引导，问题直接交给 Agent 修。
- 作者表示自己没有 Review 代码，只做了黑盒测试；这个取舍取决于项目重要程度，金融系统核心逻辑可能仍需 Code Review。

> [en]
> - Agents can write and run tests, but that does not mean blind trust—a human still needs to test hands-on.
> - The key mindset is acting like an ordinary user rather than a developer. Developers subconsciously avoid edge cases, while ordinary users click randomly and enter unexpected inputs.
> - The author opened the app pretending to see the feature for the first time, using it by intuition to check whether prompts were clear, interactions felt natural, and errors gave guidance—handing any bugs straight back to the agent to fix.
> - The author notes he did not review the code and only performed black-box testing; this trade-off depends on project criticality, and core financial system logic may still warrant Code Review.

## 深层思考：到底什么变了？

> [en] Deeper Reflection: What Actually Changed?

- AI 原生开发不是发明新流程，而是用新方式跑旧流程。三个本质变化：
- 执行主体从人变成 Agent，人把精力集中在判断和决策上。
- 确认环节可以合并，但不能省略。可行性确认、技术方案确认、原型/UI 确认、测试确认各有存在理由；可以加速确认，但不能跳过确认。
- 文档重要性更高，既是给人确认和修改的载体，也是 Agent Session 之间传递上下文的媒介；文档版本不及时更新，反而会产生错误的上下文。

> [en]
> - AI-native development is not about inventing a brand-new process, but running the old process in a new way. Three fundamental shifts stand out:
> - Execution shifts from humans to agents, letting humans focus their energy on judgment and decision-making.
> - Confirmation steps can be merged, but not omitted. Feasibility, technical design, prototype/UI, and testing confirmations each exist for a reason; you can speed them up, but never skip them.
> - Documentation becomes even more important, serving both as a surface for human review/edits and as the medium carrying context across agent sessions; failing to keep docs updated creates wrong context instead.

## 关于 Skills 的一个反直觉的观点

> [en] A Counterintuitive Take on Skills

- 瓶颈转移到代码两侧：左边的设计确认，右边的测试验证与部署。
- 作者一般只用两类 Skills：辅助设计确认的 Design 类工具；自动化减少体力劳动的部署、发布，以及按里程碑推进的 /goal。
- 中间的编码，模型已经足够好；把精力花在流程设计上，比花在 prompt 优化上回报大得多。

> [en]
> - The bottlenecks have shifted to both sides of coding: design confirmation on the left, and testing, verification, and deployment on the right.
> - The author generally uses only two categories of Skills: Design tools that assist design confirmation, and automation tools that cut manual toil—deployment, release, and milestone-driven `/goal`.
> - For coding in the middle, models are already good enough; investing effort in workflow design pays far higher dividends than optimizing prompts.

## 写在最后

> [en] Closing Thoughts

- 从 GitHub Issue 到完整可用，写代码几乎没花时间，花时间最多的是可行性判断、原型反复打磨，以及测试时把自己当小白用户。
- 这些恰恰是 Agent 替代不了的部分：做不做、方向对不对、好不好用，都需要人拍板。
- 作者承认放下对代码的执念不容易，自己也是一步步走到「只做黑盒测试」；趋势是人的价值越来越集中在代码两侧。

> [en]
> - From GitHub Issue to a fully working feature, writing code took almost no time; most time went into feasibility judgment, iterating on the prototype, and testing as a novice user.
> - These are precisely the parts agents cannot replace: whether to build it, whether the direction is right, and whether it feels good to use all require human sign-off.
> - The author admits letting go of an attachment to code is not easy—he arrived at "black-box testing only" step by step—but the trend is clear: human value is increasingly concentrated on both sides of the code.
