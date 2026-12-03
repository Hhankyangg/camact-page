(() => {
  "use strict";
  const d3 = window.D3Chart;
  const { methods } = window.CamActResults;
  const { tasks } = window.CamActBenchmark;
  const container = document.getElementById("efficiency-plot");
  const key = document.getElementById("efficiency-key");
  const title = document.getElementById("efficiency-title").textContent;
  const subtitle = "Overall · Average input and output tokens per task across " + tasks.toLocaleString("en-US") + " tasks. Upper left is better.";
  document.getElementById("efficiency-description").textContent = subtitle;

  const palette = ["#826399", "#547796", "#b07836", "#2a827d", "#ba693e", "#5268a2", "#985773", "#ac5547", "#698745"];
  const points = methods.filter(m => Number.isFinite(m.tokensM) && Number.isFinite(m.pass.Overall)).map((method, i) => ({
    name: method.name, pass: method.pass.Overall, tokens: method.tokensM * 1e6 / tasks,
    color: method.ours ? "#2e5947" : palette[i % palette.length], ours: method.ours, number: i + 1
  }));
  if (tasks <= 0 || !points.length) {
    container.textContent = "No methods have both an overall pass rate and reported token usage.";
    return;
  }
  const compactNumber = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 });
  const measure = document.createElement("canvas").getContext("2d");
  const font = "Arial, Helvetica, sans-serif";
  const ink = "#2c3930";
  const muted = "#566459";

  function summary(p) {
    return p.name + " · " + p.pass.toFixed(2) + "% pass rate · ≈" + Math.round(p.tokens).toLocaleString("en-US") + " tokens per task";
  }

  // Try nearby labels on either side of each mark, reserving space for all marks first.
  function positionLabels(marks, plot, compact) {
    const occupied = marks.map(p => ({ x: p.x - 7, y: p.y - 7, w: 14, h: 14 }));
    occupied.push({ x: plot.left + 4, y: plot.top + 2, w: 63, h: 20 });
    const size = compact ? 12 : 15;
    return marks.map(p => {
      const label = compact ? String(p.number) : p.name;
      measure.font = (p.ours || compact ? "600 " : "") + size + "px Arial";
      const width = Math.ceil(measure.measureText(label).width);
      const rightFirst = p.x + 15 + width < plot.right;
      const closeAbove = marks.some(other => other !== p && other.y < p.y && p.y - other.y < 18 && Math.abs(other.x - p.x) < 16);
      let chosen;
      let leastOverlap = Infinity;
      for (const offset of [-12, 13, -28, 29, -43, 44, -60, 60]) {
        const dy = closeAbove ? -offset : offset;
        for (const right of [rightFirst, !rightFirst]) {
          const x = Math.max(plot.left + 3, Math.min(plot.right - width - 3, right ? p.x + 12 : p.x - 12 - width));
          const y = Math.max(plot.top + size / 2 + 3, Math.min(plot.bottom - size / 2 - 3, p.y + dy));
          const box = { x: x - 3, y: y - size / 2 - 2, w: width + 6, h: size + 4 };
          let overlap = 0;
          for (const b of occupied) {
            overlap += Math.max(0, Math.min(box.x + box.w, b.x + b.w) - Math.max(box.x, b.x))
              * Math.max(0, Math.min(box.y + box.h, b.y + b.h) - Math.max(box.y, b.y));
          }
          if (overlap < leastOverlap) {
            chosen = { x, y, box, join: Math.max(x, Math.min(x + width, p.x)) };
            leastOverlap = overlap;
          }
          if (!overlap) break;
        }
        if (!leastOverlap) break;
      }
      occupied.push(chosen.box);
      return { ...p, label, labelX: chosen.x, labelY: chosen.y, joinX: chosen.join };
    });
  }

  function drawPlot(width, compact) {
    const height = compact ? 315 : Math.round(Math.max(345, Math.min(490, width * .43)));
    const plot = { left: compact ? 53 : 75, right: width - (compact ? 13 : 22), top: 14, bottom: height - (compact ? 57 : 62) };
    const xMax = Math.max(1, ...points.map(p => p.tokens));
    const yMax = Math.min(100, Math.max(20, Math.ceil((Math.max(...points.map(p => p.pass)) + 5) / 10) * 10));
    const x = d3.scaleLinear().domain([0, xMax * 1.055]).nice(compact ? 4 : 8).range([plot.left, plot.right]);
    const y = d3.scaleLinear().domain([0, yMax]).range([plot.bottom, plot.top]);
    const xTicks = x.ticks(compact ? (width < 330 ? 3 : 4) : Math.max(4, Math.floor(width / 125)));
    const yTicks = y.ticks(4);
    const svg = d3.create("svg").attr("xmlns", "http://www.w3.org/2000/svg").attr("viewBox", [0, 0, width, height].join(" "))
      .attr("width", width).attr("height", height).attr("font-family", font).attr("role", "img")
      .attr("aria-labelledby", "efficiency-chart-title efficiency-chart-desc");
    svg.append("title").attr("id", "efficiency-chart-title").text(title);
    svg.append("desc").attr("id", "efficiency-chart-desc").text(subtitle + " " + points.map(summary).join(". "));
    const wash = svg.append("defs").append("radialGradient").attr("id", "efficiency-wash").attr("cx", 0).attr("cy", 0).attr("r", "91%");
    wash.append("stop").attr("stop-color", "#e7f3e8");
    wash.append("stop").attr("offset", "100%").attr("stop-color", "#fffefa");
    svg.append("rect").attr("x", plot.left).attr("y", plot.top).attr("width", plot.right - plot.left)
      .attr("height", plot.bottom - plot.top).attr("fill", "url(#efficiency-wash)");

    const grid = svg.append("g").attr("stroke", "#d8dfd5").attr("stroke-dasharray", "3 5").attr("aria-hidden", "true");
    grid.selectAll(".vertical").data(xTicks).join("line").attr("x1", x).attr("x2", x).attr("y1", plot.top).attr("y2", plot.bottom);
    grid.selectAll(".horizontal").data(yTicks).join("line").attr("y1", y).attr("y2", y).attr("x1", plot.left).attr("x2", plot.right);
    const axes = svg.append("g").attr("color", muted);
    axes.append("g").attr("transform", "translate(0," + plot.bottom + ")")
      .call(d3.axisBottom(x).tickValues(xTicks).tickSize(0).tickPadding(10).tickFormat(v => compactNumber.format(v)));
    axes.append("g").attr("transform", "translate(" + plot.left + ",0)")
      .call(d3.axisLeft(y).tickValues(yTicks).tickSize(0).tickPadding(8).tickFormat(v => v + "%"));
    axes.selectAll(".domain").attr("stroke", "#aeb9ae");
    axes.selectAll("text").attr("font-family", font).attr("font-size", compact ? 11 : 13);
    const axisTitles = svg.append("g").attr("font-size", compact ? 12 : 15).attr("fill", muted).attr("text-anchor", "middle");
    axisTitles.append("text").attr("x", (plot.left + plot.right) / 2).attr("y", height - 10)
      .text(compact ? "Average tokens per task" : "Average tokens per task (input + output)");
    axisTitles.append("text").attr("transform", "translate(" + (compact ? 13 : 16) + "," + ((plot.top + plot.bottom) / 2) + ") rotate(-90)")
      .text("Overall pass rate (%)");
    svg.append("text").attr("x", plot.left + 9).attr("y", plot.top + 16).attr("fill", "#53785c")
      .attr("font-size", 12).attr("font-weight", 600).text("↖ Better");

    const marks = positionLabels(points.map(p => ({ ...p, x: x(p.tokens), y: y(p.pass) })), plot, compact);
    svg.append("g").attr("stroke", "#adb9aa").attr("stroke-width", .95).selectAll("line").data(marks).join("line")
      .attr("x1", p => p.x).attr("y1", p => p.y).attr("x2", p => p.joinX).attr("y2", p => p.labelY);
    const groups = svg.append("g").selectAll("g").data(marks).join("g").attr("class", "method-point").attr("data-method", p => p.name);
    groups.append("title").text(summary);
    groups.filter(p => p.ours).append("circle").attr("cx", p => p.x).attr("cy", p => p.y)
      .attr("r", 8).attr("fill", "white").attr("stroke", p => p.color).attr("stroke-width", 1.1);
    groups.append("circle").attr("cx", p => p.x).attr("cy", p => p.y).attr("r", p => p.ours ? 5.4 : 4.7)
      .attr("fill", p => p.color).attr("stroke", "white").attr("stroke-width", 1.2);
    groups.append("text").attr("x", p => p.labelX).attr("y", p => p.labelY).attr("dy", ".34em")
      .attr("font-size", compact ? 12 : 15).attr("font-weight", p => p.ours || compact ? 600 : 400)
      .attr("fill", p => p.ours ? p.color : ink).text(p => p.label);
    return svg.node();
  }

  const keyItems = d3.select(key).selectAll("li").data(points).join("li");
  keyItems.append("span").attr("class", "key-index").style("color", p => p.color).text(p => p.number);
  keyItems.append("span").text(p => p.name);
  let lastWidth = 0;
  function resize() {
    const width = container.clientWidth;
    if (!width || width === lastWidth) return;
    lastWidth = width;
    const compact = width < 620;
    container.replaceChildren(drawPlot(width, compact));
    key.hidden = !compact;
  }
  new ResizeObserver(resize).observe(container);
  resize();
})();
