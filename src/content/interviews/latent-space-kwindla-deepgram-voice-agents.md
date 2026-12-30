---
title: "The Future of Computing Is a Conversation — Kwindla Hultman Kramer, Deepgram"
title_tr: "计算的未来是一场对话——专访 Deepgram 开源负责人 Kwindla Hultman Kramer"
show: "Latent Space"
kind: "podcast"
guests: ["Kwindla Hultman Kramer"]
company: "Deepgram / Daily"
date: "2026-12-29T21:57:00Z"
url: "https://latent.space/p/dailygram"
duration: "01:16:00"
lang: "en"
products: ["deepgram", "claude-code"]
tags: ["Agents", "AI Engineering", "Open Source"]
score: 4
summary: "Latent Space 专访 Daily 联合创始人、现 Deepgram 开源负责人 Kwindla Hultman Kramer，围绕 1.5 秒 P95 首字延迟语音基准、异步非阻塞上下文压缩、并行子 Agent 与真实环境噪声处理，拆解实时语音 Agent 如何提前踩完通用 Agent 的架构坑。"
summary_tr: "Latent Space hosts Daily co-founder and Deepgram Head of Open Source Kwindla Hultman Kramer to unpack voice agent latency benchmarks (1.5s P95 time-to-first-answer), asynchronous non-blocking context compaction, parallel inference loops, and real-world acoustic edge cases."
---
## 要点

- **Accuracy saturation isn't enough—1.5s P95 time-to-first-answer is the real bar**: Using a 30+ turn AI Engineer concierge benchmark with tool calling and large knowledge bases, Kwindla shows top frontier models saturate accuracy while missing the 1,500ms P95 latency threshold needed for natural conversation.
  > [zh] **准确度打满不代表能上线：语音 Agent 的硬门槛是 P95 1.5 秒首答延迟**：Kwindla 基于 AI Engineer World's Fair 大会礼宾场景构建了 30+ 轮对话、大知识库检索与工具调用的语音基准，指出许多高准确率前沿模型在 P95 1,500ms 首答延迟门槛下根本不可用，迫使团队重新权衡小模型、托管推理与一厂 API。
- **Voice agents solved non-blocking compaction and parallel sub-agents early**: Recalling Claude Code's input-blocking "Compacting" pause, Kwindla notes that live phone calls cannot freeze mid-sentence, pushing voice engineers to ship asynchronous compaction and parallel inference loops (sub-agents) 1.5–2 years earlier.
  > [zh] **语音 Agent 提前一年半踩完「非阻塞压缩」与「并行子 Agent」的坑**：Kwindla 回忆试用 Claude Code 遇到阻塞式「Compacting」提示时的惊讶——电话不能在半句话里停下来等上下文压缩，因此实时语音社区早已普遍采用异步非阻塞压缩与多路并行推理循环（即如今的 Sub-agents）。
- **Production voice carries far more bits than a transcript**: When an ambulance passes mid-call, a clean-looking transcript hides the fact that the caller couldn't hear the answer and ASR confidence dropped; robust voice agents need streaming metadata for tone, interruptions, and ambient audio.
  > [zh] **真实生产环境的音频不止是文本：救护车鸣笛、打断与流式元信息**：在真实通话中，转录文本看似正常但环境噪声（如救护车经过）意味着用户根本没听到回复且识别置信度极低；生产级实时上下文需要把语气、停顿、噪声等非文本信道作为元信息接入调度与打断训练。

## 金句

> "So you can see sort of how the top models now saturate that benchmark, but not at a latency we can actually use. So the time to first answer token P95, we need that to be 1,500 milliseconds."
> [zh] 「你可以看到顶尖模型现在已经把这个基准的准确率打满了，但延迟根本没法用。我们需要首答 token 的 P95 延迟压在 1,500 毫秒以内。」

> "We've been doing asynchronous non-blocking compaction in voice agents for a year and a half... because latency matters, because human in the loop is like a whole complex, interesting set of problems, I feel like the voice stuff forced us to learn a bunch of lessons early that other people come along behind and learn after."
> [zh] 「我们在语音 Agent 里做异步非阻塞上下文压缩已经一年半了……正因为延迟生死攸关、人在回路带来一整套复杂难题，语音场景逼着我们提前踩完并学会了许多后来其他 Agent 才遇到的课。」
