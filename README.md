# Pepa Agent Skills

[产品网站](https://streamify-one.github.io/ourpepa-agent-skills/) · [npm 包](https://www.npmjs.com/package/@ourpepa/agent-skills) · [Pepa 官网](https://ourpepa.com/)

Pepa Agent Skills 是 Pepa 拍吧面向 AI 客户端的接入工具。公开发行包 `@ourpepa/agent-skills` 提供 `pepa-mcp` 命令，用于生成国内或海外市场的 Streamable HTTP 配置。连接、身份授权和工具调用由你的 MCP 客户端完成。

> **发布状态** · npm `0.1.0` 已公开发布。托管 MCP 服务正在准备开放，当前可以安装 CLI、生成配置和检查市场地址。实际授权与工具调用以 Pepa 客户工作台开放的能力为准。

## Pepa MCP 能做什么

| 使用场景 | 可以交给客户端的任务 |
| --- | --- |
| 筛选创作者 | 根据产品、平台和内容风格搜索素人创作者，查看授权范围内的资料 |
| 调研热门内容 | 按市场和主题查找热门社媒帖子，归纳常见开头和内容形式 |
| 起草推广方案 | 根据目标受众、预算和已选参考起草方案，回到 Pepa 审核后再继续执行 |

工具和数据访问受市场、账号权限及授权范围约束。

## 安装与运行

需要 Node.js **20 或更新版本**和 npm。无需全局安装即可从 npm 运行。

```sh
npx --yes --package=@ourpepa/agent-skills@0.1.0 pepa-mcp cn
npx --yes --package=@ourpepa/agent-skills@0.1.0 pepa-mcp global
```

如需将命令安装到本机，可使用以下方式。

```sh
npm install --global @ourpepa/agent-skills@0.1.0
pepa-mcp --help
```

| 参数 | 作用 |
| --- | --- |
| `cn` | 输出国内市场端点 |
| `global` | 输出海外市场端点 |
| `--help`、`-h` | 显示命令用法 |

输出为 JSON，适用于接受 `mcpServers` 配置的客户端。以下是国内市场的输出样式。

```json
{
  "mcpServers": {
    "pepa": {
      "url": "https://ourpepa.com/api/mcp/customer/v1/cn"
    }
  }
}
```

把 `pepa` 这一项合入已有配置，以保留你已连接的其他服务器。这条命令在本地生成配置，无需传入账户凭证。

## 连接与授权

服务开放后，登录 Pepa 客户工作台，在「个人资料与设置 → 一键接入指南」核对当前市场的端点和客户端操作步骤。

1. 在客户端添加远程 MCP 服务器，选择 **Streamable HTTP**。若客户端只需要 URL，复制 JSON 中的 `url`。
2. 客户端支持 OAuth 时，按提示登录 Pepa、核对市场和权限，再确认授权。
3. 客户端使用 API Key 时，在 Pepa 的「API Key」分区创建密钥。把密钥保存在客户端的凭证设置中，并将其作为 `Authorization: Bearer <API_KEY>` 请求头发送。请勿把密钥提交到 Git 或贴到工单。
4. 调用 `pepa_get_account_summary` 检查当前连接的账号与市场。需要撤销时，在 Pepa 设置中撤销对应 OAuth 连接或吊销 API Key。

Claude Desktop 一类客户端可以从远程连接器界面添加 URL。Codex、Claude Code、Cursor、WorkBuddy、Antigravity 和 OpenClaw 的命令、配置字段及认证入口各有差异，开放后以 Pepa 接入指南显示的对应模板为准。

## 可以试试这些任务

- 为一款通勤背包找适合做职场穿搭的素人创作者，列出筛选理由。
- 调研近一个月与通勤背包相关的热门内容，归纳常见开头和拍摄场景。
- 为通勤背包起草一份新品推广方案。缺少预算、地区或交付时间时，先向我确认。

## 常见问题

| 现象 | 怎么处理 |
| --- | --- |
| npm 安装时报 Node.js 版本不符 | 运行 `node --version`，切换到 Node.js 20 或更新版本 |
| `pepa-mcp` 找不到 | 使用上面的完整 `npx --package=…` 命令，或核对全局 npm 可执行文件目录是否在 PATH 中 |
| 本地已生成 JSON，但远程端点返回 `404` | 当前版 CLI 已发布，远程服务待开放。开放后请用工作台给出的实际端点 |
| 客户端返回 `401` 或提示授权过期 | 在相同市场重新连接或核对 API Key 是否已吊销 |
| 已登录但工具不可见 | 核对客户端启用的连接、市场以及账号与凭证的工具权限 |

## 版本、反馈与许可

当前发行版为 `0.1.0`，提供国内和海外的远程配置生成命令。完整版本记录见 [npm Versions](https://www.npmjs.com/package/@ourpepa/agent-skills?activeTab=versions)。

CLI 或文档问题可在 [GitHub Issues](https://github.com/streamify-one/ourpepa-agent-skills/issues) 反馈。建议附上 Node.js 版本、市场参数和已脱敏的错误信息。账户和授权问题请使用 [Pepa 官网](https://ourpepa.com/) 的支持入口。

本仓库中的 CLI 和文档使用 [MIT 许可证](LICENSE)。
