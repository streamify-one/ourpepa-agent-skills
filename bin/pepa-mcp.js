#!/usr/bin/env node

const [market, ...remaining] = process.argv.slice(2);
const usage = "Usage: pepa-mcp <cn|global>";
if (market === "--help" || market === "-h") {
  console.log(usage);
} else if (remaining.length || !["cn", "global"].includes(market)) {
  console.error(usage);
  process.exitCode = 1;
} else {
  const url = "https://ourpepa.com/api/mcp/customer/v1/" + market;
  console.log(JSON.stringify({ mcpServers: { pepa: { url } } }, null, 2));
}
