(() => {
  "use strict";
  const stats = window.CamActBenchmark;
  const { siteHref } = window.CamActUI;
  document.querySelectorAll("[data-stat]").forEach(node => {
    node.textContent = stats[node.dataset.stat].toLocaleString("en-US");
  });

  const settings = document.getElementById("settings-list");
  for (const { label, count } of stats.settings) {
    const link = document.createElement("a");
    link.className = "setting-item";
    link.href = siteHref("tasks/index.html?setting=" + encodeURIComponent(label));
    const total = document.createElement("small");
    total.textContent = count + " tasks";
    link.append(label + " ", total);
    settings.append(link);
  }

  const { paperURL, bibtex } = window.CamActPublication;
  if (paperURL) {
    const paper = document.getElementById("paper-link");
    paper.href = paperURL;
    paper.removeAttribute("aria-disabled");
    paper.querySelector("small").remove();
  }
  if (bibtex) {
    const pre = document.getElementById("bibtex");
    const copy = document.getElementById("copy-citation");
    pre.textContent = bibtex;
    pre.hidden = copy.hidden = false;
    document.getElementById("cite-status").hidden = true;
    copy.addEventListener("click", async () => {
      const status = document.getElementById("copy-status");
      try {
        await navigator.clipboard.writeText(bibtex);
        status.textContent = "Copied.";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(pre);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = document.execCommand("copy") ? "Copied." : "Citation selected for copying.";
      }
    });
  }
})();
