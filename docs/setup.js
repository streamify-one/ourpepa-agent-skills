const example = document.querySelector("#example");
const command = document.querySelector("#install");
const copyStatus = document.querySelector("#copy-status");

function updateMarket(market) {
  const base = "https://ourpepa.com/api/mcp/customer/v1";
  const fixed = market === "cn" || market === "global";
  const url = fixed ? `${base}/${market}` : base;
  example.textContent = JSON.stringify({ mcpServers: { pepa: { url } } }, null, 2);
  command.textContent = fixed
    ? `npx --yes --package=@ourpepa/agent-skills@0.2.0 pepa-mcp ${market}`
    : "npx --yes --package=@ourpepa/agent-skills@0.2.0 pepa-mcp";
}

for (const input of document.querySelectorAll('input[name="market"]')) {
  input.addEventListener("change", () => {
    if (input.checked) updateMarket(input.value);
  });
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.hidden = false;
  const defaultLabel = button.textContent;
  let resetLabel;
  button.addEventListener("click", async () => {
    const source = document.getElementById(button.dataset.copy);
    window.clearTimeout(resetLabel);
    try {
      await navigator.clipboard.writeText(source.textContent);
      button.textContent = "已复制";
      copyStatus.textContent = defaultLabel + "成功";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      button.textContent = "请手动复制";
      copyStatus.textContent = "内容已选中，请手动复制";
    }
    resetLabel = window.setTimeout(() => {
      button.textContent = defaultLabel;
      copyStatus.textContent = "";
    }, 1800);
  });
}
