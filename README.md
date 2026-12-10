# Pepa MCP

Pepa MCP 让支持 Model Context Protocol（MCP）的 AI 客户端使用 Pepa 拍吧的推广工具。品牌方可以搜索适合合作的素人创作者、调研热门社媒内容，并据此起草推广方案。

[访问 Pepa 官网](https://ourpepa.com/)

## 接入方式

远程接入正在准备中。开放后，登录 Pepa 客户工作台，在「个人资料与设置 → 一键接入指南」复制对应市场的 Streamable HTTP 地址，并按客户端指引完成 OAuth 授权或配置 API Key。

## npm

[`@ourpepa/agent-skills` 的 npm 包页](https://www.npmjs.com/package/@ourpepa/agent-skills)

用命令输出 Pepa MCP 的远程接入配置。将配置复制到支持该 JSON 格式的客户端，服务开放后即可按客户端指引完成 OAuth 授权。

```sh
npx --package=@ourpepa/agent-skills pepa-mcp cn
npx --package=@ourpepa/agent-skills pepa-mcp global
```

CLI 在本地生成配置，连接由 MCP 客户端发起。 [ourpepa npm 包管理](https://www.npmjs.com/settings/ourpepa/packages)
