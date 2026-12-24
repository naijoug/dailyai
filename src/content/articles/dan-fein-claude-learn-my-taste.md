---
title: "Getting Claude to learn my taste using Projects"
title_tr: "用 Projects 让 Claude 学会我的品味"
author: "Dan Fein"
handle: "dfeinition"
source_url: "https://x.com/dfeinition/status/2127793511445533031"
published: "2026-12-01T15:54:40Z"
lang: "en"
day: "2026-12-03"
item: "x-ai-2026-12-03-2014-6"
tags: ["Skills"]
---
When I tell Claude to cut the last five seconds of a video, I really mean end it as soon as the point's been made. A lot of my notes are like that. I type way less than I mean, so my actual taste is at least one level below whatever I sent. I wired up the Claude Projects I already work in to also learn from those notes, and the first drafts keep getting closer to mine. Here's how you can do the same, and most of it is one prompt you can paste in.

> [zh] 当我让 Claude 把视频最后五秒剪掉时，我真正的意思是：观点一讲完就收尾。我的很多批注都是这样。我打出来的字远少于我想表达的，所以我真正的品味至少比我发出去的内容深一层。我把平时就在用的 Claude Projects 也接上了从这些批注里学习的能力，初稿越来越接近我自己的手笔。下面讲你怎么做到同样的事，大部分只需要粘贴一段提示词。

Taste is really hard to hand off because it's a ton of small reactions that I can't really sum up as a reusable skill. People say AI has no taste and maybe that's true, but taste is personal anyway so I just want a model that learns mine. I'm not trying to make Claude sound less like Claude, I just want more of me in there.

> [zh] 品味很难交接出去，因为它是一大堆细小的反应，我没法把它们概括成一个可复用的技能。有人说 AI 没有品味，也许没错，但品味本来就是个人的，所以我只想要一个能学会我的品味的模型。我不是想让 Claude 听起来不像 Claude，我只是想让里面多一些我自己。

Peter Paul Rubens ran a big studio where assistants painted a lot of the work and then he came in at the end for the faces and hands and finishing touches. His best assistant was Anthony van Dyck, who got so good at painting like Rubens that experts still argue over who painted what. Claude already runs my workshop, so I'm basically trying to make it my Van Dyck.

> [zh] 彼得·保罗·鲁本斯经营着一个大画室，大量画面由助手完成，最后他再进场画脸、手和收尾。他最出色的助手是安东尼·凡·戴克，后者模仿鲁本斯的画风到了以假乱真的地步，专家至今还在争论哪幅是谁画的。Claude 已经在打理我的画室了，所以我基本上是想把它培养成我的凡·戴克。

I want a first draft that already feels like I made it by the time I step in for the faces and hands. I track that with two numbers: rounds to approval (how many passes a piece takes before I sign off) and nits per round (how many edits I make in each pass).

> [zh] 我希望等我进场画脸和手的时候，初稿已经像是我自己做的。我用两个数字来跟踪：rounds to approval（一件作品要改几轮我才签字）和 nits per round（每一轮我要改多少处）。

## First, let the notes to Claude pile up

> [zh] 第一步：让给 Claude 的批注积累起来

This part is just your day to day. There's nothing new to set up, but it might mean reshaping how you prompt. I talk to Claude in the projects I already work in. In a project you start one conversation, and the project's coordinator hands the work out to parallel threads that you can steer and give notes to, as granularly as you want.

> [zh] 这部分就是你的日常工作。不需要搭任何新东西，但可能意味着要调整你写提示词的方式。我在自己本来就在用的项目里和 Claude 对话。在一个项目里你开启一段对话，项目的协调者把工作分派给并行的线程，你可以按任意粒度引导这些线程、给它们批注。

All of it stays in that one project, including threads from months ago. That's every note and nit I've shared to get content from first draft to final draft, and Claude works with all of that in view, so it remembers what I've said before. If your project is still new, keep working in it for a few pieces of content and the notes will pile up on their own.

> [zh] 所有内容都留在这一个项目里，包括几个月前的线程。这里有我为了把内容从初稿改到定稿而给出的每一条批注和每一处挑剔，Claude 工作时能看到全部这些，所以它记得我以前说过什么。如果你的项目还很新，就在里面多做几件作品，批注自然会积累起来。

Because Claude already has all that context, my notes have gotten wider over time. The models got better too, so Claude doesn't need every nit spelled out. That's the reshaping. I don't want surgical fixes anyway, or I'll be there all day. I'm picky. So now I give Claude the bigger point behind the note and a few words on why, and it fixes what I flagged plus anything else like it. I call that neighbor fixing and most of it is just how you phrase the note:

> [zh] 因为 Claude 已经掌握了这些上下文，我的批注随着时间变得越来越宽泛。模型也变强了，所以 Claude 不需要我把每个小毛病都讲清楚。这就是所谓的调整。反正我也不想要外科手术式的修改，不然我得耗上一整天。我很挑剔。所以现在我会把批注背后更大的要点告诉 Claude，再用几个字说明原因，它就会修好我指出的地方，以及所有类似的地方。我把这叫作 neighbor fixing（顺带修邻居），而这主要取决于你怎么措辞：

- The padding in this cell is off. → Can you fix the padding across all the cells?
- This sentence is too punchy. → Can you smooth out the punchy sentences throughout?

> [zh] - 这个单元格的内边距不对。→ 能把所有单元格的内边距都修一下吗？
> - 这句话太冲了。→ 能把全文偏冲的句子都改得顺一些吗？

(I gave Claude that punchy note on a draft of this article.)

> [zh] （我在这篇文章的一版草稿上就给过 Claude 这条「太冲」的批注。）

## Then, get Claude to learn your taste

> [zh] 第二步：让 Claude 学会你的品味

This is where those notes pay off a second time. The wider notes already got the current draft right without me fixing every instance by hand. And over time I realized I was giving Claude roughly the same advice across different pieces.

> [zh] 这些批注在这里会第二次发挥价值。更宽泛的批注已经让当前这版稿子改对了，不用我一处处手动修。而时间长了，我意识到自己在不同作品里给 Claude 的建议大同小异。

That kind of repeat is a preference, and Claude can spot those on its own and sort out my likes and dislikes without me pointing them out. So the pieces are all there: the notes, the repeats, the clusters they form. But nobody wants to dig through months of threads to find them, and you shouldn't have to tag a note as taste while you're making it. You just give your fixes as usual, and the taste comes through on its own. Setting it up was mostly me telling Claude that I wanted it to learn my taste, and it figured out the rest.

> [zh] 这种重复就是一种偏好，Claude 能自己发现它们，不用我指出就能理清我的好恶。所以素材都在：批注、重复、以及它们形成的聚类。但没人想翻几个月的线程去找，你也不该在写批注时就给它打上「品味」的标签。你只要照常给出修改意见，品味自然会显现出来。设置的过程基本就是我告诉 Claude 我想让它学会我的品味，剩下的它自己搞定了。

You can do the same. Here's the prompt to paste into any project with some history:

> [zh] 你也可以这么做。下面这段提示词可以贴进任何有一定历史的项目里：

Go back through everything in this project, including the main chat, every thread, and every piece of feedback I've given. Look for notes that repeat across different kinds of work and skip the one-offs. If a note is a fixed rule rather than taste, keep it in memory instead of turning it into a principle. For each pattern, write the principle underneath it in a sentence or two, tell me which kind of work it belongs to, and show me the notes behind it. Once I approve one, test it blind against drafts I already approved, and if it passes, write it into a skill for that kind of work, or a general one if it holds across everything, and keep a one-line pointer to it in memory. If a draft I approved shows a principle working, save it in that skill as an example to check new drafts against. Then rerun this once a week as a scheduled task. We can call this the Van Dyck loop, after Rubens/Van Dyck.

> [zh] 回看这个项目里的所有内容，包括主对话、每一个线程，以及我给过的每一条反馈。找出在不同类型的工作中反复出现的批注，跳过一次性的意见。如果某条批注是固定规则而不是品味，就把它记在 memory 里，不要做成原则。针对每个模式，用一两句话写出它背后的原则，告诉我它属于哪类工作，并给我看它所依据的批注。我批准某条原则后，用我已认可的稿子对它做盲测；如果通过，就把它写进对应那类工作的 skill，如果对所有工作都成立就写进通用 skill，并在 memory 里留一行指向它的指针。如果某份我认可的稿子体现了某条原则的效果，就把它存进那个 skill，作为检查新稿的样例。然后把这件事设成每周运行一次的定时任务。我们可以叫它 Van Dyck 循环，取自鲁本斯和凡·戴克。

In short, Claude reads back through your project's chats and threads, pulls out the notes that repeat, and turns them into principles that describe the feeling you're after, not the steps to get there. Then it tests each principle to see if it actually works, and if it does, it saves it to a skill.

> [zh] 简单说，Claude 会回读你项目里的对话和线程，挑出反复出现的批注，把它们变成描述你想要的感觉的原则，而不是达成它的步骤。然后它会测试每条原则是否真的有效，有效的话就存进一个 skill。

Don't skip the blind test, since a principle can look great on the notes it came from and still make the next drafts worse. Claude makes drafts from old briefs with and without the principle and grades them against examples you approved, without knowing which is which.

> [zh] 不要跳过盲测，因为一条原则在它所来源的批注上看起来很好，却仍可能让之后的稿子变差。Claude 会用旧需求分别生成带和不带这条原则的稿子，在不知道哪份是哪份的情况下，对照你认可过的样例打分。

From there it keeps learning alongside your project's normal work. The more you work, the more chances Claude has to spot patterns and sharpen its principles and its sense of your taste. The small improvements add up and ideally you give fewer notes as you go.

> [zh] 之后它会伴随项目的日常工作持续学习。你做得越多，Claude 就有越多机会发现模式，打磨它的原则和对你品味的理解。小的改进会不断累积，理想情况下你需要给的批注会越来越少。

One thing to watch as principles stack up: they should guide, not prescribe. Principles written as instructions work like a stencil, stamping out roughly the same draft every time. When they describe what you're after instead, Claude has room to make something new that still feels like you.

> [zh] 原则越积越多时要注意一点：它们应该起引导作用，而不是规定动作。写成指令的原则就像模板，每次都印出差不多的稿子。如果原则描述的是你追求的东西，Claude 就有空间做出新东西，同时仍然有你的味道。

## What to expect

> [zh] 能期待什么

It's still early, but Claude is starting to get me a little more each week. I work in projects a lot, so there's plenty for it to learn from, and your mileage may vary. Still, it's the closest any AI has come to understanding my taste without me spelling it out. I just do my normal work. I've also been surprised that Claude finds patterns I wouldn't have written down myself.

> [zh] 现在还早，但 Claude 每周都更懂我一点。我大量在项目里工作，所以它有很多可学的素材，你的效果可能会不同。不过，这是迄今为止最接近「不用我讲明白就理解我品味」的 AI。我只是做我的日常工作。我也惊讶地发现，Claude 能找出一些我自己都不会写下来的模式。

It's not Van Dyck yet, but the first passes keep getting closer to mine.

> [zh] 它还不是凡·戴克，但初稿正越来越接近我的手笔。
