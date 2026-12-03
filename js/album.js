(() => {
  "use strict";
  const { groups } = window.CamActAlbum;
  const project = document.body.dataset.page === "project";
  const main = document.getElementById("main");
  const header = document.querySelector(".site-header");
  const intro = document.querySelector(project ? ".hero" : ".page-intro");
  const column = document.querySelector(project ? ".project-sections" : "main.wrap");
  const status = main.querySelector("#task-count");
  const reset = main.querySelector("#clear-filters");
  const picker = main.querySelector(".page-picker");
  const scene = document.createElement("div");
  scene.className = "album-scene";
  scene.setAttribute("aria-hidden", "true");
  scene.inert = true;
  main.prepend(scene);
  function layer(className) {
    const el = document.createElement("div");
    el.className = className;
    scene.append(el);
    return el;
  }
  const left = layer("album-margin album-left");
  const right = layer("album-margin album-right");
  const opening = layer("album-opening");

  // Distance from the page edge, height within one band, print width, resting angle.
  const wide = {
    height: 1008, margin: 425,
    left: [
      ["coast", 21, 7, 173, -7], ["flowers", 75, 6, 125, 7],
      ["guitar", 15, 28, 112, -4], ["wetland", 70, 27, 197, 5],
      ["abbey", 26, 48, 183, -6], ["pie", 83, 47, 123, 9],
      ["surf", 17, 69, 126, 5], ["harbor", 72, 66, 169, -4],
      ["foliage", 66, 82, 148, 6], ["lake", 25, 93, 183, -7],
      ["lanterns", 87, 96, 104, -4]
    ],
    right: [
      ["skyline", 79, 6, 120, -6], ["birds", 12, 8, 114, 8],
      ["market", 60, 23, 202, -5], ["succulent", 14, 36, 141, 6],
      ["bicycle", 76, 43, 165, 8], ["rocks", 19, 54, 155, -4],
      ["brunch", 81, 62, 142, -7], ["chicago", 31, 73, 159, 5],
      ["vineyard", 75, 84, 188, -4], ["pier", 16, 93, 112, -8],
      ["produce", 75, 96, 117, 7]
    ]
  };
  const laptop = {
    height: 829, margin: 193,
    left: [
      ["coast", 28, 8, 146, -7], ["wetland", 70, 25, 151, 5],
      ["guitar", 19, 41, 92, -6], ["pie", 76, 51, 120, 8],
      ["abbey", 32, 65, 145, -5], ["flowers", 77, 80, 100, 7],
      ["harbor", 34, 94, 147, -6]
    ],
    right: [
      ["skyline", 75, 7, 110, -7], ["market", 36, 22, 158, 6],
      ["succulent", 77, 38, 120, -5], ["pier", 19, 52, 94, 8],
      ["bicycle", 71, 64, 142, -6], ["rocks", 21, 78, 117, 5],
      ["vineyard", 66, 93, 153, -4]
    ]
  };
  const compact = {
    height: 729, margin: 112,
    left: [
      ["coast", 44, 10, 107, -7], ["wetland", 70, 29, 118, 5],
      ["guitar", 36, 52, 85, -6], ["abbey", 61, 72, 121, 7],
      ["pie", 39, 94, 100, -5]
    ],
    right: [
      ["market", 48, 11, 113, 6], ["skyline", 70, 33, 90, -8],
      ["bicycle", 51, 54, 117, -5], ["pier", 35, 76, 83, 6],
      ["vineyard", 72, 91, 110, -4]
    ]
  };
  const mounted = new Map();
  const order = Object.keys(groups);
  const active = new Set();
  const rises = [-.17, -.22, .07, -.14];
  const desktop = matchMedia("(min-width: 741px)");

  function textRects(element) {
    const nodes = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const range = document.createRange(), rects = [];
    while (nodes.nextNode()) {
      if (!nodes.currentNode.textContent.trim()) continue;
      range.selectNodeContents(nodes.currentNode);
      rects.push(...range.getClientRects());
    }
    return rects;
  }

  function dimensions(group, size, marginPrint) {
    const aspect = marginPrint && size < 72 && group.crop > 1.05 ? group.crop * .76 : group.crop;
    const border = Math.max(2, Math.min(5, size * .031));
    const letter = Math.max(size < 66 ? 10 : 11.5, Math.min(17, size * .105));
    const dateSize = Math.max(9, Math.min(11, size * .075));
    const wraps = marginPrint && size < 59;
    const caption = group.field === "datetaken"
      ? dateSize * (wraps ? 2.91 : 1.81) : letter * (wraps ? 2.40 : 1.34);
    return { aspect, border, letter, dateSize, height: (size - 2 * border) / aspect + 2 * border + caption };
  }

  // Bounds around the anchor, including each turned rear sheet and the whole
  // CSS drift envelope. Layout uses these once, independently of animation time.
  function bounds(name, size, tilt, fan, marginPrint = true) {
    const group = groups[name];
    const index = order.indexOf(name);
    const h = dimensions(group, size, marginPrint).height;
    const radians = Math.PI / 180;
    const cos = Math.cos(tilt * radians), sin = Math.sin(tilt * radians);
    const drift = Math.min(1, size / 115) * Math.hypot(3 + index % 5, 5 + index % 6)
      + Math.hypot(size, h) * (.55 + index % 5 * .17) * radians;
    const reach = 1 + (desktop.matches ? drift : 0);
    const box = { left: 0, right: 0, top: 0, bottom: 0 };
    function paper(cx, cy, w, height, angle) {
      const x = cx * cos - cy * sin, y = cx * sin + cy * cos;
      const a = (tilt + angle) * radians;
      const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
      const rx = (w * c + height * s) / 2 + reach;
      const ry = (w * s + height * c) / 2 + reach;
      box.left = Math.max(box.left, rx - x);
      box.right = Math.max(box.right, rx + x);
      box.top = Math.max(box.top, ry - y);
      box.bottom = Math.max(box.bottom, ry + y);
    }
    paper(0, 0, size, h, 0);
    if (group.photos.length > 1) paper((.005 + .24 * fan) * size, (rises[index % 4] - .03) * h, size * .87, h * .94, 11 * fan);
    if (group.photos.length > 2) paper((-.01 - .20 * fan) * size, .015 * h, size * .82, h * .87, -10 * fan);
    return box;
  }

  function place(name, parent, x, y, size, tilt, fan, key = name, band = 0) {
    const group = groups[name];
    const index = order.indexOf(name);
    let unit = mounted.get(key);
    if (!unit) {
      unit = document.createElement("div");
      unit.className = "album-unit";
      unit.dataset.group = name;
      const pile = document.createElement("div");
      pile.className = "album-float";
      group.photos.forEach((photo, i) => {
        const paper = document.createElement("div");
        paper.className = "album-paper " + (i ? "album-back" : "album-front");
        const img = new Image(photo.width, photo.height);
        img.alt = "";
        img.decoding = "async";
        img.draggable = false;
        img.src = document.body.dataset.base + photo.src;
        paper.append(img);
        if (!i) {
          const note = document.createElement("span");
          note.className = "album-note";
          note.dataset.field = group.field;
          note.textContent = group.label;
          paper.append(note);
        }
        pile.prepend(paper);
      });
      unit.append(pile);
      parent.append(unit);
      mounted.set(key, unit);
    }
    active.add(key);
    const period = 23 + (index * 7 + band * 3) % 16;
    const amplitude = Math.min(1, size / 115);
    const marginPrint = parent === left || parent === right;
    unit.toggleAttribute("data-small", marginPrint && size < 59);
    const { aspect, border, letter, dateSize } = dimensions(group, size, marginPrint);
    const props = {
      x: x + "px", y: y + "px", size: size + "px", tilt: tilt + "deg", fan,
      aspect, border: border + "px", letter: letter + "px", "date-size": dateSize + "px",
      rise: rises[index % 4] * 100 + "%",
      dx: ((index % 2 ? 1 : -1) * (3 + index % 5) * amplitude) + "px",
      dy: ((5 + index % 6) * amplitude) + "px", turn: (.55 + index % 5 * .17) + "deg",
      period: period + "s", phase: -((index * 11 + band * 9) % period + 2) + "s"
    };
    for (const [prop, value] of Object.entries(props)) {
      if (unit.style.getPropertyValue("--" + prop) !== String(value)) unit.style.setProperty("--" + prop, value);
    }
  }

  function arrangeMargins(layout, margin, pitch, height, slim) {
    const scale = Math.min(1.13, pitch / layout.height, Math.sqrt(margin / layout.margin));
    const sides = [layout.left, layout.right].map((seats, i) => {
      if (slim) return [...seats, i ? ["chicago", 43, 65, 85, -7] : ["flowers", 64, 40, 75, 8]].sort((a, b) => a[2] - b[2]);
      return seats;
    });
    const firstBand = sides.flat().sort((a, b) => a[2] - b[2]).map(seat => seat[0]);
    const sequence = firstBand.slice();
    const remaining = order.filter(name => !firstBand.includes(name));
    remaining.forEach((name, i) => {
      const at = Math.floor((i + .5) * firstBand.length / remaining.length);
      sequence.splice(at + i, 0, name);
    });
    for (const [i, seats] of sides.entries()) {
      const isLeft = i === 0;
      const side = isLeft ? left : right;
      const placed = [];
      for (let band = 0; band < Math.ceil(height / pitch); band++) {
        seats.forEach(([first, depth, level, nominal, tilt], slot) => {
          const name = band ? sequence[(firstBand.indexOf(first) + (band - 1) * firstBand.length) % sequence.length] : first;
          const variation = (band * 5 + slot * 3 + (isLeft ? 0 : 4)) % 11 - 5;
          if (band) {
            depth = (band % 3 === 1 ? 100 - depth : depth) + variation * 1.7;
            level += variation * .47;
            tilt = (band % 2 ? -tilt : tilt) + variation * .45;
          }
          const direction = isLeft ? 1 : -1;
          const fan = (depth < 40 && margin > 110 ? direction : -direction) * (margin < 80 ? .65 : 1);
          const lane = layout === wide;
          const fraction = (isLeft ? depth : 100 - depth) / 100;
          const start = lane && fraction > .5 ? margin * .49 : 0;
          const end = lane && fraction <= .5 ? margin * .49 : margin;
          // A narrow outside edge may crop a rear corner. Reserve the inside
          // edge for reading, and keep the face and caption in the viewport.
          const edge = Math.max(0, Math.min(8, (margin - 80) * .025));
          const outerLeft = isLeft && !start ? edge : 0;
          const outerRight = !isLeft && end === margin ? edge : 0;
          const room = end - start + outerLeft + outerRight - 4;
          const shape = Math.sqrt(groups[name].crop / groups[first].crop);
          let size = Math.min(nominal * scale * (band ? 1 + variation * .024 : 1) * shape,
            (pitch / seats.length * (lane ? 1.84 : 1.03) - 18) * groups[name].crop, margin * .93);
          let box = bounds(name, size, tilt, fan);
          if (box.left + box.right > room) {
            size *= room / (box.left + box.right);
            box = bounds(name, size, tilt, fan);
          }
          const x = Math.max(start + box.left - outerLeft + 1, Math.min(margin * fraction, end - box.right + outerRight - 1));
          const x1 = x - box.left, x2 = x + box.right;
          const target = pitch * (band + level / 100);
          if (target - box.top > height - 12) return;
          // Where footprints occupy the same strip, leave room for the drift
          // of both piles. Adjacent outer corners can still brush one another.
          let above = box.top + 4;
          for (const prev of placed) {
            if (Math.min(x2, prev.x2) - Math.max(x1, prev.x1) > Math.min(12, size * .1)) {
              above = Math.max(above, prev.bottom + box.top - 5);
            }
          }
          const y = Math.max(above, Math.min(target, height - box.bottom - 12));
          if (y + box.bottom > height - 11) return;
          const key = (isLeft ? "l" : "r") + band + "-" + name;
          place(name, side, x, y, size, tilt, fan, key, band);
          placed.push({ key, x1, x2, y, bottom: y + box.bottom });
        });
      }
      const last = placed.reduce((tail, p) => !tail || p.bottom > tail.bottom ? p : tail, null);
      if (last && height - last.bottom > 56) {
        const shift = Math.min(pitch * .065, height - last.bottom - (isLeft ? 24 : 32));
        mounted.get(last.key).style.setProperty("--y", last.y + shift + "px");
      }
    }
  }

  let lastDimensions = "";
  function arrange() {
    const width = document.documentElement.clientWidth;
    const top = header.getBoundingClientRect().height;
    const height = document.documentElement.clientHeight - top;
    const introRect = intro.getBoundingClientRect();
    const mainRect = main.getBoundingClientRect();
    const h = introRect.height;
    const gutter = column.getBoundingClientRect().left;
    const margin = Math.max(0, gutter - (gutter < 90 ? 4 : 12));
    const viewport = window.innerWidth;
    const slim = viewport >= 1024 && viewport < 1350 && margin < 75;
    const narrow = !desktop.matches || margin < 55;
    const signature = [width, viewport, height, h, mainRect.height, mainRect.left, gutter,
      narrow && status?.offsetWidth, narrow && reset?.offsetWidth, narrow && picker?.offsetWidth].join("/");
    if (signature === lastDimensions) return;
    lastDimensions = signature;
    active.clear();
    main.toggleAttribute("data-narrow-album", narrow);
    scene.style.setProperty("--album-bleed", -mainRect.left + "px");
    scene.style.setProperty("--album-margin", margin + "px");
    scene.style.setProperty("--opening-height", h + "px");
    if (project) {
      column.style.setProperty("--grain-x", -gutter + "px");
      column.style.setProperty("--grain-y", -h + "px");
    }
    if (!narrow) {
      const layout = viewport >= 1660 ? wide : viewport >= 1350 ? laptop : compact;
      const pitch = Math.max(layout.height * .72, Math.min(layout.height * 1.18, height));
      arrangeMargins(layout, margin, pitch, mainRect.height, slim);
    }
    const openingBounds = [];
    function openingPrint(name, x, y, size, tilt, fan) {
      const box = bounds(name, size, tilt, fan, false);
      x = Math.max(box.left + 1, Math.min(x, width - box.right - 1));
      y = Math.max(box.top + 2, Math.min(y, h - box.bottom - 3));
      place(name, opening, x, y, size, tilt, fan);
      openingBounds.push({ left: x - box.left, right: x + box.right,
        top: introRect.top + y - box.top, bottom: introRect.top + y + box.bottom });
    }
    // In narrow layouts only use measured gaps. Coordinates here are relative
    // to the viewport until the selected spot is converted back to the document.
    function inSpace(name, parent, x, top, bottom, size, tilt, fan, obstacles, fromBottom = false) {
      const box = bounds(name, size, tilt, fan, false);
      x = Math.max(box.left + 2, Math.min(x, width - box.right - 2));
      const first = top + box.top + 2, last = bottom - box.bottom - 2;
      for (let step = 0; step <= last - first; step += 6) {
        const y = fromBottom ? last - step : first + step;
        if (obstacles.every(r => r.left >= x + box.right + 2 || r.right <= x - box.left - 2 ||
            r.top >= y + box.bottom + 2 || r.bottom <= y - box.top - 2)) {
          place(name, parent, x, y - mainRect.top, size, tilt, fan, "space-" + name);
          return;
        }
      }
    }
    const ink = textRects(intro);
    if (viewport <= 740) {
      if (project) {
        for (const [name, size, tilt, fan] of [
          ["village", width < 415 ? 43 : 56, -9, -1], ["desert", width < 380 ? 44 : 50, 8, 1]
        ]) {
          inSpace(name, opening, fan < 0 ? 0 : width, introRect.top, introRect.bottom, size, tilt, fan, ink);
        }
      } else {
        const deck = intro.querySelector(".page-deck").getBoundingClientRect();
        inSpace("village", opening, width - gutter - 34, introRect.top, deck.top - 4, 62, 7, 1, ink, true);
      }
    } else if (project) {
      for (const [name, onLeft, level, nominal, tilt] of [
        ["village", true, .16, 160, 6], ["desert", true, .74, 126, -6],
        ["basilica", false, .53, 116, 7], ["snow", false, .87, 122, -7]
      ]) {
        const y = h * level;
        const fan = onLeft ? -1 : 1;
        for (let size = nominal; size >= 48; size -= 6) {
          const box = bounds(name, size, tilt, fan, false);
          const fittedY = Math.max(box.top + 2, Math.min(y, h - box.bottom - 3));
          const band = ink.filter(r => r.bottom > introRect.top + fittedY - box.top - 6 && r.top < introRect.top + fittedY + box.bottom + 6);
          const stop = Math.min(width * .39, ...band.map(r => onLeft ? r.left : width - r.right)) - 14;
          if (box.left + box.right > stop - margin + 6) continue;
          const d = Math.min(stop - (onLeft ? box.right : box.left), (margin + stop) / 2);
          openingPrint(name, onLeft ? d : width - d, fittedY, size, tilt, fan);
          break;
        }
      }
    } else {
      const titleRange = document.createRange();
      titleRange.selectNodeContents(intro.querySelector("h1"));
      const title = titleRange.getBoundingClientRect();
      const deck = intro.querySelector(".page-deck").getBoundingClientRect();
      const link = intro.querySelector(".text-link").getBoundingClientRect();
      const gap = link.left - title.right;
      const cap = title.top - introRect.top;
      if (!slim && cap > 55) {
        openingPrint("snow", gutter + 81, cap * .18 + 4, Math.min(80, cap * .82), -5, -1);
        openingPrint("desert", width - gutter - 53, cap * .47, Math.min(114, cap * 1.12), 7, 1);
      }
      if (gap > 150) {
        let size = Math.min(158, (gap - 34) * .43, h * .55);
        const space = deck.top - introRect.top - 16;
        const full = bounds("village", size, -6, -1, false);
        size *= Math.min(1, space / (full.top + full.bottom));
        const box = bounds("village", size, -6, -1, false);
        const x = title.right + Math.max(gap * .37, size * .90 + 18);
        const y = Math.min(h * .32, space - box.bottom + 5);
        openingPrint("village", x, y, size, -6, -1);
        const lowerGap = link.left - Math.max(title.right, deck.right) - 36;
        const small = Math.min(102, lowerGap / 1.9, h * .34);
        if (small >= 60) {
          openingPrint("basilica", link.left - small * .90 - 18, h * .62, small, 7, 1);
        }
      }
    }
    if (narrow && project) {
      const prints = { abstract: ["flowers", 57], benchmark: ["coast", 64], method: ["rocks", 61],
        results: ["snow", 53], cite: ["lanterns", 59] };
      for (const [i, heading] of [...column.querySelectorAll(".section-title")].entries()) {
        const print = prints[heading.parentElement.id];
        if (!print) continue;
        const previous = heading.parentElement.previousElementSibling || intro.querySelector(".resources");
        const next = heading.nextElementSibling.getBoundingClientRect();
        inSpace(print[0], scene, width - gutter - 42 - i % 3 * 12, previous.getBoundingClientRect().bottom + 2,
          next.top - 3, print[1], i % 2 ? -6 : 7, 1, [...textRects(heading), ...openingBounds], true);
      }
    } else if (narrow && status) {
      const row = status.parentElement.getBoundingClientRect();
      const obstacles = [status, reset].filter(e => !e.hidden).map(e => e.getBoundingClientRect());
      inSpace("snow", scene, row.right - (reset.hidden ? 34 : reset.offsetWidth + 34),
        row.top, row.bottom, 36, 3, 1, obstacles);
      const empty = main.querySelector("#empty");
      if (!empty.hidden) {
        const r = empty.getBoundingClientRect();
        inSpace("coast", scene, r.right - 41, r.top + 4, r.bottom - 7, 56, -5, -1, textRects(empty), true);
      } else {
        const nav = main.querySelector(".pagination");
        if (!nav.hidden) {
          const r = nav.getBoundingClientRect();
          const buttons = [...nav.children].map(e => e.getBoundingClientRect());
          const x = (buttons[1].right + buttons[2].left) / 2;
          const size = Math.min(desktop.matches ? 37 : 45, buttons[2].left - buttons[1].right - 9);
          if (size >= 26) inSpace("flowers", scene, x, r.top + 3, r.bottom - 4, size, -3, 1, buttons);
        }
      }
    } else if (narrow) {
      const notes = main.querySelector(".metric-notes");
      const r = notes.getBoundingClientRect();
      inSpace("rocks", scene, r.right - 33, r.top + 5, r.bottom - 6, 43, -5, -1, textRects(notes), true);
    }
    for (const [key, unit] of mounted) {
      if (!active.has(key)) { unit.remove(); mounted.delete(key); }
    }
  }
  document.fonts.ready.then(() => {
    arrange();
    let pending = false;
    const schedule = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; arrange(); });
    };
    const observer = new ResizeObserver(schedule);
    for (const el of new Set([main, header, intro, column, status, reset, picker].filter(Boolean))) observer.observe(el);
    window.addEventListener("resize", schedule);
  });
  const syncVisibility = () => scene.toggleAttribute("data-asleep", document.hidden);
  document.addEventListener("visibilitychange", syncVisibility);
  syncVisibility();
})();
