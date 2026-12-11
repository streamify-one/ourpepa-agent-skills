#!/usr/bin/env node

const [arg, ...remaining] = process.argv.slice(2);
const usage = [
  "Usage: pepa-mcp [cn|global]",
  "",
  "  (no args)  Output the unified Pepa MCP endpoint (auto-routes CN & GLOBAL during use)",
  "  cn         Output the fixed China (CN) endpoint",
  "  global     Output the fixed Global (GLOBAL) endpoint",
].join("\n");

if (arg === "--help" || arg === "-h") {
  console.log(usage);
} else if (remaining.length || (arg !== undefined && !["auto", "all", "cn", "global"].includes(arg))) {
  console.error(usage);
  process.exitCode = 1;
} else {
  const base = "https://ourpepa.com/api/mcp/customer/v1";
  const url = arg === "cn" || arg === "global" ? `${base}/${arg}` : base;
  console.log(JSON.stringify({ mcpServers: { pepa: { url } } }, null, 2));
}
