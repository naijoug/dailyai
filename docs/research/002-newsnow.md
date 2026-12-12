# 002 · NewsNow

[newsnext/newsnow](https://github.com/newsnext/newsnow) · **22,722 Stars** · 相邻 · 2026-12-12

**在同一屏查看各来源此刻的热榜。** 午休时只想扫一遍不同站点的热点，读者首先在意信息有多新，以及自己熟悉的平台在讨论什么。

## 从材料到读者

1. **输入**　为各来源定义元数据和获取逻辑。使用者能在同一界面看不同平台的最新内容，维护者可以继续接入新来源。
2. **处理**　按源调整抓取间隔，文档列出的最短间隔为两分钟。默认缓存半小时，登录后可强制刷新。这两个时间分别约束采集和读取。
3. **交付**　支持 GitHub 登录与数据同步，也有不配置登录和缓存的基础部署。MCP 可让外部助手读取信息。

## 与 Daily AI 的异同

两者都有网页和可选 GitHub 登录。NewsNow 以来源的当下状态组织阅读，Daily AI 按日和批次归档，跨设备阅读记录可选用私密 Gist。当天有新批次不代表每个来源都刷新过。

## 可借鉴的做法

**明确显示来源和更新时间。** 在日卡同时展示最后一批的时间和已覆盖的栏目。用仅有访谈的日期验证，不能把访谈发布时间显示成科技资讯抓取时间。

## 核验依据

[项目说明 L10-17](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/README.md#L10-L17) · [项目说明 L37-55](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/README.md#L37-L55) · [项目说明 L106-114](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/README.md#L106-L114) · [缓存、刷新与登录](https://github.com/newsnext/newsnow/blob/a9e1fc04febbf0c5c6388a43e37156478d0c2f0b/README.zh-CN.md#L10-L15)

---

← [TrendRadar](001-trendradar.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [Horizon](003-horizon.md) →
