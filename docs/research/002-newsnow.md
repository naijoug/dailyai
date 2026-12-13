# 002 · NewsNow

[newsnext/newsnow](https://github.com/newsnext/newsnow) · **22,722 Stars** · 相邻 · 2026-12-12

**在同一屏查看各来源此刻的热榜。** 午休时只想扫一遍不同站点的热点，读者首先在意信息有多新，以及自己熟悉的平台在讨论什么。

## 从材料到读者

1. **输入**　为各来源定义元数据和获取逻辑。使用者能在同一界面看不同平台的最新内容，维护者可以继续接入新来源。
2. **处理**　按源调整抓取间隔，文档列出的最短间隔为两分钟。默认缓存半小时，登录后可强制刷新。这两个时间分别约束采集和读取。
3. **交付**　支持 GitHub 登录与数据同步，也有不配置登录和缓存的基础部署。MCP 可让外部助手读取信息。

## 点击刷新以后，时间代表什么

[栏目定义](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/shared/metadata.ts#L1-L46)把关注、最热、实时、更新设为固定入口。读者先挑栏目再扫来源卡片。维护者按[接源指南](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/CONTRIBUTING.md)登记来源和获取逻辑，前端按来源 ID 请求，服务端还可把旧 ID 重定向到新源。一个源失败时，可单独看这张卡的缓存。

### 以一次单源请求为例

[批量接口](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/server/api/s/entire.post.ts)先按多个来源 ID 读缓存，[React 查询](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/src/hooks/query.ts#L20-L53)只对新拿到或时间变化的来源触发对应查询。[缓存表](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/server/database/cache.ts)以来源 ID 为主键，保存一份序列化列表和写入时间。长期追溯某篇报道的排名需要另存观测记录。

[React 查询](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/src/hooks/query.ts) → [服务端单源接口](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/server/api/s/index.ts#L12-L99) → 来源获取器或[数据库缓存](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/server/database/cache.ts)。以下按启用缓存、有历史内容的情况列出，默认值见[时间常量](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/shared/consts.ts#L1-L11)。

| 命中条件，按执行顺序 | 返回内容 | 读者会看到什么 |
| --- | --- | --- |
| 距上次写入仍小于来源间隔，默认 10 分钟 | 直接复用缓存，即使要求最新 | 状态为 success，updatedTime 取请求时间 |
| 已过来源间隔，仍在 30 分钟 TTL 内 | 普通请求返回缓存。启用登录时，登录用户请求 latest 才可越过这一层 | 标为 cache，保留缓存时间 |
| 需要取新数据 | 截取最多 30 条，有内容才写缓存 | 获取抛错且有旧缓存时仍能读旧榜，无缓存则报错 |

[同步钩子](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/src/hooks/useSync.ts#L39-L88)在挂载时下载元数据，手动变更后等待 10 秒再上传，[同步接口](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/server/api/me/sync.ts)按用户保存数据与时间。换设备恢复偏好和获取新榜是两条路径。README 顶部预告的 NewsNext 不计入此版本。

**设计测试。** 假设 09:00 抓取，09:03 和 09:18 请求同一默认来源。前一次响应时间更新也可能复用旧榜，后一次普通请求仍可能是 09:00 的数据。本站若只记录导入时间，应标“本站收录于”，另有来源时间才能显示“原文发布于”。

## 与 Daily AI 的异同

两者都有网页和可选 GitHub 登录。NewsNow 以来源的当下状态组织阅读，Daily AI 按日和批次归档，跨设备阅读记录可选用私密 Gist。当天有新批次不代表每个来源都刷新过。

## 可借鉴的做法

**明确显示来源和更新时间。** 在日卡同时展示最后一批的时间和已覆盖的栏目。用仅有访谈的日期验证，不能把访谈发布时间显示成科技资讯抓取时间。

## 核验依据

[官方文档目录](019-sources.md#p002) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/newsnext/newsnow/tree/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b)

[项目说明 L10-17](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/README.md#L10-L17) · [项目说明 L37-55](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/README.md#L37-L55) · [项目说明 L106-114](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/README.md#L106-L114) · [缓存、刷新与登录](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/README.zh-CN.md#L10-L15)

---

← [TrendRadar](001-trendradar.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [Horizon](003-horizon.md) →
