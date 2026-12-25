# 文章详情页（爆款长文 + AI 工程实践长文）

站点可以为长文生成详情页 `/article/<id>/`。长文分两类：

1. **爆款长文**：原文逐段展示，每段后附默认折叠的译文；日报条目上出现一个「文档」小图标链接到详情页。
2. **AI 工程实践长文**（2026-12-21 起）：一线工程师的深度实战文章，如工程方法论、架构、Spec、代码审查、评测、工程治理等。详情页顶部有「AI 干货总结」卡片，并显示标签和版权协议；按版权情况选择「全文」或「细读要点」两种收录方式。列表见 `/articles/`，也可从对应标签页进入。

## 一、爆款长文

### 什么时候加（给定时汇总任务）

- 只收**爆款长文**：X Articles（`x.com/i/article/...`）或同等长度的长帖/博客，且互动极高（参考：收藏数数千、点赞数千，明显高于当期其他条目）。
- **每次运行最多 1–2 篇**；拿不到完整原文就不要加（不得凭摘要补写或编造）。
- 该文必须已经是当期 digest 里的一个条目。

### 怎么加

1. 取全文：X 文章用 X 工具按**帖子 id**（不是 article id）读取，`post.fields=article`，返回的 `article.plain_text` / `title` 即全文。保留原文措辞（包括原文中的拼写错误），不删改。
2. 新建 `src/content/articles/<id>.md`，`<id>` 用小写短横线，如 `thorsten-ball-how-i-work-with-agents`：

```markdown
---
title: "How I work with Agents"
title_tr: "我如何与 Agent 协作"        # 可选：标题译文
author: "Thorsten Ball"
handle: "thorstenball"                 # 可选，X 用户名，不带 @
source_url: "https://x.com/i/article/2114385531811319808"
published: "2026-10-25T15:58:12Z"
lang: "en"                             # 原文语言 en | zh
day: "2026-10-26"                      # 所在日报日期（北京时间）
item: "x-ai-2026-10-26-0915-5"         # 可选：条目 id = <post id>-<序号>
---
First original paragraph.

> [zh] 第一段的中文翻译。

## A heading in the original

> [zh] 原文标题的翻译。
```

   - 正文 = 原文**逐段**，每段（含标题、列表、代码块、图片）之后紧跟一个 `> [zh] …`（英文原文）或 `> [en] …`（中文原文）引用块作为译文，与日报条目的双语格式一致。
   - 每个顶层 `>` 引用都会被渲染成折叠译文，所以原文里本来就有的引用请写成普通段落或放进列表/代码里。
   - 忠实翻译，不加评论；链接、代码保留原样。
3. 链接条目：在 digest 的条目行加 `[A:<id>]`（放在 `[AI:N]` 之前），导入脚本会写入 frontmatter `articles: ["<序号>:<id>"]`。已导入的 post 也可以直接在 frontmatter 加这一行。
4. `npm run build` 通过后再提交。

## 二、AI 工程实践长文

### 什么时候收

- 收录**一线工程方法论、架构 / Spec / 代码审查 / 评测 / 工程治理等高密度实战**的深度长文，中英文均可，来源可以是个人博客、公司工程博客、X 长文等。
- **不以互动量为门槛**：不要求 X 高赞、刷屏或数千收藏。判断标准是内容质量：有具体做法、可复用的流程或判断依据，而不只是观点或新闻转述。
- 刷 X、科技站和博客订阅时多留意这类内容；用户点名的文章优先按本节处理。
- 不要求该文已经是当期 digest 的条目，可以独立收录（此时省略 `day` 和 `item`，详情页的返回链接指向 `/articles/`）。
- 每次运行建议最多 1–2 篇，宁缺毋滥。拿不到完整原文时不要做全文收录。
- **Agent Skills 相关长文**（2026-12-24 起）：深入拆解 Agent Skills 设计、编写、精简、评测与治理方法的实战长文也可以按本节收录，`tags` 加上 `Skills`；属于工程实践的同时保留 `AI Engineering`。

### 两档版权收录规则

先确认原文的版权协议：看文章页脚、站点声明或许可链接（例如 onevcat.com 页脚写明 CC BY 4.0）。

| 情况 | `mode` | 页面内容 |
| --- | --- | --- |
| 有 CC 许可（如 CC BY 4.0）或作者明确授权转载 | `full`（默认） | 顶部 AI 干货总结 + **完整全文** + 作者、原文链接、协议说明（`license`） |
| 没有全文授权（默认版权、只允许引用等） | `summary` | 顶部 AI 干货总结 + **分节细读要点与关键引述** + 原文链接；**绝不搬运全文** |

- `summary` 模式：按原文小节顺序写细读要点，用自己的话概括；关键引述只用实际读到、逐字存在的短句，并标明是引文。代码、图表不整段复制。
- 付费墙内容或明确禁止转载的内容不收录。
- 有授权的全文收录也必须保留作者署名、原文链接和协议说明。

### frontmatter 字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` / `title_tr` | `title` 必填 | 原文标题；`title_tr` 为另一种语言的标题（可选） |
| `author` / `handle` | `author` 必填 | 作者署名；`handle` 为 X 用户名（可选） |
| `source_url` | 必填 | 原文链接 |
| `published` | 必填 | 原文发布时间。页面按 UTC 日期显示，只写日期（如 `"2026-12-05"`）时按当天显示 |
| `lang` | 必填 | 原文语言 `en` 或 `zh` |
| `day` / `item` | 可选 | 所在日报日期与条目 id；独立收录时省略 |
| `tags` | 建议填 | 取全站固定标签（`src/content.config.ts` 的 `TAGS`），AI 工程实践长文至少包含 `AI Engineering`（中文显示「AI 工程实践」）。带标签的长文会出现在对应标签页 |
| `license` | 全文收录时必填 | 如 `CC BY 4.0`；省略表示未取得全文授权，应使用 `mode: summary` |
| `license_url` | 可选 | 协议说明链接；`CC BY 4.0` 未填时默认链接到 CC BY 4.0 协议页 |
| `mode` | 可选 | `full`（默认）= 全文；`summary` = 无全文授权，只放分节细读要点与关键引述 |
| `takeaways` | 建议填 | 顶部「AI 干货总结」（中文），结构见下 |
| `takeaways_en` | 与 `takeaways` 成对填写 | 顶部「AI 干货总结」英文版（结构与 `takeaways` 相同，`viewpoints` / `solutions` 条数与顺序一一对应），用于英文 UI 与左右对照 |

`takeaways` / `takeaways_en` 结构：

- `problem`：遇到了什么问题（一段话）。
- `viewpoints`：提出了什么观点（列表）。
- `solutions`：给出了什么方案（列表，按原文顺序）。
- `scope`：适用场景与注意点（可选，一段话）。

`takeaways` 用中文、`takeaways_en` 用英文撰写，忠实于原文，不加入原文没有的结论。

示例：

```markdown
---
title: "一些关于开发的杂谈话题 - 代码审核"
title_tr: "Dev Notes: Code Review in the Age of Agent Coding"
author: "王巍 (onevcat)"
source_url: "https://onevcat.com/2026/10/agent-review/"
published: "2026-10-05"
lang: "zh"
tags: ["AI Engineering", "Agents", "Dev Tools"]
license: "CC BY 4.0"
license_url: "https://creativecommons.org/licenses/by/4.0/deed.zh"
mode: "full"
takeaways:
  problem: "……"
  viewpoints:
    - "……"
  solutions:
    - "……"
  scope: "……"
---
正文……
```

样板：`src/content/articles/onevcat-surviving-large-codebases-1.md`、`src/content/articles/onevcat-agent-review.md`。

### 正文写法

- **`mode: summary`（细读要点）**：需提供**中英双语**。中文细读要点按小节标题、段落、列表排版，每段标题、自然段与列表之后紧跟对应的 `> [en] …` 英文译文块；列表译文放在单个 `> [en]` 引用块中且列表符号类型与条数一一对应（例如 `> [en]` 后紧跟多行 `> - ...` 或 `> 1. ...`），页面会自动按 UI 语言切换主文，并支持顶部地球图标展开双语与左右对照。原文自带的英文短句引述（`<blockquote class="oquote">`）和分隔线（`---`）后不加 `> [en]`。
- **`lang: zh` 且有全文授权（`mode: full`）**：直接放中文原文，**不需要逐段英文译文**（只需在 frontmatter 成对填写 `takeaways` 和 `takeaways_en`）。正文里不要写顶层 `> [en] …` 译文块；没有译文块时，详情页会隐藏译文开关和左右对照按钮，干净展示中文原文。
- **`lang: en` 且有全文授权**：与爆款长文相同，原文逐段加 `> [zh] …` 译文。
- 全文必须完整：保留小标题层级、列表、代码块、原文引用和图片，不省略、不改写。图片可用原文 URL。
- 原文里本来就有的引用：站点会把文章正文里的**顶层 `>` 引用块当作上一段的译文**，所以原文引用请写成 HTML：

```html
<blockquote class="oquote">
<p>原文引用内容</p>
</blockquote>
```

- 原文有浅色 / 深色两套图片时，用 `<img class="oimg oimg-light" …>` 和 `<img class="oimg oimg-dark" …>`，页面会按主题切换显示。

### 入库流程

- 长文走**独立入库流程**：直接新建或修改 `src/content/articles/<id>.md`，**不经过 `check-digest.mjs`**，也不在 X 汇总稿里写 `[A:...]`。
- 如果该文同时也是某期日报的条目，可以在那篇已导入的 post 的 frontmatter 里加 `articles: ["<序号>:<id>"]`，让日报条目出现「文档」图标；不要为此改动汇总稿。
- 运行 `npm run build` 通过后再提交。

## 注意

- 详情页带 `noindex`，顶部有「原文作者 / original source」署名横幅；不要转载付费墙或明确禁止转载的内容。
- 不要把任何密钥、关注列表或 X List ID 写进站点内容。


> 注：顶层 `daily/` 是由 `scripts/export-md.mjs` 从 `src/content/` 自动生成的纯 Markdown 导出（GitHub Actions 在推送后自动提交），不要手改；只改 `src/content/` 即可。推送前先 `git pull --rebase`。
