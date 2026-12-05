---
title: "阶跃首席科学家张祥雨复盘 Step 5，更大参数的 Step 5 Pro 已完成预训练"
title_tr: "StepFun chief scientist Zhang Xiangyu on Step 5, and the larger Step 5 Pro that has already finished pretraining"
show: "Founder Park"
kind: "article"
guests: ["张祥雨", "朱亦博"]
company: "阶跃星辰（StepFun）"
date: "2026-12-04T16:24:51+08:00"
url: "https://www.163.com/dy/article/LDAMSBES05566TJ2.html"
lang: "zh"
products: ["step-5"]
tags: ["Models", "Agents", "Industry", "Chinese Community"]
score: 4
summary: "结合阶跃 CTO 朱亦博的知乎分享和首席科学家张祥雨在清华姚班的讲座，复盘 Step 5 如何压短思维链、加强并行工具调用，并透露更大的 Step 5 Pro 已完成预训练"
summary_tr: "Drawing on CTO Zhu Yibo's Zhihu post and chief scientist Zhang Xiangyu's talk at Tsinghua's Yao Class, a recap of how Step 5 shortened its chain of thought and improved parallel tool use, and a note that the larger Step 5 Pro has finished pretraining"
---
## 要点

- Step 5 正式版仍是 600B/27B 激活、92 层 MoE，后训练两个多月后 AA 智能指数从 Preview 的 29 升到 40，在已知低于万亿参数的参评模型中居首；单任务平均输出 token 少 53%，平均 API 成本降 36%。AA 测试中 Step 5 约 53K token，DeepSeek V4.1 Flash 约 139K。
  > [en] The final Step 5 keeps the same 600B/27B-active, 92-layer MoE as the Preview, but after a little over two months of post-training its Artificial Analysis intelligence score rose from 29 to 40, first among known sub-trillion-parameter models in the test; average output tokens per task fell 53% and average API cost 36%. In AA's test Step 5 emitted about 53K tokens, versus about 139K for DeepSeek V4.1 Flash.
- Token Efficiency 被列为 P0：压缩「雷霆大思考」，官方服务目标保 100 otps、第三方自部署保 75 以上；正式版更倾向并行触发 Toolcall 和 Subagent。合作伙伴评测里，Preview 要跑一整天的任务，Step 5 几小时就能跑完；12 个编程 Agent harness 平均通过率从 59.8% 升到 69.2%，FrontierCode-AA 2.0 得分翻倍到 25.1%，SEC-bench Pro 漏洞复现准确率从 19.67% 升到 64.48%。
  > [en] Token efficiency was made a P0: the team shortened the once-rambling chain of thought, aimed to hold 100 otps on official serving and 75-plus for third-party self-hosting, and taught the final model to fire tool calls and sub-agents in parallel. In a partner's eval, jobs that took the Preview a full day finished in a few hours on Step 5; average pass rate across 12 coding-agent harnesses rose from 59.8% to 69.2%, the FrontierCode-AA 2.0 score doubled to 25.1%, and SEC-bench Pro vulnerability-reproduction accuracy rose from 19.67% to 64.48%.
- 张祥雨认为深而窄结构理论上有利于隐式推理，但相邻层 Attention 和 MoE 冗余高，模型并没有真正跑满 92 层；Token Efficiency 提升很大程度来自后训练数据。在一些长轨迹 Agent 任务上，RL 算法本身收益有限，高质量 On-policy 轨迹加朴素 Next Token Prediction 可能够用。
  > [en] Zhang argues that a deep, narrow network could in theory do more latent reasoning, but they observed high attention and MoE redundancy between adjacent layers, so the model was not really using all 92 layers; much of the token-efficiency gain came from post-training data. On some long-horizon agent tasks, they found limited benefit from the RL algorithm itself: high-quality on-policy traces plus plain next-token prediction could be enough.
- Step 5 Pro 已完成预训练、正在后训练，稀疏 MoE、1M 上下文、原生多模态，目标是科研、复杂编程、3D 建模和 CAD；阶跃还提出「稳定性 Scaling Law」，用来在放大前预测训练稳定性。公开预训练损失曲线全程平稳收敛，除机器故障重启外没有额外回退。
  > [en] Step 5 Pro has finished pretraining and is in post-training: a sparse MoE with a 1M context and native multimodality, aimed at scientific work, hard programming, 3D modeling and CAD. StepFun also proposed a "stability scaling law" to predict training stability before a run is scaled up. The published pretraining-loss curve converges smoothly, with no extra rollbacks except restarts after machine failures.

## 金句

- 「最终完成用户任务快，才是真的快。」
  > [en] "The real kind of fast is finishing the user's task quickly."
- 「让 Step 5 放飞自我，说不定榜单还能高一些。」
  > [en] "If we had let Step 5 run wild, the leaderboard score might have been even higher."
- 「我相信我们还有很大的进步空间，但起码态度是绝对端正的。」
  > [en] "I believe we still have a long way to go, but at least our attitude is absolutely upright."
