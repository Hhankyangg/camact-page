(() => {
  "use strict";
  const { methods, model } = window.CamActResults;
  const { settings, tasks } = window.CamActBenchmark;
  const counts = new Map([["Overall", tasks], ...settings.map(item => [item.label, item.count])]);
  const panel = document.getElementById("scores-panel");
  panel.innerHTML = `<table class="score-table">
    <caption class="sr-only" id="score-caption"></caption>
    <thead><tr>
      <th scope="col" class="rank" aria-label="Row number">No.</th>
      <th scope="col" class="method">Method</th>
      <th scope="col" class="pass" aria-sort="descending"><button type="button" data-sort="pass">Pass rate <span class="sort-arrow" aria-hidden="true">↓</span></button></th>
      <th scope="col" class="metric step-reward" data-overall><button type="button" data-sort="stepReward"><span>Step reward <small>/100</small></span> <span class="sort-arrow" aria-hidden="true">↕</span></button></th>
      <th scope="col" class="metric" data-overall><button type="button" data-sort="tokensM"><span>Tokens <small>(M)</small></span> <span class="sort-arrow" aria-hidden="true">↕</span></button></th>
      <th scope="col" class="metric" data-overall><button type="button" data-sort="requests">Requests <span class="sort-arrow" aria-hidden="true">↕</span></button></th>
    </tr></thead>
    <tbody id="rankings"></tbody>
  </table>`;
  const rankings = panel.querySelector("tbody");
  const template = document.createElement("template");
  template.innerHTML = `<tr>
    <td class="rank"></td>
    <th scope="row" class="method"><div class="method-info"><span class="logo-slot"></span><div><div class="method-name"></div><span class="method-family"></span></div></div></th>
    <td class="pass"><div class="pass-cell"><span class="bar-track" aria-hidden="true"><i></i></span><strong></strong></div></td>
    <td class="metric" data-label="Step reward /100" data-key="stepReward"></td>
    <td class="metric" data-label="Tokens (M)" data-key="tokensM"></td>
    <td class="metric" data-label="Requests" data-key="requests"></td>
  </tr>`;
  const sortButtons = [...panel.querySelectorAll("button[data-sort]")];
  const metricNames = { pass: "Pass rate", stepReward: "Step reward", tokensM: "Tokens", requests: "Requests" };
  let setting = "Overall";
  let sortKey = "pass";
  let ascending = false;
  document.getElementById("agent-model").textContent = model;

  function defaultAscending(key) {
    return key === "tokensM" || key === "requests";
  }
  function metric(method) {
    return sortKey === "pass" ? method.pass[setting] : method[sortKey];
  }
  function compare(a, b) {
    const left = metric(a);
    const right = metric(b);
    if (left == null || right == null) return Number(left == null) - Number(right == null);
    return ascending ? left - right : right - left;
  }
  function render() {
    const overall = setting === "Overall";
    const rows = document.createDocumentFragment();
    [...methods].sort(compare).forEach((method, index) => {
      const row = template.content.firstElementChild.cloneNode(true);
      const score = method.pass[setting];
      row.querySelector(".rank").textContent = index + 1;
      row.classList.toggle("ours", Boolean(method.ours));
      row.querySelector(".method-name").textContent = method.name;
      row.querySelector(".method-family").textContent = method.family;
      if (method.logo) {
        const img = document.createElement("img");
        img.src = document.body.dataset.base + "assets/logos/" + method.logo;
        img.alt = "";
        if (method.logoTitle) img.title = method.logoTitle;
        row.querySelector(".logo-slot").append(img);
      }
      const pass = row.querySelector(".pass-cell");
      pass.querySelector("strong").textContent = score == null ? "—" : score.toFixed(2) + "%";
      pass.querySelector(".bar-track").hidden = score == null;
      pass.querySelector("i").style.width = (score ?? 0) + "%";
      for (const cell of row.querySelectorAll("[data-key]")) {
        if (!overall) { cell.remove(); continue; }
        const key = cell.dataset.key;
        const value = method[key];
        cell.textContent = value == null ? "—" : key === "requests" ? value.toLocaleString("en-US") : value.toFixed(2);
      }
      rows.append(row);
    });
    panel.classList.toggle("by-setting", !overall);
    for (const cell of panel.querySelectorAll("thead [data-overall]")) cell.hidden = !overall;
    for (const button of sortButtons) {
      const key = button.dataset.sort;
      const active = key === sortKey;
      const th = button.closest("th");
      if (active) th.setAttribute("aria-sort", ascending ? "ascending" : "descending");
      else th.removeAttribute("aria-sort");
      button.querySelector(".sort-arrow").textContent = active ? (ascending ? "↑" : "↓") : "↕";
      const nextAscending = active ? !ascending : defaultAscending(key);
      button.title = "Sort by " + metricNames[key].toLowerCase() + (nextAscending ? ", lowest first" : ", highest first");
      button.setAttribute("aria-label", button.title);
    }
    rankings.replaceChildren(rows);
    document.getElementById("score-caption").textContent = setting + " results sorted by " + metricNames[sortKey].toLowerCase() + (ascending ? ", lowest first." : ", highest first.");
    document.getElementById("board-count").textContent = counts.get(setting) + " tasks · " + methods.length + " methods";
  }
  sortButtons.forEach(button => button.addEventListener("click", () => {
    const key = button.dataset.sort;
    ascending = sortKey === key ? !ascending : defaultAscending(key);
    sortKey = key;
    render();
  }));
  const tabs = document.getElementById("board-tabs");
  if (!tabs) {
    render();
    return;
  }
  window.CamActUI.settingTabs(tabs, panel, [...counts.keys()], "Overall", selected => {
    if (selected !== setting) {
      setting = selected;
      sortKey = "pass";
      ascending = false;
    }
    render();
  });
})();
