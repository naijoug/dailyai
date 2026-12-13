# 005 · Daily arXiv AI Enhanced

[dw-dengwei/daily-arXiv-ai-enhanced](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced) · **3,055 Stars** · 垂直 · 2026-12-12

**从每日论文追踪到研究者与实验室。** 研究者既要快速筛出当天论文，也要持续关注某个实验室的新作。名字、方向和短期热度分别提供不同线索。

## 从材料到读者

1. **输入**　按研究方向组织 arXiv 论文，并从项目页补齐代码与模型资产。研究者和实验室拥有独立入口，可回看近期活动。
2. **处理**　速读拆为动机、方法、结果等字段。近期论文热度综合社区反应、变化速度和开放程度，实验室影响力另有长期指标，二者用途不同。
3. **交付**　论文页可换排序或预览 PDF。关注研究者后，筛选条件在实验室、论文与设置页共享，偏好存在本机。工作流另行刷新近 14 天热度。

## 从一篇论文走到一个实验室

读者可以先按方向浏览当日列表，展开动机、方法、结果，再用 PDF 核查实验细节。想知道“谁还在做同一方向”时，进入实验室页关注作者。想找最近升温的项目时，转到趋势页。三个入口共用论文资料，但排序依据各有用途。

### 两条更新链与一份个人偏好

- **日更内容。** [主工作流](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/.github/workflows/run.yml)把 Scrapy 抓取、重复检查、AI 增强、Markdown 转换和文件清单更新串起来。[结构定义](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/ai/structure.py)约束速读字段。页面代码与生成数据分支分离，[前端数据配置](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/js/data-config.js#L22-L59)按仓库、分支和路径定位数据。查缺刊时先检查数据文件，再查页面。
- **滚动热度。** [链接提取](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/heat_tracker/extract_links.py)连接论文、项目页、代码和模型资产。[评分实现](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/heat_tracker/scoring.py#L19-L128)把 GitHub 与 Hugging Face 社区信号合并为最多 65 分，增速最多 25 分，代码、资产、项目页和会议信息合计最多 10 分。项目展示页与空仓库的星数会降权。
- **本机关注。** [实验室页](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/js/labs.js#L54-L76)把作者名存到 preferredAuthors，[论文列表](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/js/app.js)与[设置](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/js/settings.js)复用偏好。同名作者、署名变化和换浏览器都是迁移时需要处理的情况。本站有稳定产品 ID，可以只用名称做显示。

**实验室影响力另算。** [长期指标](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/heat_tracker/labs.py#L852-L916)将社区传播、学术产出和近期动量分别封顶为 50、30、20 分，细分方向还可按专注度调整。某篇新论文突然升温，不能直接推出作者在长期榜上应排第一。

**读榜例。** 首次观测且论文年龄不超过三天时，有社区信号可按年龄估算速度，最高 18 分。已有快照时比较上次数据，负增量按零处理。因此榜单应区分“估算”和“实测”，历史不足时不能写成“昨日净增”。[研究助手说明](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/SKILL/SKILL.md)还给出了网页之外的查询入口。

## 与 Daily AI 的异同

两站都有日报、排名与可持续追踪的对象。这里从作者进入论文，Daily AI 从产品进入新闻与访谈。一个论文的热度算法不宜用于产品增长榜。

## 可借鉴的做法

**将关注对象带到其他页面。** 先在本机保存关注的产品 ID，让日页和产品页共用同一筛选。验证同一产品的别名不会拆成多个订阅，取消关注后原收藏仍在。

## 核验依据

[官方文档目录](019-sources.md#p005) · [功能与架构选型](017-comparison.md#design) · [源码快照](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/tree/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac)

[项目说明 L61-103](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/README.md#L61-L103) · [独立的趋势更新任务](https://github.com/dw-dengwei/daily-arXiv-ai-enhanced/blob/ee2c9c2f3d393701944c57e1c18b0a3c57e79fac/.github/workflows/update-heat.yml#L1-L65)

---

← [AIHOT](004-aihot.md) · [排名](README.md) · [横向对比](017-comparison.md) · [本站评审](018-dailyai-review.md) · [Meridian](006-meridian.md) →
