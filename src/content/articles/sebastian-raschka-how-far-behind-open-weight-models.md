---
title: "How Far Behind Are Open-Weight Models?"
title_tr: "开源权重模型落后多远？"
author: "Sebastian Raschka"
handle: "rasbt"
source_url: "https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html"
published: "2026-12-03"
lang: "en"
day: "2026-12-04"
item: "x-ai-2026-12-04-1118-7"
---
With today's cryptography announcements, I got curious about how far open-weight models are behind the proprietary frontier and wanted to back this up with some numbers.

> [zh] 看到今天的密码学相关公告，我很好奇开源权重模型到底落后闭源前沿多少，想用一些数字来说明。

So I plotted the open-weight lag from May 2024 to December 2026. The Artificial Analysis Intelligence Index is useful for comparing new releases, and the evaluations it uses change between versions. To compare models over time on a common scale, I used the Artificial Analysis Progress Index v1.

> [zh] 于是我画出了 2024 年 5 月到 2026 年 12 月开源权重模型的落后时间。Artificial Analysis Intelligence Index 适合比较新发布的模型，但它采用的评测在不同版本之间会变。为了在统一尺度上比较不同时期的模型，我用了 Artificial Analysis Progress Index v1。

How to read this chart below? For each major pen-weight model release listed there, it takes the day its weights became public and then looked back to the first day a (publicly available) proprietary model matched or exceeded its score. The difference between those dates is the lag at release. To give a concrete example using Kimi K3.1 Pro, the day it was released it was on par with Claude Fable 5.1, which was released 64 days ago.

> [zh] 下面这张图怎么看？对图中列出的每一次主要开源权重模型发布，取其权重公开的那一天，再往回找第一款（公开可用的）闭源模型追平或超过它分数的那一天，两个日期之差就是发布时的落后时间。以 Kimi K3.1 Pro 为例：它发布当天与 Claude Fable 5.1 持平，而后者是 64 天前发布的。

Several flagship open-weight releases were roughly 2 to 6 months behind at launch. Llama 3.1 405B was 71 days behind, DeepSeek-R1 was 130 days behind, Kimi K3 was 95 days behind, and Amazon Ergo was 175 days behind.

> [zh] 好几款旗舰开源权重模型在发布时大约落后 2 到 6 个月。Llama 3.1 405B 落后 71 天，DeepSeek-R1 落后 130 天，Kimi K3 落后 95 天，Amazon Ergo 落后 175 天。

The stepped line tracks the best publicly available proprietary score. Each dot marks the day an open-weight model's weights became public. Its horizontal line goes back to the first proprietary model to reach that score. Click the figure to enlarge it. 64 days in the plot is the lag when Kimi's weights became public on November 4. 93 days in the table is the lag as of December 3, 29 days after the weights release.

> [zh] 阶梯线表示公开可用闭源模型的最高分。每个点表示一款开源权重模型的权重公开之日，从它引出的水平线回溯到第一款达到该分数的闭源模型。点击图片可放大。图中的 64 天是 Kimi 权重在 11 月 4 日公开时的落后时间；表中的 93 天则是截至 12 月 3 日（权重发布 29 天后）的落后时间。

On December 3, 2026, Claude Fable 5.2 led the proprietary frontier with a score of 368. How far back do we have to go to find the scores of the open-weight leaders?

> [zh] 2026 年 12 月 3 日，Claude Fable 5.2 以 368 分领跑闭源前沿。要往回追溯多远，才能找到开源权重领先者现在的分数？

- Kimi K3.1 Pro led open-weight models overall with a score of 337, a level Claude Fable 5.1 had reached 93 days earlier (about 3 months). The gap was 64 days when Kimi's weights came out on November 4.
- Amazon Ergo led US open-weight models with a score of 323, a level Claude Fable 5 had reached 177 days earlier (about 6 months). The gap was 175 days when Ergo's weights came out on December 1.

> [zh] - Kimi K3.1 Pro 以 337 分领跑全部开源权重模型，这一水平 Claude Fable 5.1 在 93 天前（约 3 个月）就已达到；Kimi 权重在 11 月 4 日发布时差距是 64 天。
> - Amazon Ergo 以 323 分领跑美国开源权重模型，这一水平 Claude Fable 5 在 177 天前（约 6 个月）就已达到；Ergo 权重在 12 月 1 日发布时差距是 175 天。

That puts the Chinese and US open-weight leaders about 3 months apart by this measure. Labs may have reached these scores earlier with private models.

> [zh] 按这个口径，中美两国的开源权重领先者相差约 3 个月。各实验室可能更早就用未公开的模型达到了这些分数。

(Source: I originally posted this on LinkedIn.)

> [zh] （来源：本文最初发布在 LinkedIn 上。）
