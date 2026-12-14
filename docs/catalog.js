const controls = document.querySelector("[data-controls]");
const query = document.querySelector("#tool-query");
const category = document.querySelector("#tool-category");
const count = document.querySelector("#tool-count");
const empty = document.querySelector("#tools-empty");
const copyStatus = document.querySelector("#copy-status");
const groups = [...document.querySelectorAll("[data-tool-group]")].map((element) => ({
  element,
  entries: [...element.querySelectorAll("[data-tool]")].map((tool) => ({
    tool,
    searchable: [...tool.querySelectorAll("h3, .market-note, .tool-name, :scope > p, [data-example-text]")]
      .map((node) => node.textContent)
      .join(" ")
      .toLowerCase()
      .replaceAll(/\s+/g, " "),
  })),
}));
const total = groups.reduce((sum, group) => sum + group.entries.length, 0);

function updateResults() {
  const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let visibleCount = 0;
  for (const { element, entries } of groups) {
    const categoryMatches = !category.value || category.value === element.id;
    let groupMatches = false;

    for (const { tool, searchable } of entries) {
      const matches = categoryMatches && terms.every((term) => searchable.includes(term));
      tool.hidden = !matches;
      if (matches) visibleCount += 1;
      groupMatches ||= matches;
    }

    element.hidden = !groupMatches;
  }
  count.textContent = visibleCount === total
    ? "显示全部 " + total + " 个工具"
    : "找到 " + visibleCount + " 个工具";
  empty.hidden = visibleCount > 0;
}

for (const button of document.querySelectorAll("[data-copy-example]")) {
  button.hidden = false;
  const defaultLabel = button.textContent;
  let resetLabel;
  button.addEventListener("click", async () => {
    const source = button.closest(".tool-example")?.querySelector("[data-example-text]");
    if (!source) return;
    window.clearTimeout(resetLabel);
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      button.textContent = "已复制";
      if (copyStatus) copyStatus.textContent = "使用示例已复制";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      button.textContent = "请手动复制";
      if (copyStatus) copyStatus.textContent = "示例已选中，请手动复制";
    }
    resetLabel = window.setTimeout(() => {
      button.textContent = defaultLabel;
      if (copyStatus) copyStatus.textContent = "";
    }, 1800);
  });
}

query.addEventListener("input", updateResults);
category.addEventListener("change", updateResults);
controls.hidden = false;
updateResults();
