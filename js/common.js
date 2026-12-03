(() => {
  "use strict";
  const base = document.body.dataset.base;
  const page = document.body.dataset.page;
  const icons = {
    paper: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
    code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/>',
    dataset: '<ellipse cx="12" cy="5.7" rx="8" ry="3.2"/><path d="M4 5.7v6.2c0 4.3 16 4.3 16 0V5.7M4 12v6.1c0 4.3 16 4.3 16 0V12"/>',
    leaderboard: '<path d="M3 20h18M5 17v-5h3v5m3 0V4h3v13m3 0V8h3v9"/>',
    tasks: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    search: '<circle cx="10.3" cy="10.3" r="6.6"/><path d="m15.4 15.4 5.3 5.3"/>',
    arrow: '<path d="M3.5 12h16m-6-6 6 6-6 6"/>',
    up: '<path d="M12 20V4m-6 6 6-6 6 6"/>',
    diagonal: '<path d="M6 18 18 6M7.5 6H18v10.5"/>',
    close: '<path d="m5.5 5.5 13 13m0-13-13 13"/>',
    menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
    quote: '<path d="M4 7h6v6H5c0 2.2 1 3.6 3.5 4.5M14 7h6v6h-5c0 2.2 1 3.6 3.5 4.5"/>'
  };

  function icon(name) {
    return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  }

  function siteHref(href) {
    if (location.protocol === "file:" || /^(?:[a-z]+:|\/\/)/i.test(href)) return href;
    return href.replace(/(^|\/)index\.html(?=[?#]|$)/, (_, prefix) => prefix || "./");
  }

  const home = base + "index.html";
  const section = (id) => (page === "project" ? "" : home) + "#" + id;
  const brand = `<a class="brand" href="${home}" aria-label="CamAct project home"><img src="${base}assets/icons/camact.svg" width="40" height="38" alt=""><span>Cam<i>Act</i></span></a>`;
  const navLinks = [
    ["Abstract", section("abstract")], ["Benchmark", section("benchmark")],
    ["Leaderboard", base + "leaderboard/index.html", "leaderboard"],
    ["Tasks", base + "tasks/index.html", "tasks"], ["Cite", section("cite")]
  ];
  const header = document.querySelector(".site-header");
  header.innerHTML = `<div class="wrap header-inner">${brand}
    <button class="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false">${icon("menu")} Menu</button>
    <nav id="site-nav" aria-label="Main navigation">${navLinks.map(([label, url, target]) =>
      `<a href="${url}"${page === target ? ' aria-current="page"' : ""}${label === "Cite" ? ' class="cite-link"' : ""}>${label === "Cite" ? icon("quote") : ""}${label}</a>`).join("")}</nav></div>`;
  const toggle = header.querySelector(".nav-toggle");
  function setMenu(open) {
    header.toggleAttribute("data-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () => setMenu(!header.hasAttribute("data-open")));
  header.querySelector("nav").addEventListener("click", () => setMenu(false));
  document.addEventListener("click", (event) => {
    if (header.hasAttribute("data-open") && !header.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.hasAttribute("data-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  document.querySelector(".site-footer").innerHTML = `<div class="wrap footer-inner"><div class="footer-credit">${brand}
    <span>Built on personal albums from <a href="https://thaoshibe.github.io/camroll/page/project_page.html">CamRoll</a>. <a href="${base}assets/photos/CREDITS.txt">Image credits</a>.</span></div>
    <nav aria-label="Footer navigation"><a href="https://github.com/Hhankyangg/camact">GitHub</a>
    <a href="https://huggingface.co/datasets/Ryanjxy/CamAct-Benchmark">Hugging Face</a>
    <a class="back-top" href="#top">Back to top ${icon("up")}</a></nav></div>`;
  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href");
    if (href.includes("index.html")) link.setAttribute("href", siteHref(href));
  });
  document.querySelectorAll("[data-icon]").forEach(slot => { slot.innerHTML = icon(slot.dataset.icon); });

  function settingTabs(list, panel, labels, initial, onSelect) {
    const tabs = labels.map((label, index) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.id = list.id + "-" + index;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      tab.textContent = label;
      tab.addEventListener("click", () => select(label));
      list.append(tab);
      return tab;
    });
    function select(label) {
      tabs.forEach((tab, index) => {
        const selected = label === labels[index];
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (selected) panel.setAttribute("aria-labelledby", tab.id);
      });
      onSelect(label);
    }
    list.addEventListener("keydown", event => {
      const index = tabs.indexOf(event.target);
      if (index === -1) return;
      const next = { Home: 0, End: tabs.length - 1, ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      select(labels[next]);
    });
    select(initial);
    return select;
  }

  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    });
  });
  window.CamActUI = { siteHref, settingTabs, icon };
})();
