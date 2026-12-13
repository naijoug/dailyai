# 007 · ClawFeed

[kevinho/clawfeed](https://github.com/kevinho/clawfeed) · **2,437 Stars** · 直接 · 2026-12-12

**从定时简报进入个人收藏和深入阅读。** 经常收藏却很少回看的读者，可以把标记过的材料交给助手继续分析，也可以直接订阅别人的简报。

## 从材料到读者

1. **输入**　按个人来源生成内容，信源组合可以打包分享。社区分享的是关注范围，用户还可单独决定订阅谁产出的成品。
2. **处理**　通过可配置的筛选规则压缩内容，支持从四小时、日、周到月的不同周期。配合 Agent 定时任务生成摘要，并能为标记内容提供进一步分析。
3. **交付**　网页提供中英文界面。公开浏览与登录后书签分开，个人来源和书签依赖账户与 SQLite。其他人可用 RSS 或 JSON Feed 订阅。

## 三种“保存”会带来三种结果

| 用户意图 | 操作与结果 | 持久化边界 |
| --- | --- | --- |
| 以后读同一位编辑的成品 | 用作者 slug 取 [RSS 或 JSON Feed](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/src/server.mjs#L340-L399)，按周期取刊 | 读取已生成的简报，无需复制对方来源 |
| 用同样的原料自己选 | 登录后[安装来源包](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/src/server.mjs#L689-L717) | 按类型和配置查找，已有活跃源补订阅，已软删除的跳过，缺失的创建。返回新增和跳过数 |
| 只想研究其中一篇 | 记下链接、标题和笔记，再从待处理列表找回 | [SQLite 书签](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/src/db.mjs#L156-L185)按用户与 URL 查重，同一用户再存返回原 ID。[待处理出口](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/src/server.mjs#L565-L580)供后续处理 |

### 简报由谁生成

[产品设计](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/docs/PRODUCT.md)和[多租户方案](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/docs/ARCHITECTURE.md)说明个性化目标。[策展规则](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/templates/curation-rules.md)与[写作模板](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/templates/digest-prompt.md)供外部生成任务使用。Node 服务把周期、正文、元数据和时间[写入简报表](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/src/db.mjs#L132-L155)，另有[反馈与回复](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/src/server.mjs#L754-L820)。只启动读写服务可以浏览已有内容，自动出刊和收藏深读还要接生成任务。不能凭设计稿推断每个用户已有独立定时作业。

部署核对时留意 [SKILL 参数表](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/SKILL.md#L28-L44)称数据库变量为 AI_DIGEST_DB，[服务入口](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/src/server.mjs#L32-L38)实际读取 DIGEST_DB。迁移旧库前先检查进程使用的路径。

**设计测试。** 同一个人重复安装同一包，第二次新增应为零。订阅撤销后已存文章应仍可读。若将这一体验移到本站，产品关注、单条收藏和订阅刊物需要各自的取消入口。

## 与 Daily AI 的异同

两者都有收藏和双语界面。Daily AI 的每条正文还能展开另一语言，并可在无账号时保留本地状态。ClawFeed 将个人来源、摘要和后续分析接在一起，双语界面本身不保证逐条附译文。

## 可借鉴的做法

**让收藏成为延伸阅读入口。** 本站已用公开索引展示相关报道和访谈。下一步可区分直接进展和同产品其他话题。抽查十条收藏，看推荐里有多少是真正的后续进展，再考虑模型生成。

## 核验依据

[官方文档目录](019-sources.md#p007) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/kevinho/clawfeed/tree/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5)

[项目说明 L15-28](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/README.md#L15-L28) · [项目说明 L38-54](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/README.md#L38-L54) · [简报、书签接口及模板](https://github.com/kevinho/clawfeed/blob/38b43f0c3d5c781acbc3173a3a4a47f480cb18a5/SKILL.md#L46-L74)

---

← [Meridian](006-meridian.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [AI Safety HOT](008-aisafetyhot.md) →
