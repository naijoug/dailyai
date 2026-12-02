---
title: "Your Ambition is your Agent's Bottleneck."
title_tr: "你的野心才是 Agent 的瓶颈"
author: "Addy Osmani"
handle: "addyosmani"
source_url: "https://x.com/addyosmani/status/2128026328871952420"
published: "2026-12-02T07:19:48Z"
lang: "en"
day: "2026-12-02"
item: "x-ai-2026-12-02-2030-7"
---
The 10-100x more ambitious version of your goals may be more achievable with today's models than you think. You may be holding yourself back. That's because you need to overcome not just your own but also the model's estimate of its capabilities. If you do, you will rarely be blocked by its ability to do the work; you'll be blocked by the need to verify it, make decisions about it, or kill it. So the essay is mostly about these.

> [zh] 把目标的野心放大 10 到 100 倍，用今天的模型去实现，可能比你想的更容易。你可能在自我设限。因为你要克服的不只是你自己的估计，还有模型对自身能力的估计。一旦越过这两层，你很少会被它「做不了这活」卡住；卡住你的会是核对它做得对不对、对它做出决定，或者砍掉它。所以这篇文章主要讲的就是这几件事。

## The engine and the motor

> [zh] 蒸汽机与电动机

Starting around 1900, US factories began swapping steam engines for electric motors. But many kept the old layout which was line shafts and belts running through the building and multiple floors to keep every machine close to a shaft. Productivity didn't change much!

> [zh] 大约从 1900 年起，美国工厂开始把蒸汽机换成电动机。但很多工厂保留了老布局：天轴和皮带贯穿整栋楼、跨越好几层，好让每台机器都靠近一根轴。生产率几乎没变！

It wasn't until the 1920s that factories were widely built around the motor (one per machine), single stories, and layouts designed for the workflow. The economic historian Paul David uses this example in his 1990 paper The Dynamo and the Computer to explain why computers were also failing to turn up in productivity stats.

> [zh] 直到 1920 年代，工厂才普遍围绕电动机来建造（每台机器一台电机）、改成单层，布局按工作流程来设计。经济史学家 Paul David 在 1990 年的论文《The Dynamo and the Computer》里用这个例子解释，为什么计算机当时也迟迟没在生产率统计中体现出来。

If you put a new motor in the same building as the old engine, you get the same old results.

> [zh] 把新电动机装进为旧蒸汽机盖的厂房，你得到的还是老结果。

The common take is about process. David's explanation is partly economic: it often didn't pay to replace a plant that still worked. The factory owners weren't stupid. But I think there's a lesson about courage here for us, because trying a new design now costs far less than rebuilding a factory. Swapping the engine still feels like the obvious choice, and a completely new design still feels unreasonable. Every week, I see teams do the same with agents: "We'll get a 3x speedup, this is going to take 30 days instead of 90." They keep the same plan, same three features, but faster. They give the agent the same small task they'd give an intern, and judge it by its performance on that.

> [zh] 通常的解读是关于流程的。David 的解释部分是经济上的：一座还能用的工厂，往往不值得替换。厂主们并不蠢。但我觉得这里对我们有一个关于勇气的教训，因为现在尝试一种新设计的成本，远低于重建一座工厂。换发动机仍然感觉是理所当然的选择，而彻底换一套设计仍然显得不合理。每周我都看到团队对 Agent 做同样的事：「我们能提速 3 倍，这件事 30 天就能做完，而不是 90 天。」他们保留同样的计划、同样的三个功能，只是更快。他们给 Agent 的是会交给实习生的那种小任务，然后按它在这件事上的表现来评判它。

Astro Teller, who runs X, Alphabet's moonshot factory, has been saying for years that a 10x improvement is often easier than a 10% one. A 10% improvement is in the same framework, but a 10x is a different framework. There was a time when this was advice for a few moonshot teams. It's now normal for any team building a product. So the essay says plainly: be more ambitious than feels reasonable with agents. Often, you can get the 10x or 100x version of your goal with today's models, but both you and the model think it won't work. We'll explore why and what you have to build to make sure it doesn't end up as scaled-up slop.

> [zh] 执掌 Alphabet 登月工厂 X 的 Astro Teller 多年来一直说，10 倍的改进往往比 10% 的改进更容易。10% 的改进是在同一个框架里，而 10 倍需要另一个框架。曾经这只是给少数登月团队的建议，如今对任何做产品的团队都是常态。所以这篇文章直说：用 Agent 时，要比「感觉合理」更有野心。很多时候，你可以用今天的模型实现目标的 10 倍或 100 倍版本，只是你和模型都觉得行不通。我们会探讨原因，以及你需要搭建什么，才能确保它最后不会变成放大版的垃圾产出。

10x production is easy these days, but I'd say 10x validated production is the goal now. By validation, I mean doing well on three things: verifying that the work is right, deciding whether it's worth shipping and killing it when it isn't. colleague Felix Rieseberg's essay, How to be more ambitious: A tutorial for humans with models)

> [zh] 如今 10 倍的产出很容易，但我认为现在的目标是 10 倍「经过验证的」产出。所谓验证，是指做好三件事：核实工作是对的、决定它值不值得上线、在它不值得时砍掉它。同事 Felix Rieseberg 的文章《How to be more ambitious: A tutorial for humans with models》）

## You're usually the limiting factor

> [zh] 通常你才是限制因素

There's a pattern I've seen dozens of times. Someone asks an agent to do something small, benign and bounded. The agent does well, so they feel good and ask it to do another small, benign task. Six months later, they describe the agent as "good for small stuff." Your agent is only 'good for small stuff' because that's all you've asked it to do.

> [zh] 有一个模式我见过几十次。有人让 Agent 做一件小的、无害的、有边界的事。Agent 做得不错，于是他们感觉良好，又让它做另一件小而无害的事。六个月后，他们会说这个 Agent「适合做小事」。你的 Agent 之所以只「适合做小事」，是因为你只让它做过小事。

We tend to hobble our agents by being under ambitious with the tasks we give them. The job we give an agent is the ceiling for what we can discover about its ability. If we only ever ask for something small, we won't discover the ability to build the more ambitious features or products. If we don't try to discover that ability, it looks like it doesn't exist.

> [zh] 我们往往因为给 Agent 的任务不够有野心而束缚了它。我们交给 Agent 的活，就是我们能发现它能力的天花板。如果我们只让它做小事，就永远发现不了它能做更有野心的功能或产品。如果我们不去尝试发现那种能力，它看起来就像不存在。

Pretend your agent is a superintelligence. It doesn't matter if you believe it's true, just run that superintelligent version of the task. If you assume they have super intelligence (whether you believe that or not), more often than not they can surprise you at what they can complete.

> [zh] 假装你的 Agent 是超级智能。你信不信无所谓，只管去跑那个超级智能版本的任务。如果你假设它们拥有超级智能（不管你信不信），它们往往能完成得让你吃惊。

The model's own estimates are another thing to watch out for. Models learned what work is from humans, so at times they just recite our memory of how long things take. The same inheritance makes models modest about scope. Sometimes it's an intelligent thing to do, but often it's just the reflex of cautious humans who wrote the texts they learned from. You should push models further than even they might suggest they can go. So there are two estimates to get past both yours and the model's. Give the agent the bigger goal, guardrails, and a clear definition of done. Don't script the steps. Let a real thought out check help decide.

> [zh] 模型对自己的估计也要当心。模型是从人类那里学会什么是工作的，所以有时它们只是在复述我们对事情要花多久的记忆。同样的继承也让模型在范围上显得谦虚。有时这是明智的，但很多时候只是写下它们训练文本的那些谨慎人类的条件反射。你应该把模型推得比它们自己说能做到的还远。所以有两层估计要越过：你的和模型的。给 Agent 更大的目标、护栏和清晰的完成定义。不要替它编排步骤。让一个真正想清楚的检查来帮忙判断。

## Slop also scales

> [zh] 垃圾产出也会规模化

This subject is awkwardly symmetric: any factor that reduces the cost of getting things right also reduces the cost of getting things wrong - and, actually, more than reduces it, because no one is validating anything. There is plenty of evidence that slop is now 1000x cheaper to build than it was two years ago.

> [zh] 这个话题有种尴尬的对称性：任何降低把事情做对的成本的因素，也会降低把事情做错的成本，而且实际上降得更多，因为没有人在验证任何东西。有大量证据表明，如今造出垃圾的成本比两年前便宜了 1000 倍。

Ambition sets the target you're after and verification helps the agent know how well its reached it.

> [zh] 野心设定你要追的目标，验证帮 Agent 知道自己离目标有多近。

In fact, we've seen this before. It was some decades after the invention of the printing press that books became cheap, but it took the same amount of time for confident gibberish to also become cheap. And then it took another couple centuries to build the infrastructure for validating good books (editors, trustworthy publishers, eventually peer-reviewed scientific publications) — the bottleneck moved from production to validation.

> [zh] 其实我们以前见过这种事。印刷术发明几十年后书才变得便宜，而充满自信的胡言乱语变便宜也花了同样长的时间。之后又用了几个世纪，才建起验证好书的基础设施（编辑、可信的出版商，最终是同行评审的科学出版物）——瓶颈从生产转移到了验证。

For product teams, validation means more than the tests passing:

> [zh] 对产品团队来说，验证不只是测试通过：

Many of the "AI just produces slop" complaints I hear are from orgs who don't have a spec for what "good" is, so there's nothing to check the result against and the model guesses.

> [zh] 我听到的很多「AI 只会产出垃圾」的抱怨，来自那些对「好」没有规格定义的组织，所以没有任何东西可以拿来核对结果，模型只能靠猜。

If an agent wrote fifty reasonable-looking features for you, how many of those would you be able to ship to production this Friday and say "this is my product, I stand by it"? Not fifty. That's your real velocity.

> [zh] 如果一个 Agent 给你写了五十个看起来都还行的功能，其中有多少你能在这个周五上线到生产环境，并且说「这就是我的产品，我为它负责」？不会是五十个。那才是你真正的速度。

## The ladder: 2x, 5x, 10x, 100x

> [zh] 阶梯：2 倍、5 倍、10 倍、100 倍

When I get asked how to be more ambitious, I ask the person to choose a multiplier. Not as a productivity statement, but as a question: if this was 2x, 5x, 10x or 100x cheaper to make, what would I do? What is helpful about using multipliers is that they break at different points.

> [zh] 有人问我怎样才能更有野心时，我会请他选一个倍数。不是作为生产率宣言，而是作为一个问题：如果做这件事便宜 2 倍、5 倍、10 倍或 100 倍，我会怎么做？用倍数的好处是，它们会在不同的点上失效。

You can't get to 5x if you just double down on the 2x approach. You have to change something. What that something is is a sign of where the bottleneck actually is.

> [zh] 如果只是加倍投入 2 倍的做法，你到不了 5 倍。你必须改变点什么。改变的那个东西，正是瓶颈真正所在的信号。

The bottleneck column is really a plot of the next few years of software. Two rows line up with Felix's framing: 2x (doing the same thing faster) is his Speed, and 100x (asking different questions) is close to his Range.

> [zh] 瓶颈那一列其实画出了未来几年软件的走向。其中两行与 Felix 的框架对得上：2 倍（把同样的事做得更快）就是他说的 Speed，100 倍（提出不同的问题）接近他说的 Range。

Every zero is a new bottleneck to go hunt. Ambition is the habit of finding the bottleneck.

> [zh] 每加一个零，就有一个新瓶颈要去捕猎。野心就是寻找瓶颈的习惯。

A few takeaways from the table above:

> [zh] 从上表可以得出几点：

Most people I talk to are at 2x but they think they're at 10x. I don't mean this as a criticism. 2x is real and important, and that's where everyone starts. But if a team is at 2x but thinks they're at 10x, they'll never build the verification needed to be at 10x, then conclude that AI just produces slop.

> [zh] 我交谈过的大多数人处在 2 倍，却以为自己在 10 倍。我不是在批评。2 倍是真实且重要的，每个人都从那里开始。但如果一个团队在 2 倍却以为自己在 10 倍，他们就永远不会去建立达到 10 倍所需的验证，然后得出结论：AI 只会产出垃圾。

Start with the hardest version you can check. You can skip rungs, but you can't skip the checks. A team that jumps straight to twenty experiments but doesn't have a way to coordinate them will get eaten alive by coordination problems. A team that tries 10x but doesn't have automated validation will get eaten alive by review problems.

> [zh] 从你能检查的最难版本开始。你可以跳级，但不能跳过检查。一个直接跳到同时做二十个实验、却没有办法协调它们的团队，会被协调问题生吞。一个尝试 10 倍、却没有自动化验证的团队，会被评审问题生吞。

The top two rows are the product world. 2x and 5x are just a faster pair of hands. At 10x, the plan changes. At 100x, the company changes. It's a product problem, not an engineering problem.

> [zh] 最上面两行属于产品世界。2 倍和 5 倍只是一双更快的手。到了 10 倍，计划会变。到了 100 倍，公司会变。这是产品问题，不是工程问题。

## Why not tomorrow?

> [zh] 为什么不能明天就做完？

When people talk about ambitious things, it usually translates to a "respectable" discount. "With AI, we can build this in 30 days instead of 90." Everyone nods. It sounds ambitious, but it's usually a 3x efficiency gain on a human-typing approach, and nobody questions why it can't be done in three days.

> [zh] 人们谈论有野心的事情时，通常会落到一个「体面」的折扣上。「有了 AI，我们 30 天就能做完，而不是 90 天。」大家都点头。听起来很有野心，但这通常只是在人类打字的做法上提了 3 倍效率，没有人去问为什么不能三天做完。

Estimates are a recollection of the past. Everything you've ever heard about "how long something takes" is a series of stories based on how many sprints it took to do the same thing before, which were based on how long it takes a human to type. But if implementation costs go down, your estimates don't update automatically; they just get discounted.

> [zh] 估算是对过去的回忆。你听过的所有关于「某件事要花多久」的说法，都是一串故事，基于之前做同样的事花了几个冲刺，而那又基于人类打字要多久。但如果实现成本下降，你的估算不会自动更新，只会被打个折扣。

Here's an exercise you can use on any individual estimate. Take the estimate and divide by 30: three months becomes three days, three weeks becomes tomorrow. Don't commit to this estimate, instead ask yourself "what would it take to make this happen by (date)?" Write down all the answers, and notice that they fall into three categories:

> [zh] 这里有一个可以用在任何单项估算上的练习。把估算除以 30：三个月变成三天，三周变成明天。不要承诺这个估算，而是问自己「要在（某日）之前做到，需要什么？」把所有答案写下来，你会发现它们分成三类：

Let's take a very boring example: adding SSO to support enterprise customers. The project is scoped for a quarter. Divided by 30, it's clear that the development portion isn't the constraint - an agent can have a working integration with a test IdP in a day. The real constraints are security review and coordination with your enterprise customers' IT admins. You can start on those today. The assumed constraint is a two-round design doc process, designed for a feature you couldn't prototype. The missing verification is automated tests against real IdP sandboxes. It might take two weeks instead of three days, but it definitely isn't a quarter, and now you know why.

> [zh] 举一个非常无聊的例子：为支持企业客户加上 SSO。这个项目排期是一个季度。除以 30 之后就很清楚，开发部分并不是约束——Agent 一天就能做出一个对接测试 IdP 的可用集成。真正的约束是安全评审，以及与企业客户的 IT 管理员协调。这些你今天就可以开始。假定的约束是两轮设计文档流程，那是为一个你无法做原型的功能设计的。缺失的验证是针对真实 IdP 沙箱的自动化测试。最后可能要两周而不是三天，但肯定不是一个季度，而且现在你知道为什么了。

The Empire State Building took about thirteen months to build. In fact, the steel framework went up several floors a week. That wasn't because of some super-human engineering feat; it was because the entire project was designed for speed. Materials were carefully timed to arrive on-site when they were needed. Components were pre-cut and designed for a fast assembly. Work was coordinated so that workers weren't waiting on each other. Speed was a property of the plan, not of the people.

> [zh] 帝国大厦大约用了十三个月建成。事实上，钢结构每周能往上长好几层。这不是什么超人般的工程壮举，而是因为整个项目是为速度而设计的。材料被精确安排在需要时才运抵现场。构件预先切割，为快速组装而设计。工作经过协调，工人之间不用互相等待。速度是计划的属性，不是人的属性。

A few caveats. First, don't see this as a commitment; it's an experiment. Try the "tomorrow" version under the radar. At minimum, it will show you where the three weeks of work was. It's better than you can hope for with most estimates. Second, remember that speed matters because of what it means. If you can ship in a day instead of a month, you'll have a month of real users, not a month of speculating.

> [zh] 几点说明。第一，不要把它当成承诺，它是一个实验。悄悄地试试「明天」版本。至少它会告诉你那三周的工作到底花在哪里。这比你对大多数估算能指望的要好。第二，记住速度之所以重要，是因为它意味着什么。如果你能用一天而不是一个月上线，你就会得到一个月的真实用户，而不是一个月的猜测。

Speed isn't the point. It gets you evidence sooner, so you can decide sooner what to keep and what to kill.

> [zh] 速度本身不是重点。它让你更早拿到证据，从而更早决定保留什么、砍掉什么。

## Product ambition 1: Clear out your agreed-upon backlog

> [zh] 产品野心 1：清空已经达成共识的待办清单

All product teams have a backlog. The backlog is a prioritized list of items that have been specified, estimated, and agreed upon. Your backlog is a list of things you already decided were worth doing, and then didn't. It was a capacity issue, and that capacity changed.

> [zh] 每个产品团队都有待办清单（backlog）。它是一份按优先级排好、已经写清规格、估过工、达成共识的事项列表。你的待办清单，是你已经认定值得做、然后没去做的事情。那是产能问题，而产能已经变了。

Instead of asking "which three can we do next?", the ambitious question is "what would it take to ship the top fifty items on our backlog in a month?" Once you really think about it, you'll see a lot of things that stand in the way of next month's top fifty. Fifty code reviews. Vague specifications ("improve onboarding"). Conflicting requirements. Customers who can't absorb fifty changes. None of these are "write the code."

> [zh] 有野心的问题不是「接下来做哪三个？」，而是「要在一个月内上线待办清单里排前五十的事项，需要什么？」认真想一想，你会看到很多挡在下个月前五十项面前的东西：五十次代码评审、模糊的规格（「改进新手引导」）、相互冲突的需求、无法消化五十个变化的客户。这些都不是「写代码」。

Try organizing your backlog by priority, but also by risk and verification.

> [zh] 试着不只按优先级，也按风险和验证难度来组织你的待办清单。

So much of the backlog is the top left. Teams often go years without working on it because it feels too small to bring up in sprint planning. Many companies try to make up for it with a yearly "fixit week". But with agents and good verification you can make this a nightly habit. The point isn't to ship 50 things for the sake of it. It's to let good verification carry the 45 routine ones, so your judgment goes to the 5 that need it.

> [zh] 待办清单里有太多落在左上角。团队常常好几年都不碰它们，因为它们小到不值得在冲刺规划会上提。很多公司试图用一年一次的「修补周」来弥补。但有了 Agent 和良好的验证，你可以把它变成每晚的习惯。重点不是为了上线 50 件事而上线 50 件事，而是让良好的验证承担 45 件常规的事，把你的判断力留给真正需要它的那 5 件。

## Product ambition 2: Experiment 20 times, don't argue once

> [zh] 产品野心 2：做 20 次实验，而不是吵一次架

We've all been here: a meeting to decide on a new onboarding UX, where there are three ideas under consideration. The designer has created two wireframes, and a senior leader has a hard belief in the third. Four meetings over three weeks end with a decision to ship one of the three. The next sprint is spent building that one, and we never find out if the other two ideas would have been better.

> [zh] 我们都经历过：开会决定新的新手引导体验，有三个方案在考虑。设计师做了两个线框图，一位高层坚信第三个。三周开了四次会，最后决定上线三个中的一个。下一个冲刺用来做那一个，而我们永远不会知道另外两个会不会更好。

This model made sense when it took a sprint to build a variant. It makes less sense when it takes an afternoon. When build time < meeting time, don't have the meeting.

> [zh] 当做一个变体要花一个冲刺时，这种模式说得通。当只需要一个下午时，就说不太通了。当构建时间少于开会时间，就别开会了。

It's embarrassing to learn, but Ronny Kohavi, who ran personalization at Amazon and Microsoft, says that more than half of the changes Amazon tested didn't move the metrics they were trying to move. And these were changes that had already passed the prioritization filter. Booking.com took this level of humility and embedded it in their product culture. As their engineers describe it, they're running over a thousand tests at any given time.

> [zh] 说出来有点尴尬，但曾在亚马逊和微软负责个性化的 Ronny Kohavi 说，亚马逊测试过的改动里，超过一半没能推动它们想推动的指标。而这些改动都已经通过了优先级筛选。Booking.com 把这种谦逊嵌进了产品文化。按他们工程师的说法，他们任何时候都在跑一千多个测试。

But we aren't all Booking.com. In the past, this was a good enough answer. But now that build time is no longer the constraint, the only legitimate objection is "but you probably don't have enough traffic to run twenty different A/B tests". Which is true. So don't. But test in a funnel. Use a cheaper test at each stage:

> [zh] 但我们不都是 Booking.com。过去这样回答就够了。但现在构建时间已不再是约束，唯一站得住的反对理由是「可你大概没有足够流量去跑二十个不同的 A/B 测试」。确实如此。那就别跑。但可以用漏斗来测，每一阶段用更便宜的测试：

Build ten real prototypes, not wireframes. They should be real code, with a working UI, real backend interactions, running in a sandbox.

> [zh] 做十个真实原型，而不是线框图。它们应该是真代码，有可用的界面、真实的后端交互，跑在沙箱里。

Dogfood all ten for a day. Chances are you'll kill five of them, and probably for reasons you wouldn't have imagined from the wireframes.

> [zh] 把十个都自己用一天。很可能你会砍掉五个，而且原因多半是你从线框图里想象不到的。

Run five real-user tests for each of the remaining. The classic Jakob Nielsen wisdom that you find most usability problems when you test five users still holds up, though he has always been more focused on the cheap iterations than the number five.

> [zh] 对剩下的每个各做五次真实用户测试。Jakob Nielsen 的经典结论——测五个用户就能发现大部分可用性问题——依然成立，尽管他一直更看重低成本的迭代，而不是「五」这个数字。

Test the final two or three with a fake-door or small cohort test and track early metrics.

> [zh] 对最后两三个做假门测试或小群体测试，追踪早期指标。

A/B test the final one against the current version, with the traffic you have.

> [zh] 用你现有的流量，把最后一个和当前版本做 A/B 测试。

Most ideas get cut at the top, in the dogfooding and five-user-test stage. You're not a spec-writer anymore. You're designing the test funnel, setting the thresholds and success criteria. The prototype is your spec. The learning log becomes your PRD.

> [zh] 大多数想法会在顶部被砍掉，也就是自用和五用户测试阶段。你不再是写规格的人，而是在设计测试漏斗、设定阈值和成功标准。原型就是你的规格，学习日志就是你的 PRD。

## Product ambition 3: Build what you don't know

> [zh] 产品野心 3：去做你不知道的东西

Product orgs often have a list of possible features they might do in the future. Should we have a public API? Should we build a mobile app? Three of our competitors have done a Slack integration, so should we?

> [zh] 产品组织常有一份未来可能做的功能清单。要不要做公开 API？要不要做移动应用？三个竞争对手都做了 Slack 集成，我们要不要做？

It sits in the planning docs for months or years. In the past, the cost of discovery was nearly equal to the cost of commitment. So we made decisions by arguing and analogizing. "Competitor X has this, so we should do this too." Analogy, not data. They're going all-in for their users. But now, the cost of discovery is almost zero. Just build a decent guess, flag it, show it to the users who asked for it, and you know a week later.

> [zh] 它在规划文档里一躺就是几个月甚至几年。过去，探索的成本几乎等于投入的成本。所以我们靠争论和类比做决定。「竞争对手 X 有这个，所以我们也该做。」是类比，不是数据。他们在为自己的用户全力投入。但现在，探索的成本几乎为零。做一个像样的猜测版本，加上开关，给要过它的用户看，一周后你就知道了。

Being cheap to build means being cheap to know. Now, for the real counter and counter-counter-argument: being cheap to build does not mean being cheap to maintain. Every feature you build, you're also adding support ticket volume, documentation, edge cases, security exposure, and one more thing that your users are going to ignore. It's rare for a product to be expensive to build, but it's common for a product to be expensive to maintain. That means that any organization that builds everything that's cheap to build is quickly going to be left with a bunch of features, a bunch of confusion, and a bunch of incomprehensible product.

> [zh] 做起来便宜，意味着知道答案也便宜。现在说说真正的反驳和反驳的反驳：做起来便宜不等于维护便宜。你做的每个功能，同时也在增加工单量、文档、边界情况、安全暴露面，以及又一个用户会忽略的东西。产品贵在构建的情况很少，贵在维护却很常见。这意味着，任何把所有便宜可做的东西都做出来的组织，很快就会剩下一堆功能、一堆困惑和一个让人看不懂的产品。

Code is cheap. Promises aren't.

> [zh] 代码便宜，承诺不便宜。

Here's a path forward that explicitly distinguishes between build for learning and build for maintaining:

> [zh] 这里有一条明确区分「为学习而做」和「为维护而做」的路：

Put your metrics upfront: "If 15% of requesters are actively using this weekly after 30 days, we'll keep it." Document the metric. Date it. Before you launch.

> [zh] 预先定好指标：「如果 30 天后有 15% 的提需求者每周活跃使用，我们就保留它。」把指标写下来，标上日期，在上线之前。

Put a kill date on it: "If we don't keep it by [date], it gets killed." And by default, it gets killed. If you've planned for it, killing is cheap too.

> [zh] 给它定一个下线日期：「如果到 [日期] 我们没决定保留，它就会被砍掉。」默认就是砍掉。如果你提前计划好了，砍掉也很便宜。

Minimize blast radius: Mark it, put it in a cohort, label it "experimental," make it explicit.

> [zh] 把影响范围降到最小：做标记，放进一个用户群，标上「实验性」，明明白白地告诉大家。

Celebrate the kill: Teller's lab at X is famous for incentivizing people to kill their own ideas early, rather than the norm across companies of quietly frowning on it. If killing is a career-impacting activity, nobody is going to really run an experiment.

> [zh] 庆祝砍掉：Teller 在 X 的实验室以奖励人们尽早砍掉自己的想法而闻名，而大多数公司的常态是暗地里对此皱眉。如果砍项目会影响职业发展，就没有人会真正去做实验。

## Product ambition 4: The next product, the next business

> [zh] 产品野心 4：下一个产品，下一门生意

In 1985, Intel was in a deep hole. Their core business – the memory chip market they'd started in – was becoming a commodity, an unprofitable death spiral. So Andy Grove asked Gordon Moore the question that is now management legend: if we got fired, and the board hired a new CEO, what would they do? Moore answered instantly: they'd get out of the memory business. Grove then said basically, "why don't we just get up from our desks, walk out of the room, come back in, and do that?"

> [zh] 1985 年，英特尔陷入深坑。它起家的核心业务——存储芯片市场——正在变成大宗商品，陷入无利可图的死亡螺旋。于是 Andy Grove 问了 Gordon Moore 那个如今已成管理学传奇的问题：如果我们被解雇了，董事会请来一位新 CEO，他会怎么做？Moore 立刻回答：他会退出存储业务。Grove 大意是说：「那我们为什么不自己站起来，走出这个房间，再走回来，然后就这么做？」

And that's how Intel became a microprocessor business. That's the 100x question: what would a new team in your market build? Not another feature – but a new product if you started today?

> [zh] 英特尔就是这样变成了一家微处理器公司。这就是那个 100 倍的问题：一支在你所在市场的新团队会做什么？不是再加一个功能，而是如果你今天从头开始，会做出什么新产品？

Look at the internal tools that are secretly products (Slack started as a chat tool for a failing game studio, Basecamp as a project tool for a web design agency), and at the workarounds your customers run around you: the Monday CSV export, the Zapier automation, the intern manually porting data between your product and the other one. Every workaround is a half-assed product someone really needed.

> [zh] 看看那些其实是产品的内部工具（Slack 起初是一家失败游戏工作室的聊天工具，Basecamp 起初是一家网页设计公司的项目管理工具），再看看客户绕开你自己搞的变通办法：每周一的 CSV 导出、Zapier 自动化、在你的产品和另一个产品之间手工搬数据的实习生。每个变通办法都是某人真正需要的一个粗糙产品。

And look at the startup that'd run you out of town. Imagine you were a startup today. How'd you pitch the company that'd take you out of business? Imagine that startup had a small team, and AI agents built into the core. Now imagine what that startup's early prototype would look like. Not a strategy slide deck, but a piece of code that you prototype over a few weeks, with one or two engineers. Run that up against your product and see what you learn. If you learn that someone could build a better product, that's the single most important thing you learn this year. It's way better to learn that than to watch someone's launch. Build the company that'll replace you before someone else does.

> [zh] 再看看那家能把你赶出市场的创业公司。想象你今天是一家创业公司。你会怎么推销那家能让你倒闭的公司？想象那家公司团队很小，核心里内置了 AI Agent。再想象它早期的原型会是什么样。不是战略幻灯片，而是你用一两个工程师花几周做出来的一段代码。把它拿来和你的产品对比，看看你能学到什么。如果你发现有人能做出更好的产品，那就是你今年学到的最重要的一件事。这比看着别人发布要好得多。在别人之前，先造出那家将取代你的公司。

Obviously you can fool yourself here. It's still hard work to do the expensive parts: distribution, trust, sales, support, and a thousand other judgment calls on what not to build. Building was never the only hard part. Now it's a much smaller one. Now, you don't have to raise money or spin up a division to explore if a new idea is worth the expensive parts.

> [zh] 当然，你在这里也可能自欺欺人。做那些昂贵的部分依然很难：分发、信任、销售、支持，以及成千上万个关于不做什么的判断。构建从来都不是唯一的难点。现在它只是小得多的一部分。如今你不必去融资或组建一个部门，就能探索一个新想法是否值得投入那些昂贵的部分。

## What actually stops you at 10x and 100x

> [zh] 在 10 倍和 100 倍时真正挡住你的是什么

As building gets cheaper, the constraint moves to verifying the work, deciding what deserves to ship, and killing what doesn't. Agents can help with all three, but people still own the judgment. This is the factory floor we opened with. Spin up the motor, leave the floor alone, and here's where you run into the walls.

> [zh] 随着构建越来越便宜，约束转移到了核实工作、决定什么值得上线、砍掉不值得的东西。Agent 在这三件事上都能帮忙，但判断仍由人负责。这就是我们开头说的那个工厂车间。启动电动机，车间布局不动，你就会在这里撞墙。

Lean manufacturing has a great phrase for the second row: "inventory". The stuff that's done, but hasn't shipped yet. Not a great thing to leave sitting there, not going anywhere, until it expires. Many of the teams taking this path are about to find out they're actually operating a warehouse.

> [zh] 精益制造对第二行有个很好的说法：「库存」。已经做完但还没上线的东西。把它放在那里、哪儿也不去、直到过期，可不是什么好事。很多走这条路的团队即将发现，他们其实在经营一座仓库。

The row I think about most is the last one. When it was expensive to build, scarcity did a lot of our decision-making for us. It made sense that we didn't build everything. Now we don't have to rely on scarcity. We need new ways to force discipline, and they're all rooted in humans with judgment, and the guts to use it.

> [zh] 我想得最多的是最后一行。当构建很昂贵时，稀缺替我们做了很多决定。我们不把所有东西都做出来，是有道理的。现在我们不必再依赖稀缺了。我们需要新的方法来强制自律，而这些方法都植根于有判断力、并且有胆量运用判断力的人。

The stuff you choose not to build is the product.

> [zh] 你选择不做的东西，才是产品。

## Earning each zero

> [zh] 挣到每一个零

Track one signal for each constraint: revert rate for verification, time from evidence to decision for deciding, and the share of missed-threshold experiments you actually kill on time for killing.

> [zh] 为每个约束追踪一个信号：验证看回滚率，决策看从拿到证据到做出决定的时间，砍项目看未达阈值的实验中你按时砍掉的比例。

Revert rate is your slop meter, so watch it first.

> [zh] 回滚率是你的垃圾产出计，所以先盯住它。

If you're adding a zero and the revert rate is climbing, go back a level and build the checks you skipped. Only add zeros as fast as your checks can keep up.

> [zh] 如果你在加一个零，而回滚率在上升，就退回一级，把跳过的检查补上。加零的速度，只能和你的检查跟得上的速度一样快。

## Keep an impossible list

> [zh] 维护一份「不可能清单」

Keep an IMPOSSIBLE.md in your repo: what your agent tried and failed at, with the task, the prompt, the context and the check that failed. When someone asks you, "but can the AI really make the leap?", the best thing you can say is your impossible list and how your list has evolved. Models are changing every few months. If someone says confidently "this agent can't do X" it's likely that in three months they will be wrong. The next time you re-run your impossible list, try a better input and a better check, because many things that are impossible are simply underspecified.

> [zh] 在仓库里放一个 IMPOSSIBLE.md：记下你的 Agent 尝试过但失败的事，包括任务、提示词、上下文和没通过的检查。当有人问你「但 AI 真的能跨出这一步吗？」，最好的回答就是你的不可能清单，以及这份清单是怎么演变的。模型每几个月就在变。如果有人信誓旦旦地说「这个 Agent 做不了 X」，三个月后他很可能就错了。下次重跑不可能清单时，试着给更好的输入和更好的检查，因为很多不可能的事只是没说清楚。

Your impossible list tests both estimates, yours and the model's, against what actually happened. As models and your checks improve, rerun it and let your ambition rise with the results.

> [zh] 你的不可能清单会拿实际发生的结果，同时检验两层估计：你的和模型的。随着模型和你的检查变好，重跑它，让你的野心随结果一起上升。

Some prompts I'd use to push a plan:

> [zh] 一些我会用来推动计划的提示词：

## Move the machines

> [zh] 挪动机器

Pick a project soon, ideally one you've been putting off because it seems too big. Take the estimate and divide it by a number like 30. Then ask what would have to be true to hit that date. Write down everything in the way.

> [zh] 尽快挑一个项目，最好是你因为觉得太大而一直拖着的那个。拿它的估算除以一个数，比如 30。然后问：要在那个日期完成，什么必须成立？把挡路的所有东西都写下来。

Start on those today. Some of it will be there because building used to be slow. Try the project without those steps. The rest will be checks you don't have yet. Build those first. Then give the agent the goal, along with guardrails, a clear definition of done and a way to check its work. See how far it gets.

> [zh] 今天就开始处理它们。其中一些之所以存在，是因为过去构建很慢。试着不走那些步骤来做这个项目。剩下的会是你还没有的检查。先把它们建起来。然后把目标交给 Agent，附上护栏、清晰的完成定义和检查其工作的方法。看它能走多远。

If it works, try something bigger! If it doesn't, find out why.

> [zh] 如果成功了，就试更大的！如果没成功，找出原因。

Maybe the goal was vague, the checks were missing or the model can't do it yet. Fix what you can, add the rest to IMPOSSIBLE.md, and try again when the next model comes out. Keep an eye on your revert rate, how long decisions take, and whether you kill things on time. If reverts start climbing, fix your checks before you add another zero.

> [zh] 也许目标太模糊，也许缺了检查，也许模型还做不到。能修的修掉，其余的加进 IMPOSSIBLE.md，等下一个模型出来再试。留意你的回滚率、做决定花多长时间，以及你是否按时砍掉项目。如果回滚率开始攀升，先修好检查，再加下一个零。

Electric motors helped factories, but many still had layouts built around the old shafts. To get more out of the motors, they had to move the machines.

> [zh] 电动机帮了工厂，但很多工厂的布局仍围绕着旧天轴。要从电动机身上得到更多，他们必须挪动机器。

Your plan was probably made when building was expensive. Before you ask an agent to do it faster, ask if you'd still make the same plan today. If you wouldn't, start there.

> [zh] 你的计划多半是在构建很昂贵的时候制定的。在让 Agent 把它做得更快之前，先问问：如果是今天，你还会定同样的计划吗？如果不会，就从那里开始。

I know I'm writing this from the perspective of someone at an AI lab and most folks have to think about a token budget. I'm not suggesting you burn through these. Pick one ambitious task on your existing plan that would teach you most about what your agent can do and start there.

> [zh] 我知道我是站在 AI 实验室员工的角度写这篇文章的，而大多数人得考虑 token 预算。我不是建议你把 token 烧光。从现有计划里挑一个最能让你了解 Agent 能力的有野心的任务，从那里开始。
