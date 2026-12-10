const controls = document.querySelector("[data-controls]");
const query = document.querySelector("#tool-query");
const category = document.querySelector("#tool-category");
const count = document.querySelector("#tool-count");
const empty = document.querySelector("#tools-empty");
const groups = [...document.querySelectorAll("[data-tool-group]")].map((element) => ({
  element,
  entries: [...element.querySelectorAll("[data-tool]")].map((tool) => ({
    tool,
    searchable: tool.textContent.toLowerCase().replaceAll(/\s+/g, " "),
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

query.addEventListener("input", updateResults);
category.addEventListener("change", updateResults);
controls.hidden = false;
updateResults();
