# Pepa Agent Skills

[产品网站](https://streamify-one.github.io/ourpepa-agent-skills/) · [npm 包](https://www.npmjs.com/package/@ourpepa/agent-skills) · [Pepa 官网](https://ourpepa.com/)

Pepa Agent Skills 是 Pepa 拍吧面向 AI 客户端的接入工具。公开发行包 `@ourpepa/agent-skills` 提供 `pepa-mcp` 命令，默认输出**统一 Streamable HTTP 端点**（一次安装、按对话自动区分国内与海外市场），同时继续保留 `cn` / `global` 单市场固定端点。连接、身份授权和工具调用由你的 MCP 客户端完成。

> **发布状态** · npm `0.2.0` 默认使用统一端点 `https://ourpepa.com/api/mcp/customer/v1`，并保留 `/cn` 与 `/global` 固定单市场端点。实际授权与工具调用以 Pepa 客户工作台开放的能力为准。

## 20 个已定义工具

[浏览可搜索的工具目录](https://streamify-one.github.io/ourpepa-agent-skills/tools.html)

以下是 Pepa MCP 的工具目录。连接开放后，客户端的 `tools/list` 会按市场与授权范围返回工具，实际调用还受账号功能开关、平台支持及额度限制。

### 账户与任务（3 个）

| 工具 | 权限 | 市场 | 计费 | 用途 |
| --- | --- | --- | --- | --- |
| 查看账户摘要 · `pepa_get_account_summary` | `account.read` | CN / GLOBAL | 免费 | 核对当前市场、可用市场、授权权限、当日额度、余额及计费模式。 |
| 查看用量 · `pepa_list_usage` | `account.read` | CN / GLOBAL | 免费 | 按日期、工具和供应商查看 Token、外部调用量与点数消耗。 |
| 查询任务状态 · `pepa_get_job` | `jobs.read` | CN / GLOBAL | 免费 | 按 `job_id` 查询异步任务进度或结果（需具备对应发起工具的权限）。 |

### 找创作者（4 个）

| 工具 | 权限 | 市场 | 计费 | 用途 |
| --- | --- | --- | --- | --- |
| 搜索库内创作者 · `pepa_search_creators` | `creators.search` | CN / GLOBAL | 计费 | 按自然语言需求搜索 Pepa 素人池，返回公开资料、汇总指标与 `creator_ref`。 |
| 查看创作者池统计 · `pepa_creator_pool_stats` | `creators.search` | CN / GLOBAL | 免费 | 按结构化条件查询创作者池规模与指标分位数，样本不足时限制展示。 |
| 查看创作者画像 · `pepa_get_creator_profile` | `creators.search` | CN / GLOBAL | 免费 | 用 `creator_ref` 查看单个创作者的公开画像与汇总指标。 |
| 发现库外创作者 · `pepa_discover_creators` | `creators.discover` | CN / GLOBAL | 计费（独立规则） | 按关键词和平台实时发现库外候选，返回脱敏 `candidate_id` 与公开汇总指标。 |

### 调研热门内容（4 个）

| 工具 | 权限 | 市场 | 计费 | 用途 |
| --- | --- | --- | --- | --- |
| 查找热门作品 · `pepa_search_viral_posts` | `viral.search` | CN / GLOBAL | 计费（异步） | 按关键词和平台检索热门公开作品，返回作品特征、公开指标与 `run_id`。 |
| 列出调研记录 · `pepa_list_research_runs` | `viral.search` | CN / GLOBAL | 免费 | 查看当前凭证及其轮换前凭证发起的爆款调研历史记录。 |
| 查看调研详情 · `pepa_get_research_run` | `viral.search` | CN / GLOBAL | 免费 | 用 `run_id` 回看作品列表、`post_ref` 及每条作品的拆解状态。 |
| 拆解热门作品 · `pepa_analyze_viral_post` | `viral.analyze` | 仅 CN | 计费（异步） | 用 `run_id` 和 `post_ref` 拆解作品开头、结构、角度、卖点与可复用方法。 |

### 管理品牌与产品资料（2 个）

| 工具 | 权限 | 市场 | 计费 | 用途 |
| --- | --- | --- | --- | --- |
| 查看品牌资料 · `pepa_list_brand_resources` | `brand.read` | CN / GLOBAL | 免费 | 查看本市场品牌档案、可复用产品档案和已就绪的品牌素材。 |
| 保存产品档案 · `pepa_upsert_product_profile` | `brand.write` | CN / GLOBAL | 免费 | 创建或更新产品名称、公开链接、卖点、目标受众等档案字段。 |

### 起草与核对方案（5 个）

| 工具 | 权限 | 市场 | 计费 | 用途 |
| --- | --- | --- | --- | --- |
| 生成或续写方案 · `pepa_generate_campaign_plan` | `plans.write` | CN / GLOBAL | 计费（异步） | 从推广需求起草或续写方案；支持 `generation_mode: "quick"` 快速出可审阅草稿（含卖点、人群与 1–3 条故事线），续接时省略该参数并带 `plan_id`/`revision`（可选 `preview_selection` 采用方向）。 |
| 列出推广方案 · `pepa_list_campaign_plans` | `plans.read` | CN / GLOBAL | 免费 | 查看当前市场可见的方案列表，以及哪些方案可通过 MCP 继续编辑。 |
| 查看方案详情 · `pepa_get_campaign_plan` | `plans.read` | CN / GLOBAL | 免费 | 用 `plan_id` 查询方案摘要、当前快速预览快照、调研参考、报价、阶段、版本与 Web 链接。 |
| 编辑方案字段 · `pepa_update_campaign_plan` | `plans.write` | CN / GLOBAL | 免费 | 凭版本号 `revision` 更新通过 MCP 创建的方案字段并同步重算报价。 |
| 生成网页确认链接 · `pepa_create_plan_checkout_handoff` | `plans.write` | CN / GLOBAL | 免费 | 锁定当前方案快照和报价，生成短期 Web 确认链接（最终确认与支付在网页完成）。 |

### 跟进投放与效果（2 个）

| 工具 | 权限 | 市场 | 计费 | 用途 |
| --- | --- | --- | --- | --- |
| 列出投放项目 · `pepa_list_campaigns` | `campaigns.read` | CN / GLOBAL | 免费 | 查看当前市场下本人投放项目的预算、支出和执行进度。 |
| 读取投放报告 · `pepa_get_campaign_report` | `campaigns.read` | CN / GLOBAL | 免费 | 按 `campaign_id` 查看项目任务进展、按日活动统计与作品发布记录。 |

### 市场、任务和用量

- **市场与平台** · 爆款检索和库外发现的国内平台为小红书、抖音，海外平台为 TikTok、Instagram、X、Reddit。单条爆款作品拆解仅支持国内市场。
- **异步任务** · 检索爆款、拆解作品和生成方案可能返回 `running`。保留 `job_id`，按 `poll_after_seconds` 查询；出现 `needs_input` 时按提示补充信息，续写方案使用 `plan_id` 和 `revision`。
- **快速出方案（`generation_mode: "quick"`）** · 在 `pepa_generate_campaign_plan` 中传入 `generation_mode: "quick"` 与 `request_id`，仅需提供一段需求（`brief`）、一个公开商品链接或产品档案（`product_id` / `product`）三者之一，即可先产出可审阅草稿预览（`preview`，含产品理解、卖点与出处、推荐人群、推荐平台与形式、1–3 条故事线及档位建议；明确素材直发时提供发布切入点与素材建议）。审阅后采用故事线、补充预算或确认理解时，**省略 `generation_mode`**，带 `plan_id`、`revision` 与可选 `preview_selection`（`{ preview_revision, storyline_id }`）回到原续接路径，且采用已有方向免收生成费。网络重试复用原 `request_id`；若因资料不足未产出预览，不扣费且可在同一草稿补料重试。该能力按市场/账号灰度开放。
- **计费** · 先看账户摘要中的 `billing_mode`。在启用实扣的市场，库内创作者搜索、库外发现、爆款检索、作品拆解和方案生成可能消耗 AI 点数。库外发现有独立计费规则。

## 安装与运行

需要 Node.js **20 或更新版本**和 npm。无需全局安装即可从 npm 运行。

```sh
# 推荐：统一端点（一次安装，使用时按平台/账号自动区分国内与海外）
npx --yes --package=@ourpepa/agent-skills@0.2.0 pepa-mcp

# 可选：按市场固定端点（适用于团队硬隔离或单市场脚本）
npx --yes --package=@ourpepa/agent-skills@0.2.0 pepa-mcp cn
npx --yes --package=@ourpepa/agent-skills@0.2.0 pepa-mcp global
```

如需将命令安装到本机，可使用以下方式。

```sh
npm install --global @ourpepa/agent-skills@0.2.0
pepa-mcp --help
```

| 参数 | 作用 |
| --- | --- |
| （留空，推荐） | 输出统一端点 `https://ourpepa.com/api/mcp/customer/v1`，使用时按对话与平台自动区分国内/海外 |
| `cn` | 输出固定国内市场端点 `https://ourpepa.com/api/mcp/customer/v1/cn` |
| `global` | 输出固定海外市场端点 `https://ourpepa.com/api/mcp/customer/v1/global` |
| `--help`、`-h` | 显示命令用法 |

输出为 JSON，适用于接受 `mcpServers` 配置的客户端。以下是默认统一端点的输出样式。

```json
{
  "mcpServers": {
    "pepa": {
      "url": "https://ourpepa.com/api/mcp/customer/v1"
    }
  }
}
```

把 `pepa` 这一项合入已有配置，以保留你已连接的其他服务器。这条命令在本地生成配置，无需传入账户凭证。

## 连接与授权

登录 Pepa 客户工作台，在「个人资料与设置 → 连接 AI 客户端」核对端点和客户端操作步骤。

1. 在客户端添加远程 MCP 服务器，选择 **Streamable HTTP**。若客户端只需要 URL，复制统一端点 `https://ourpepa.com/api/mcp/customer/v1`。
2. 客户端支持 OAuth 时，按提示登录 Pepa、核对市场（单市场自动勾选，双市场可一次同时授权 CN 与 GLOBAL）和权限，再确认授权。
3. 使用过程中：单市场凭证自动路由；双市场凭证会根据目标平台（小红书/抖音/视频号 → `CN`，TikTok/Instagram/X/Reddit → `GLOBAL`）、已有方案/项目/任务 ID 或显式 `market` 参数自动区分国内与海外。
4. 客户端使用 API Key 时，在 Pepa 的「API Key」分区创建密钥。把密钥保存在客户端的凭证设置中，并将其作为 `Authorization: Bearer <API_KEY>` 请求头发送。请勿把密钥提交到 Git 或贴到工单。
5. 调用 `pepa_get_account_summary` 检查当前连接的账号、可用市场与额度。需要撤销时，在 Pepa 设置中撤销对应 OAuth 连接或吊销 API Key。

Claude Desktop 一类客户端可以从远程连接器界面添加 URL。Codex、Claude Code、Cursor、WorkBuddy、Antigravity 和 OpenClaw 的命令、配置字段及认证入口各有差异，开放后以 Pepa 接入指南显示的对应模板为准。

## 可以试试这些任务

| 任务 | 推荐调用顺序 |
| --- | --- |
| 快速出推广方案（一句话或商品链接） | `pepa_generate_campaign_plan`（`generation_mode: "quick"`，`request_id`）→ 如返回 `running` 用 `pepa_get_job` 轮询 → 审阅 `preview` 中的卖点与 1–3 条故事线 → 省略 `generation_mode` 带 `plan_id`、`revision` 与 `preview_selection` 续接采用 → `pepa_create_plan_checkout_handoff` 生成网页确认链接。 |
| 围绕新品做投前调研 | `pepa_get_account_summary` → `pepa_search_creators` → `pepa_search_viral_posts`。检索尚未完成时，用 `pepa_get_job` 查询结果。 |
| 从产品资料起草方案 | `pepa_list_brand_resources` → `pepa_generate_campaign_plan` → `pepa_get_campaign_plan`。核对方案后，可用 `pepa_create_plan_checkout_handoff` 生成网页确认链接。 |
| 查本市场的投放进度 | `pepa_list_campaigns` → `pepa_get_campaign_report`。用列表返回的 `campaign_id` 查询指定项目。 |

也可以直接在 AI 客户端描述目标。

- 这个商品链接帮我快速出一版推广方案，先看卖点拆解和 2–3 条小红书故事线方向，选定后再补预算和排期。
- 为一款通勤背包找适合做职场穿搭的素人创作者，列出筛选理由。
- 调研近一个月与通勤背包相关的热门内容，归纳常见开头和拍摄场景。
- 为通勤背包起草一份新品推广方案。缺少预算、地区或交付时间时，先向我确认。

### 快速出方案调用示例

首次发起快速出方案（传入 `generation_mode: "quick"` 与 `request_id`，`brief`、`product_id`、`product` 至少提供其一）：

```json
{
  "generation_mode": "quick",
  "market": "CN",
  "brief": "给这个商品先出一版推广草稿：https://shop.example.com/commuter-coffee-maker",
  "request_id": "quick-coffee-001"
}
```

若返回 `running`，按 `poll_after_seconds` 调用 `pepa_get_job` 轮询，拿到 `needs_input` 与 `preview`（含 `preview.revision` 与 `storylines`）。客户选定方向并补充条件后，**省略 `generation_mode`**，用最新 `plan_id`、`revision` 和 `preview_selection` 续接：

```json
{
  "market": "CN",
  "plan_id": "<plan_id>",
  "revision": 2,
  "preview_selection": {
    "preview_revision": 2,
    "storyline_id": "direction-2"
  },
  "brief": "用第二个方向，做小红书视频，预算 3000 元。",
  "platforms": ["xiaohongshu"],
  "budget": { "amount": 3000, "currency": "CNY" },
  "request_id": "quick-coffee-adopt-001"
}
```

采用成功后会返回 `applied_storyline` 与新版本号，也可随时打开 `web_url` 在 Pepa 网页原会话中继续编辑；条件齐备后调用 `pepa_create_plan_checkout_handoff` 生成网页确认链接。

## 常见问题

| 现象 | 怎么处理 |
| --- | --- |
| npm 安装时报 Node.js 版本不符 | 运行 `node --version`，切换到 Node.js 20 或更新版本 |
| `pepa-mcp` 找不到 | 使用上面的完整 `npx --package=…` 命令，或核对全局 npm 可执行文件目录是否在 PATH 中 |
| 本地已生成 JSON，但远程端点返回 `404` | 当前版 CLI 已发布，远程服务待开放。开放后请用工作台给出的实际端点 |
| 客户端返回 `401` 或提示授权过期 | 在相同市场重新连接或核对 API Key 是否已吊销 |
| 已登录但工具不可见 | 核对客户端启用的连接、市场以及账号与凭证的工具权限 |

## 版本、反馈与许可

当前发行版为 `0.2.0`，默认输出统一端点并兼容国内和海外固定端点。完整版本记录见 [npm Versions](https://www.npmjs.com/package/@ourpepa/agent-skills?activeTab=versions)。

CLI 或文档问题可在 [GitHub Issues](https://github.com/streamify-one/ourpepa-agent-skills/issues) 反馈。建议附上 Node.js 版本、市场参数和已脱敏的错误信息。账户和授权问题请使用 [Pepa 官网](https://ourpepa.com/) 的支持入口。

本仓库中的 CLI 和文档使用 [MIT 许可证](LICENSE)。
