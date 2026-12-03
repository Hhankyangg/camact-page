(() => {
  "use strict";
  const records = window.CamActTasks;
  const benchmark = window.CamActBenchmark;
  const perPage = 12;
  const all = "All Tasks";
  const labels = [all, ...benchmark.settings.map(s => s.label)];
  const requested = new URLSearchParams(location.search).get("setting");
  let setting = labels.includes(requested) ? requested : all;
  let page = 1;
  const panel = document.getElementById("task-panel");
  const grid = document.getElementById("task-grid");
  const search = document.getElementById("search");
  const category = document.getElementById("category");
  const picker = document.getElementById("page-select");
  const previous = document.getElementById("previous");
  const next = document.getElementById("next");
  const reset = document.getElementById("clear-filters");
  const template = document.getElementById("task-card");
  const dialog = document.getElementById("request-dialog");
  document.getElementById("task-total").textContent = records.length;

  let group;
  for (const item of benchmark.categories) {
    if (!group || group.label !== item.group) {
      group = document.createElement("optgroup");
      group.label = item.group;
      category.append(group);
    }
    group.append(new Option(`${item.name} (${item.count})`, item.name));
  }
  function setTag(node, label) {
    node.textContent = label;
    node.dataset.setting = label;
  }
  function openRequest(task) {
    document.getElementById("detail-id").textContent = task.task_id;
    document.getElementById("request-title").textContent = task.category;
    setTag(document.getElementById("detail-setting"), task.interaction_type);
    document.getElementById("request-text").textContent = task.user_request;
    dialog.showModal();
  }
  function normalize(text) { return text.trim().toLowerCase().replace(/\s+/g, " "); }
  function render() {
    const query = normalize(search.value);
    const filtered = records.filter(task =>
      (setting === all || task.interaction_type === setting) &&
      (!category.value || task.category === category.value) &&
      (!query || normalize([task.task_id, task.category, task.user_request].join(" ")).includes(query))
    );
    const total = filtered.length;
    const pages = Math.max(1, Math.ceil(total / perPage));
    page = Math.min(Math.max(1, page), pages);
    const start = (page - 1) * perPage;
    const batch = filtered.slice(start, start + perPage);
    const cards = document.createDocumentFragment();
    for (const task of batch) {
      const card = template.content.firstElementChild.cloneNode(true);
      card.querySelector(".task-id").textContent = task.task_id;
      card.querySelector(".category-name").textContent = task.category;
      card.querySelector(".preview").textContent = task.user_request;
      setTag(card.querySelector(".setting-tag"), task.interaction_type);
      card.addEventListener("click", () => openRequest(task));
      cards.append(card);
    }
    grid.replaceChildren(cards);
    document.getElementById("task-count").textContent = total
      ? `Showing ${start + 1}–${start + batch.length} of ${total} ${total === 1 ? "task" : "tasks"}`
      : "0 tasks";
    reset.hidden = !query && !category.value && setting === all;
    document.getElementById("empty").hidden = total > 0;
    document.getElementById("pagination").hidden = pages < 2;
    if (picker.options.length !== pages) {
      picker.replaceChildren(...Array.from({ length: pages }, (_, i) => new Option(i + 1, i + 1)));
    }
    picker.value = String(page);
    document.getElementById("page-total").textContent = "of " + pages;
    previous.disabled = page === 1;
    next.disabled = page === pages;
  }
  function filter() { page = 1; render(); }
  const selectSetting = window.CamActUI.settingTabs(document.getElementById("task-tabs"), panel, labels, setting, selected => {
    setting = selected;
    filter();
  });
  search.addEventListener("input", filter);
  category.addEventListener("change", filter);
  function clearFilters() {
    search.value = category.value = "";
    selectSetting(all);
    search.focus();
  }
  reset.addEventListener("click", clearFilters);
  document.getElementById("empty-reset").addEventListener("click", clearFilters);
  function goToPage(number) {
    page = number;
    render();
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: "start", behavior: "instant" });
  }
  previous.addEventListener("click", () => goToPage(page - 1));
  next.addEventListener("click", () => goToPage(page + 1));
  picker.addEventListener("change", () => goToPage(Number(picker.value)));
})();
