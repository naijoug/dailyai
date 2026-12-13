# 016 · AI Daily

[YeeKal/ai-daily](https://github.com/YeeKal/ai-daily) · **112 Stars** · 相邻 · 2026-12-12

**把需要立即读的消息和可以等到早晚报的内容分开。** 不常打开新闻网站的团队想及时知道重要发布，也希望其他材料集中送达，避免每天被重复通知打断。

## 从材料到读者

1. **输入**　来源分成订阅资讯、热门开源和社区讨论。项目会检查仓库简介与 README，社区条目还会利用外链和评论内容。
2. **处理**　RSS 评分考虑相关度、信息密度和时效。示例配置将最低入选分设为 60，热点线设为 90。历史记录用于跨日去重，社区摘要分开陈述原文与评论。
3. **交付**　按文档可投递到飞书或 Discord，早晚报集中呈现，热点可单独发送。配置示例中两个渠道的开关不同，接入时仍需配置。

## 一天内什么时候值得通知

| 时机 | 实现路径 | 何时可以不发 |
| --- | --- | --- |
| 采集后立刻 | [热点分支](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/src/main.py#L260-L316)取达到 hot_threshold 的条目，把近期快讯与汇总一起交给模型判断 | 没有生成正文或命中无新内容标识时跳过。超过阈值只能成为候选 |
| 非早报时段 | [RSS 板块](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/src/sections/rss/section.py#L30-L62)取上次推送时间、上下文天数与最低分，组合本轮材料 | 无候选返回空，[默认流程](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/src/main.py#L326-L359)区分空结果和生成错误 |
| 早报时段 | [并发编排](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/src/main.py#L378-L462)先跑 RSS、GitHub 和 HN，再综合洞察并拼版 | RSS 生成出错会中止，附加板块失败时可告警并省略，洞察缺失时可借用 RSS 元数据 |

### 跨日记忆与通知可靠性

[采集与推送循环](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/src/main.py#L466-L548)分别运行，推送按时区和 cron 重新计算下一次执行。[文件存储](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/src/storage.py#L13-L155)把采集、即时通知、定时汇总拆开，按板块读取历史。GitHub 另有[仓库历史记录](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/src/storage.py#L483-L535)，[HN 写作规则](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/prompts/section_hackernews.md)将文章要点和评论区观点分开。历史文本帮助模型少发重复内容，[渠道分发](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/src/push/__init__.py#L11-L42)可接飞书、Discord 和自定义平台，单个渠道发送异常会记日志并继续。因此存在本地通知文件只能证明走过生成与发送流程，不能证明每个渠道均已送达。

**按示例阈值回放。** 75 分教程进入汇总候选，95 分发布进入即时判断。下午同一发布再次获得高分时，先与近期记录对照。若晚间补充的是明确上线时间，应留下这次进展。本站可先在本地按产品、事件、动作和渠道列通知清单，分别统计误报、重复与漏报。

[技术规格](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/docs/tech-spec.md)与[早报扩展设计](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/docs/extra-sections-design.md)给出了模块边界。对照[即时通知提示词](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/prompts/immediate_push.md)与[汇总提示词](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/prompts/digest.md)，可分别调整什么事需要打断用户、哪些材料适合合读。

## 与 Daily AI 的异同

两边都有高分条目和多个内容板块。AI Daily 的分数决定何时打扰读者，Daily AI 用分数提示重点，RSS 以日页和访谈为单位。高价值教程可能值得收藏，却不必即时提醒。

## 可借鉴的做法

**按紧急性控制通知量。** 先离线生成一周候选提醒，限定为关注产品且确有变化的条目。按天检查通知数量、重复和漏掉的重要发布，再决定是否增加独立订阅源。

## 核验依据

[官方文档目录](019-sources.md#p016) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/YeeKal/ai-daily/tree/8eed10f22301350d270e81ec872f8ba282b12414)

[项目说明 L22-55](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/README.md#L22-L55) · [入选、热点阈值和渠道开关](https://github.com/YeeKal/ai-daily/blob/8eed10f22301350d270e81ec872f8ba282b12414/config.json.example#L1-L74)

---

← [Awesome AI](015-awesome-ai.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md)
