# 额度重置与优惠政策（`/reset/`）

非官方追踪页面：按平台汇总主流 Coding Agent 与 AI 平台的公开**额度重置**、**预存重置卡**、**限额调整**与**限时优惠 / 错峰政策**（Codex、Claude Code、Gemini、Grok、DeepSeek、GLM、Kimi、MiniMax、Qwen 及其他编程工具）。不读取、也不预测个人账号的 5 小时或每周滚动窗口；个人剩余额度请在各工具内查看（如 `/status`、`/usage`）。

- 网页入口：`/reset/`（旧地址 `/codex-reset/` 保留静态跳转，避免外链失效）。
- 公开 JSON：`/resets.json`（供每日收集任务或只读客户端按 `id` 去重）。
- 导航在「本周」后面，文案键是 `nav.reset`。界面其余文字在 `src/lib/i18n.ts`（`cr.*`），英文为默认，中文在顶栏设置里切换。时间按浏览器时区（可在设置修改）显示，并标出 `UTC±N`。

## 追踪平台与事件类型

### 平台列表（`platforms[]`）

核心追踪平台：

| `id` | 平台 | 厂商 | 常见关注重点 |
| --- | --- | --- | --- |
| `codex` | Codex | OpenAI | 全球重置、预存重置卡（Banked）、预告、28 天挑战与计费补正 |
| `claude-code` | Claude Code | Anthropic | 免费完整重置、特定模型重置卡、套餐限额调整、优惠活动 |
| `gemini` | Gemini | Google | Antigravity / Gemini CLI 额度重置、缓存提效、首发优惠价、黑五/促销 |
| `grok` | Grok | xAI | Grok / Grok Build 额度重置、订阅套餐变动与限时优惠 |
| `deepseek` | DeepSeek | DeepSeek | 错峰折扣、API 降价/优惠期、免费额度或限额调整 |
| `glm` | GLM 智谱 | Z.ai / Zhipu | GLM Coding Plan 优惠、额度加量、API 限时折扣或重置 |
| `kimi` | Kimi | Moonshot AI | Kimi / Kimi Code 额度重置、会员优惠或限时限免 |
| `minimax` | MiniMax | MiniMax | MiniMax Coding / API 套餐优惠、额度赠送或限额政策 |
| `qwen` | Qwen 通义 | Alibaba Cloud | Token Plan 扣点折扣、夜间错峰优惠、免费体验额度 |

平台列表开放扩展：日常收集发现其他 Coding Agent 或 AI 平台（如 `cursor`、`copilot`、`windsurf`、`trae`、`opencode` 等）发布明确重置或优惠政策时，直接传入合法小写 slug（`^[a-z0-9][a-z0-9-]*$`），`scripts/reset-refresh.mjs` 会自动登记新平台，也可在 `incoming.platforms` 中一并提供完整名称与官网。

### 事件类型（`kind`）

| `kind` | 含义 | 典型示例 |
| --- | --- | --- |
| `global` | 全球 / 全量额度重置 | Codex global reset、Antigravity 全员 Gemini 额度重置 |
| `banked` | 预存 / 可自行兑换的重置卡 | Codex Banked reset、Anthropic 赠送的可选时间完整重置 |
| `promo` | 优惠、折扣、错峰价、加量或限免政策 | Gemini 4 Carbon 首发价、Qwen4-Max 错峰 4% 扣点、错峰折扣、黑五半价 |
| `announce` | 尚未落地的重置预告 | 预告「明天下午 4 点全局重置」 |
| `fix` | 计费 / 扣点异常修复或补偿说明 | 修复少算/多扣用量问题并说明补偿范围 |
| `denied` | 官方明确表示本次不重置 | 明确回应「今天不重置」 |

## 预测与生效状态规则

实现在 `src/lib/reset.ts`：

### 1. Codex 全球重置预测（`predict(codexEvents, now, challenge?)`）

仅在查看「全部」或「Codex」时展示 Codex 倒计时面板。`events` 里 `at` 晚于 `now` 的记录不参与：

1. **已宣布**：最近一条带 `statedAt`（帖子里写了具体钟点）的 `announce`，并且在它之后、`now` 之前还没有该平台的 `global`。估计时刻就是 `statedAt`，徽章为 Announced / 已宣布。点过了还没看到 `global`，倒计时停在 `0:00:00:00`，并显示「随时可能」，不把宣布的钟点改成别的时间。
2. **挑战期**：`challenge.start` 起的 `challenge.days` 天之内（Codex 数据里是 2026-10-05 起 28 天）。用最近一次 `global`，加上最近至多 5 个 **global 与 global 之间**间隔的中位数，再把钟点靠向最近的 **UTC 05:00**（距离相同取更晚的那个）。徽章为 Medium / 中等。`banked` 与 `promo` 不计入间隔。
3. **其余时间**：全部历史 `global` 间隔的中位数，不靠向 05:00。徽章为 Low / 较低。

倒计时格式是 `天:时:分:秒`，在浏览器里每秒走一格，不会出现负数。估计时刻若已过去不超过 6 小时，显示「随时可能」；更久则按同一个间隔向前滚，直到落在将来（挑战期内滚动时仍靠向 UTC 05:00）。

### 2. 优惠与可兑换重置的有效期（`eventStatus` / `activeHighlights`）

- 带有 `startsAt` / `endsAt` 的事件会在页面上实时计算状态：`upcoming`（即将开始）、`active`（生效中）、`ended`（已结束）。
- 所有平台上当前处于 `active` / `upcoming` 的优惠或可兑换重置，以及尚未落地的明确时间 `announce`，会自动聚合在页面顶部的「当前生效与预告」卡片区。
- 30 天热力图按当前平台筛选动态刷新，单日优先级为 `global > banked > promo`。

## 数据结构（`src/data/resets.json`）

- `platforms[]`：`id`、`name`（`{ en, zh }`）、`vendor`；可选 `url`、`product`（关联本站 `src/content/products/<slug>.json`）、`handles`（追踪的 X 账号）、`predictable`、`challenge`（`{ start, days }`）。
- `events[]`：
  - 必填：`id`（X status ID 或 `<platform>-YYYY-MM-DD-<slug>`）、`platform`、`at`（ISO UTC）、`kind`、`url`、`quote`（`{ en, zh }`）。
  - 可选：`title`（`{ en, zh }`，推荐为 `promo` 或跨平台公告填写）、`scope`（`{ en, zh }`，受影响套餐/范围）、`source`（`{ name?, handle? }`）、`statedAt`（仅预告给出明确钟点时填写）、`startsAt`、`endsAt`、`day`、`confirm`（`{ id?, at?, url, quote? }`）。
- `sites[]`：相关追踪站、本地监控工具与官方状态页。`desc` 与 `tags` 均为 `{ en, zh }`。

事件在文件中按 `at` 升序存放，页面按时间倒序展示。

## 每日合并脚本

```bash
node scripts/reset-refresh.mjs path/to/incoming.json --dry
node scripts/reset-refresh.mjs path/to/incoming.json
npm run check:reset
```

`incoming.json` 可以是事件数组，也可以是包含可选 `platforms` / `events` / `sites` / `challenge` 的对象：

```json
{
  "events": [
    {
      "id": "claude-2026-12-22-holiday-promo",
      "platform": "claude-code",
      "at": "2026-12-22T02:00:00.000Z",
      "kind": "promo",
      "url": "https://x.com/ClaudeDevs/status/...",
      "source": { "name": "Claude Devs", "handle": "ClaudeDevs" },
      "title": {
        "en": "Holiday 2x usage window for Pro & Max",
        "zh": "假日季 Pro / Max 双倍用量窗口"
      },
      "scope": { "en": "Pro & Max subscribers", "zh": "Pro 与 Max 订阅用户" },
      "startsAt": "2026-12-22T02:00:00.000Z",
      "endsAt": "2026-12-26T07:59:59.000Z",
      "quote": {
        "en": "Concise verified summary or quote from the official post.",
        "zh": "来自官方原帖的简明核实摘要或译文。"
      }
    }
  ]
}
```

合并安全保证：

- 按 `id`（站点按规范化 URL）合并，从不删除已有平台、事件或站点。
- 新事件必须有 `id`、`platform`、`at`、`kind`、`url` 和非空 `quote`；更新已有事件时，缺省或空字段不会覆盖已有正文与译文。
- 未知的合法 `platform` slug 会自动登记到 `platforms[]` 并打印提示，便于后续补全名称和官网。
- `kind` 非法、时间解析失败或文件读不了：打印警告，**不改**已有数据，退出码 `0`；无法识别的命令行参数退出码 `1`。
- `--dry` 只预览新增、更新和跳过数量；同一份输入连续运行两次，第二次打印「无变化」且不写文件。

## 每日 Reset 收集指令（供每日任务参考）

```text
每日检查主流 Coding Agent 与 AI 平台（codex、claude-code、gemini、grok、deepseek、glm、kimi、minimax、qwen 及其他活跃编程工具）是否有新的公开额度重置、预存重置卡、限额调整、计费补偿或限时优惠/错峰政策。

1. 先读现有记录去重：有仓库时读 src/data/resets.json，仅读网页时读 https://naijoug.github.io/dailyai/resets.json，核对已有事件 id 与最新 at。
2. 仅收录官方账号、官方博客、官方定价/公告页或第一方负责人明确确认的公开信息。社区传闻、未核实截图、个人 5 小时/每周滚动窗口重置不收录；普通模型发版若无明确优惠/限额/重置政策也不收录。
3. 准确归类 kind（global / banked / promo / announce / fix / denied）与 platform slug；原帖有明确重置钟点才填 statedAt，有明确有效期才填 startsAt / endsAt，未注明的钟点或时区不要编造。
4. 每条同时提供英文与中文 quote（及适合扫描的 title、scope），并保留官方永久链接与原帖真实发布时间（ISO UTC）。
5. 生成增量 JSON，先运行 `node scripts/reset-refresh.mjs <file> --dry` 预览，确认无误后去掉 `--dry` 合并，再运行 `npm run check:reset` 与 `npm run build` 校验。无新事件时不改动文件。
```
