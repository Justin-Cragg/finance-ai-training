/* Interactive layouts: processMap, drillChart, sequence, layerZoom, chatReplay, chatBranches, briefCompare, filePeek, exercise, check.
 * Same contract as js/layouts.js. All sizes are canvas pixels (the deck scales the 1920x1080 canvas to the
 * screen), so pointer deltas are divided by W.scale before they move anything. Fields: references/content-schema.md */
(function () {
  const W = window.WORKSHOP;
  const g = window.gsap;
  const { esc, rich } = W;
  const two = (n) => String(n).padStart(2, "0");
  const RM = () => W.reducedMotion();
  const isActive = (el) => el.classList.contains("is-active");

  const head = (d, cls = "") =>
    d.eyebrow || d.heading || d.lede
      ? `<header class="shead ${cls}">
      ${d.eyebrow ? `<p class="eyebrow rv">${rich(d.eyebrow)}</p>` : ""}
      ${d.heading ? `<h2 class="h2 split">${rich(d.heading)}</h2>` : ""}
      ${d.lede ? `<p class="lede rv">${rich(d.lede)}</p>` : ""}
    </header>`
      : "";

  const KIND = {
    human: { icon: "user", label: "Person" },
    agent: { icon: "llm", label: "Agent" },
    system: { icon: "db", label: "System" },
    decision: { icon: "flow", label: "Decision" },
    control: { icon: "shield", label: "Control" },
    doc: { icon: "doc", label: "Document" }
  };
  const kindOf = (k) => KIND[k] || { icon: "spark", label: k || "" };

  /* ---------- shared: slide-over detail panel ---------- */
  const panelHTML = () => `
    <aside class="ipanel" aria-live="polite">
      <button class="ipanel__x" aria-label="Close detail">×</button>
      <div class="ipanel__body scrollable"></div>
    </aside>`;
  function panel(root) {
    const p = root.querySelector(".ipanel");
    const body = p.querySelector(".ipanel__body");
    let open = false;
    const api = {
      show(html) {
        body.innerHTML = html;
        body.scrollTop = 0;
        if (!open) {
          p.classList.add("is-open");
          if (!RM()) g.fromTo(p, { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: "power3.out" });
          else g.set(p, { autoAlpha: 1, x: 0 });
        } else if (!RM()) g.fromTo(body.children, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.03, ease: "power2.out" });
        open = true;
      },
      hide() {
        if (!open) return false;
        open = false;
        p.classList.remove("is-open");
        RM() ? g.set(p, { autoAlpha: 0 }) : g.to(p, { autoAlpha: 0, x: 40, duration: 0.35, ease: "power2.in" });
        return true;
      },
      get open() { return open; }
    };
    p.querySelector(".ipanel__x").onclick = (e) => { e.stopPropagation(); api.hide(); root.dispatchEvent(new CustomEvent("ipanel:close")); };
    g.set(p, { autoAlpha: 0 });
    return api;
  }
  /* Standard detail body: { kicker, title, meta: [[k, v]], body, points[], risk, code } */
  const detailHTML = (x = {}) => `
    ${x.kicker ? `<p class="ipanel__kicker">${rich(x.kicker)}</p>` : ""}
    <h3 class="ipanel__title">${rich(x.title || "")}</h3>
    ${x.meta && x.meta.length ? `<dl class="ipanel__meta">${x.meta.filter((m) => m && m[1]).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${rich(v)}</dd>`).join("")}</dl>` : ""}
    ${x.body ? `<p class="ipanel__text">${rich(x.body)}</p>` : ""}
    ${x.points && x.points.length ? `<ul class="ipanel__pts">${x.points.map((p) => `<li>${rich(p)}</li>`).join("")}</ul>` : ""}
    ${x.code ? `<pre class="ipanel__code">${esc(x.code)}</pre>` : ""}
    ${x.risk ? `<p class="ipanel__risk">${W.icon("shield")}<span>${rich(x.risk)}</span></p>` : ""}`;

  /* =====================================================================
   * processMap: steps along a zoomable, pannable canvas; → walks the process
   * ===================================================================== */
  const PM = { nodeW: 228, nodeH: 92, colW: 290, rowH: 150, pad: 56, laneLabel: 150 };

  W.layouts.processMap = {
    render(d) {
      const steps = d.steps || [];
      const lanes = d.lanes || [];
      const L = lanes.length ? PM.laneLabel : 0;
      const pos = steps.map((s, i) => ({
        x: L + PM.pad + (s.col != null ? s.col : i) * PM.colW,
        y: PM.pad + (s.lane || 0) * PM.rowH + (PM.rowH - PM.nodeH) / 2
      }));
      const cols = Math.max(...steps.map((s, i) => (s.col != null ? s.col : i)), 0) + 1;
      const rows = Math.max(lanes.length, ...steps.map((s) => (s.lane || 0) + 1), 1);
      const ww = L + PM.pad * 2 + (cols - 1) * PM.colW + PM.nodeW;
      const wh = PM.pad * 2 + rows * PM.rowH;
      const node = (s, i) => {
        const k = kindOf(s.kind);
        return `<button class="pm__node pm__node--${esc(s.kind || "step")}" data-i="${i}" style="left:${pos[i].x}px;top:${pos[i].y}px;width:${PM.nodeW}px;height:${PM.nodeH}px">
          <span class="pm__n">${two(i + 1)}</span>
          <span class="pm__ico">${s.logo ? W.logo(s.logo) : W.icon(s.icon || k.icon)}</span>
          <span class="pm__txt"><b>${rich(s.title)}</b>${s.sub ? `<small>${rich(s.sub)}</small>` : ""}</span>
          ${s.kind ? `<span class="pm__kind">${esc(k.label)}</span>` : ""}
        </button>`;
      };
      return `
      <div class="pm">
        ${head(d, "pm__head")}
        <div class="pm__view scrollable" tabindex="-1">
          <div class="pm__world" style="width:${ww}px;height:${wh}px">
            ${lanes.map((l, i) => `<div class="pm__lane" style="top:${PM.pad + i * PM.rowH}px;height:${PM.rowH}px;width:${ww}px"><span>${esc(l)}</span></div>`).join("")}
            <svg class="pm__wires" width="${ww}" height="${wh}" viewBox="0 0 ${ww} ${wh}"></svg>
            ${steps.map(node).join("")}
          </div>
          <div class="pm__tools">
            <button class="pm__btn" data-z="-1" aria-label="Zoom out">−</button>
            <button class="pm__btn" data-z="1" aria-label="Zoom in">+</button>
            <button class="pm__btn pm__btn--fit" data-z="0">Fit</button>
          </div>
          <p class="pm__hint micro">${esc(d.hint || "Press → to walk the process · drag to pan · scroll to zoom · click a step")}</p>
          ${panelHTML()}
        </div>
      </div>`;
    },
    mount(el, d) {
      const steps = d.steps || [];
      const view = el.querySelector(".pm__view");
      const world = el.querySelector(".pm__world");
      const svg = el.querySelector(".pm__wires");
      const nodes = [...el.querySelectorAll(".pm__node")];
      const pn = panel(view);
      const ns = "http://www.w3.org/2000/svg";
      const byId = {};
      steps.forEach((s, i) => (byId[s.id || "s" + i] = i));
      const box = (i) => ({ x: parseFloat(nodes[i].style.left), y: parseFloat(nodes[i].style.top), w: PM.nodeW, h: PM.nodeH });

      // Wires: each step to its `next` ids (default: the following step)
      const edges = [];
      steps.forEach((s, i) => {
        const nx = s.next ? s.next.map((id) => byId[id]).filter((v) => v != null) : i + 1 < steps.length ? [i + 1] : [];
        nx.forEach((j) => edges.push([i, j, (s.labels || {})[steps[j].id] || ""]));
      });
      const paths = {};
      edges.forEach(([i, j, label]) => {
        const a = box(i), b = box(j);
        const fwd = b.x > a.x;
        const x1 = fwd ? a.x + a.w : a.x + a.w / 2, y1 = fwd ? a.y + a.h / 2 : a.y + a.h;
        const x2 = fwd ? b.x : b.x + b.w / 2, y2 = fwd ? b.y + b.h / 2 : b.y;
        const dx = Math.max(40, (x2 - x1) / 2);
        const dpath = fwd ? `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}` : `M${x1},${y1} C${x1},${y1 + 60} ${x2},${y2 - 60} ${x2},${y2}`;
        const p = document.createElementNS(ns, "path");
        p.setAttribute("d", dpath);
        p.setAttribute("class", "pm__wire");
        svg.appendChild(p);
        paths[i + ">" + j] = p;
        if (label) {
          const t = document.createElementNS(ns, "text");
          t.setAttribute("x", (x1 + x2) / 2);
          t.setAttribute("y", (y1 + y2) / 2 - 8);
          t.setAttribute("class", "pm__wlabel");
          t.textContent = label;
          svg.appendChild(t);
        }
      });
      const pkt = document.createElementNS(ns, "circle");
      pkt.setAttribute("r", 6);
      pkt.setAttribute("class", "pm__pkt");
      pkt.style.opacity = 0;
      svg.appendChild(pkt);

      // Camera
      const cam = { x: 0, y: 0, k: 1 };
      let free = false;
      const apply = () => (world.style.transform = `translate(${cam.x}px, ${cam.y}px) scale(${cam.k})`);
      const ww = parseFloat(world.style.width), wh = parseFloat(world.style.height);
      const fitCam = () => {
        const vw = view.clientWidth, vh = view.clientHeight - 30;
        const k = Math.min(vw / ww, vh / wh, 1.25);
        return { k, x: (vw - ww * k) / 2, y: (vh - wh * k) / 2 };
      };
      const focusCam = (i) => {
        const f = fitCam();
        const k = d.zoom || Math.max(f.k, Math.min(1.1, f.k * 1.8));
        if (k <= f.k + 0.01) return f;
        const b = box(i);
        const vw = view.clientWidth - (pn.open ? 400 : 0), vh = view.clientHeight - 30;
        let x = vw / 2 - (b.x + b.w / 2) * k, y = vh / 2 - (b.y + b.h / 2) * k;
        x = Math.min(40, Math.max(vw - ww * k - 40, x));
        if (wh * k < vh) y = (vh - wh * k) / 2;
        return { k, x, y };
      };
      const moveTo = (c, dur = 1.1) => {
        if (RM() || !dur) { Object.assign(cam, c); apply(); return; }
        g.to(cam, { ...c, duration: dur, ease: "power3.inOut", onUpdate: apply, overwrite: true });
      };

      // State along the walk
      let cur = 0;
      const paint = (b, animate) => {
        const prev = cur;
        cur = b;
        view.classList.toggle("is-walking", b > 0);
        nodes.forEach((n, i) => {
          n.classList.toggle("is-cur", i === b - 1);
          n.classList.toggle("is-done", i < b - 1);
        });
        Object.entries(paths).forEach(([key, p]) => {
          const [i, j] = key.split(">").map(Number);
          p.classList.toggle("is-done", j <= b - 1 && i < j);
        });
        if (b > 0) {
          const s = steps[b - 1];
          if (!free || animate) moveTo(focusCam(b - 1), animate ? 1.1 : 0);
          if (pn.open) showDetail(b - 1);
          // Packet travels along the incoming wire
          const p = paths[prev - 1 + ">" + (b - 1)] || paths[b - 2 + ">" + (b - 1)];
          if (p && animate && !RM() && b > prev) {
            const L = p.getTotalLength();
            const o = { t: 0 };
            g.killTweensOf(o);
            g.to(o, { t: 1, duration: 0.9, ease: "power2.inOut", onStart: () => (pkt.style.opacity = 1), onUpdate: () => { const pt = p.getPointAtLength(o.t * L); pkt.setAttribute("cx", pt.x); pkt.setAttribute("cy", pt.y); }, onComplete: () => g.to(pkt, { opacity: 0, duration: 0.3 }) });
          }
          W.qs("#live").textContent = `Step ${b}: ${String(s.title).replace(/<[^>]+>/g, "")}`;
        } else if (animate) moveTo(fitCam(), 0.9);
        free = false;
      };
      const showDetail = (i) => {
        const s = steps[i];
        const k = kindOf(s.kind);
        const x = s.detail || {};
        pn.show(detailHTML({ kicker: `Step ${i + 1}${s.kind ? " · " + k.label : ""}`, title: s.title, meta: [["Who", x.actor], ["System", x.system], ["Input", x.input], ["Output", x.output], ["Time", x.time]], body: x.body || s.sub, points: x.points, risk: x.risk }));
        nodes.forEach((n, j) => n.classList.toggle("is-sel", j === i));
      };
      view.addEventListener("ipanel:close", () => nodes.forEach((n) => n.classList.remove("is-sel")));

      // Pointer: click a node, drag to pan, wheel to zoom about the cursor
      let drag = null, moved = 0;
      view.addEventListener("pointerdown", (e) => {
        if (e.target.closest(".pm__tools, .ipanel")) return;
        drag = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y };
        moved = 0;
      });
      window.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const s = W.scale || 1;
        const dx = (e.clientX - drag.x) / s, dy = (e.clientY - drag.y) / s;
        moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
        if (moved > 4) {
          g.killTweensOf(cam);
          cam.x = drag.cx + dx; cam.y = drag.cy + dy; free = true; apply();
          view.classList.add("is-dragging");
        }
      });
      window.addEventListener("pointerup", (e) => {
        if (!drag) return;
        const wasDrag = moved > 4;
        drag = null;
        view.classList.remove("is-dragging");
        if (!wasDrag) {
          const n = e.target.closest && e.target.closest(".pm__node");
          if (n && view.contains(n)) showDetail(+n.dataset.i);
        }
      });
      const zoomAt = (f, px, py) => {
        const k = Math.max(0.25, Math.min(2.5, cam.k * f));
        const r = k / cam.k;
        g.killTweensOf(cam);
        cam.x = px - (px - cam.x) * r; cam.y = py - (py - cam.y) * r; cam.k = k; free = true; apply();
      };
      view.addEventListener("wheel", (e) => {
        e.preventDefault();
        const rect = view.getBoundingClientRect(), s = W.scale || 1;
        zoomAt(Math.exp(-e.deltaY * 0.0015), (e.clientX - rect.left) / s, (e.clientY - rect.top) / s);
      }, { passive: false });
      el.querySelectorAll(".pm__btn").forEach((b) =>
        (b.onclick = (e) => {
          e.stopPropagation();
          const z = +b.dataset.z;
          if (!z) { free = false; moveTo(fitCam(), 0.8); return; }
          const c = { k: Math.max(0.25, Math.min(2.5, cam.k * (z > 0 ? 1.3 : 1 / 1.3))) };
          const px = view.clientWidth / 2, py = view.clientHeight / 2, r = c.k / cam.k;
          free = true;
          moveTo({ k: c.k, x: px - (px - cam.x) * r, y: py - (py - cam.y) * r }, 0.5);
        })
      );

      return {
        builds: steps.length,
        onEnter(b) { Object.assign(cam, fitCam()); apply(); paint(b, false); if (b) moveTo(focusCam(b - 1), 0); },
        onBuild(b) { paint(b, true); },
        onResize(b) { b ? moveTo(focusCam(b - 1), 0) : moveTo(fitCam(), 0); },
        onLeave() { pn.hide(); },
        onEscape() { if (pn.hide()) { nodes.forEach((n) => n.classList.remove("is-sel")); return true; } return false; }
      };
    }
  };

  /* =====================================================================
   * drillChart: horizontal bars that count up; click a bar to drill in
   * ===================================================================== */
  W.layouts.drillChart = {
    render(d) {
      return `
      <div class="dc">
        ${head(d)}
        <div class="dc__body">
          <div class="dc__chart">
            <nav class="dc__crumbs micro rv" aria-label="Drill path"></nav>
            <div class="dc__bars rv" role="list"></div>
            ${d.axisLabel ? `<p class="dc__axis micro rv">${rich(d.axisLabel)}</p>` : ""}
          </div>
          ${panelHTML()}
        </div>
        ${d.takeaway ? `<p class="takeaway rv">${rich(d.takeaway)}</p>` : ""}
        ${d.source ? `<p class="footnote micro rv">${rich(d.source)}</p>` : ""}
      </div>`;
    },
    mount(el, d) {
      const barsEl = el.querySelector(".dc__bars");
      const crumbs = el.querySelector(".dc__crumbs");
      const body = el.querySelector(".dc__body");
      const pn = panel(body);
      const locale = (W.config.options || {}).locale || "en-NZ";
      const fmt = (v) => `${d.prefix || ""}${Number(v).toLocaleString(locale, { minimumFractionDigits: d.decimals || 0, maximumFractionDigits: d.decimals || 0 })}${d.suffix || ""}`;
      const root = { label: d.rootLabel || "All", children: d.data || [] };
      let path = [root];
      const draw = (animate) => {
        const node = path[path.length - 1];
        const items = node.children || [];
        const max = Math.max(...items.map((x) => +x.value || 0), 1);
        const total = items.reduce((a, x) => a + (+x.value || 0), 0);
        crumbs.innerHTML = path
          .map((p, i) => (i < path.length - 1 ? `<button data-up="${i}">${esc(p.label)}</button><span>›</span>` : `<strong>${esc(p.label)}</strong>`))
          .join("") + (d.showTotal === false ? "" : `<span class="dc__total">${esc(d.totalLabel || "Total")} ${fmt(total)}</span>`);
        barsEl.innerHTML = items
          .map(
            (x, i) => `<button class="dc__row ${x.children ? "has-kids" : ""} ${x.highlight ? "is-hl" : ""}" data-i="${i}" role="listitem">
              <span class="dc__label">${rich(x.label)}${x.children ? `<i aria-hidden="true">${W.icon("arrow")}</i>` : ""}</span>
              <span class="dc__track"><span class="dc__bar" style="--w:${((+x.value || 0) / max) * 100}%"></span></span>
              <span class="dc__val" data-to="${+x.value || 0}">${fmt(animate ? 0 : x.value)}</span>
            </button>`
          )
          .join("");
        const bars = barsEl.querySelectorAll(".dc__bar");
        const vals = barsEl.querySelectorAll(".dc__val");
        if (animate && !RM()) {
          g.fromTo(barsEl.querySelectorAll(".dc__row"), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" });
          g.fromTo(bars, { width: 0 }, { width: (i, t) => t.style.getPropertyValue("--w"), duration: 1.2, stagger: 0.06, ease: "power3.out" });
          vals.forEach((v, i) => { const o = { n: 0 }; g.to(o, { n: +v.dataset.to, duration: 1.2, delay: i * 0.06, ease: "power3.out", onUpdate: () => (v.textContent = fmt(o.n)) }); });
        } else bars.forEach((b) => (b.style.width = b.style.getPropertyValue("--w")));
        barsEl.querySelectorAll(".dc__row").forEach((r) =>
          (r.onclick = () => {
            const x = items[+r.dataset.i];
            if (x.children && x.children.length) { pn.hide(); path.push(x); draw(true); }
            else pn.show(detailHTML({ kicker: path.map((p) => p.label).slice(1).join(" › ") || node.label, title: x.label, meta: [[d.valueLabel || "Value", fmt(x.value)], ["Share", d.showShare !== false && total ? Math.round(((+x.value || 0) / total) * 100) + "%" : ""]], ...(x.detail || {}), title: (x.detail || {}).title || x.label }));
          })
        );
        crumbs.querySelectorAll("[data-up]").forEach((b) => (b.onclick = () => { path = path.slice(0, +b.dataset.up + 1); pn.hide(); draw(true); }));
      };
      draw(false);
      return {
        onEnter() { path = [root]; pn.hide(); draw(true); },
        onLeave() { pn.hide(); },
        onEscape() {
          if (pn.hide()) return true;
          if (path.length > 1) { path.pop(); draw(true); return true; }
          return false;
        }
      };
    }
  };

  /* =====================================================================
   * sequence: actors with lifelines; each → sends the next message
   * ===================================================================== */
  W.layouts.sequence = {
    render(d) {
      const actors = d.actors || [];
      const msgs = d.messages || [];
      const n = actors.length;
      const col = {};
      actors.forEach((a, i) => (col[a.id] = i));
      const pct = (i) => ((i + 0.5) / n) * 100;
      const row = (m, i) => {
        const a = col[m.from], b = col[m.to];
        const self = a === b;
        const lo = Math.min(a, b), hi = Math.max(a, b);
        const left = self ? pct(a) : pct(lo), width = self ? 100 / n / 2.4 : pct(hi) - pct(lo);
        return `<li class="sq__msg sq__msg--${esc(m.kind || (b < a ? "return" : "call"))} ${b < a ? "is-back" : ""} ${self ? "is-self" : ""}" data-i="${i}" data-build="${i + 1}">
          <button class="sq__hit" style="left:${left}%;width:${width}%">
            <span class="sq__line"><span class="sq__fill"></span><i class="sq__head"></i></span>
            <span class="sq__lbl"><span class="sq__n">${i + 1}</span>${rich(m.label)}</span>
          </button>
        </li>`;
      };
      return `
      <div class="sq">
        ${head(d)}
        <div class="sq__body">
          <div class="sq__stage"><div class="sq__inner">
            <div class="sq__actors rv" style="--n:${n}">${actors
              .map((a) => `<div class="sq__actor"><span class="sq__ico">${a.logo ? W.logo(a.logo) : W.icon(a.icon || "app")}</span><b>${rich(a.label)}</b>${a.sub ? `<small>${rich(a.sub)}</small>` : ""}</div>`)
              .join("")}</div>
            <div class="sq__lanes" style="--n:${n}" aria-hidden="true">${actors.map(() => "<span></span>").join("")}</div>
            <ol class="sq__msgs">${msgs.map(row).join("")}</ol>
          </div></div>
          ${panelHTML()}
        </div>
        <p class="pm__hint micro rv">${esc(d.hint || "Press → to send each message · click one to see what is inside")}</p>
      </div>`;
    },
    mount(el, d) {
      const msgs = d.messages || [];
      const body = el.querySelector(".sq__body");
      const pn = panel(body);
      const items = [...el.querySelectorAll(".sq__msg")];
      const show = (i) => {
        const m = msgs[i];
        const x = m.detail || {};
        items.forEach((it, j) => it.classList.toggle("is-sel", j === i));
        const actor = (id) => ((d.actors || []).find((a) => a.id === id) || {}).label || id;
        pn.show(`${detailHTML({ kicker: `Message ${i + 1} · ${String(actor(m.from)).replace(/<[^>]+>/g, "")} → ${String(actor(m.to)).replace(/<[^>]+>/g, "")}`, title: x.title || m.label, body: x.body, points: x.points, risk: x.risk })}
          ${x.raw ? `<details class="ipanel__raw" open><summary>${esc(x.rawLabel || "What is actually sent")}</summary><pre class="ipanel__code">${esc(x.raw)}</pre></details>` : ""}`);
      };
      items.forEach((it, i) => (it.querySelector(".sq__hit").onclick = () => show(i)));
      const draw = (b, prev) => {
        items.forEach((it, i) => {
          const f = it.querySelector(".sq__fill");
          const on = i < b;
          it.classList.toggle("is-cur", i === b - 1);
          if (on && i >= prev && !RM()) g.fromTo(f, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power3.inOut", delay: 0.1 });
          else g.set(f, { scaleX: on ? 1 : 0 });
        });
        if (pn.open && b) show(b - 1);
      };
      return {
        builds: msgs.length,
        onEnter(b) { draw(b, b); },
        onBuild(b, prev) { draw(b, prev); },
        onLeave() { pn.hide(); },
        onEscape() { if (pn.hide()) { items.forEach((it) => it.classList.remove("is-sel")); return true; } return false; }
      };
    }
  };

  /* =====================================================================
   * layerZoom: a row of cards; click one and the cards shuffle up into a compact row while its
   * contents (body, points, sub-tabs for children, and a live demo) open below. Click it again, or Esc, to close.
   * (The name is kept for compatibility: it used to zoom a camera into nested boxes.)
   * ===================================================================== */
  W.layouts.layerZoom = {
    render(d) {
      const root = d.root || { title: "", children: d.items || [] };
      const kids = root.children || [];
      const tile = (x, i) => `
        <button class="lz__tile" data-i="${i}" ${d.build ? `data-build="${i + 1}"` : ""}>
          <span class="lz__tico">${x.logos ? `<span class="logo-row">${W.logos(x.logos)}</span>` : W.icon(x.icon || "app")}</span>
          <b>${rich(x.title)}</b>
          ${x.sub ? `<small>${rich(x.sub)}</small>` : ""}
          ${x.body && !d.compact ? `<p>${rich(x.teaser || x.body)}</p>` : ""}
          <span class="lz__zoom">${W.icon("arrow")}</span>
        </button>`;
      return `
      <div class="lz">
        ${head(d)}
        <div class="lz__view rv">
          <div class="lz__frame is-root">
            ${root.title ? `<span class="lz__flabel">${rich(root.title)}</span>` : ""}
            <div class="lz__grid" style="--cols:${root.columns || Math.min(kids.length, 4) || 1}">${kids.map(tile).join("")}</div>
          </div>
          <section class="lz__stage" aria-live="polite"></section>
        </div>
        ${d.takeaway ? `<p class="takeaway lz__take rv">${rich(d.takeaway)}</p>` : ""}
        <p class="pm__hint micro rv">${esc(d.hint || "Click a card to open it · click it again to close")}</p>
      </div>`;
    },
    mount(el, d) {
      const lz = el.querySelector(".lz");
      const stage = el.querySelector(".lz__stage");
      const tiles = [...el.querySelectorAll(".lz__tile")];
      const root = d.root || { title: "", children: d.items || [] };
      const kids = root.children || [];
      let open = -1, sub = -1, demo = null;
      const killDemo = () => { if (demo) { demo.kill(); demo = null; } };
      const media = (x) => x.media
        ? /\.(mp4|webm)$/i.test(x.media) ? `<video src="${esc(x.media)}" autoplay muted loop playsinline></video>` : `<img src="${esc(x.media)}" alt="${esc(String(x.title || "").replace(/<[^>]+>/g, ""))}">`
        : "";
      const hasDemo = (x) => x && (x.media || (x.demo && W.Demos && W.Demos.has(x.demo)));
      const textHTML = (x) => `
        <p class="eyebrow">${rich(x.sub || "")}</p>
        <h3 class="h3 lz__st">${rich(x.title)}</h3>
        ${x.body ? `<p class="lz__sb">${rich(x.body)}</p>` : ""}
        ${x.points ? `<ul class="lz__pts">${x.points.map((p) => `<li>${rich(p)}</li>`).join("")}</ul>` : ""}
        ${x.facts ? `<dl class="lz__facts">${x.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${rich(f.value)}</dd></div>`).join("")}</dl>` : ""}`;
      const paint = () => {
        killDemo();
        const node = kids[open];
        if (!node) { stage.innerHTML = ""; return; }
        const ch = node.children || [];
        const shown = sub >= 0 && ch[sub] ? ch[sub] : node;
        const demoNode = hasDemo(shown) ? shown : hasDemo(node) ? node : null;
        stage.innerHTML = `
          <div class="lz__sgrid ${demoNode ? "has-demo" : ""}">
            <div class="lz__stext">
              ${textHTML(node)}
              ${ch.length ? `<div class="lz__subs">${ch.map((c, i) => `<button class="lz__sub ${i === sub ? "is-on" : ""}" data-sub="${i}">${W.icon(c.icon || "app")}<span>${rich(c.title)}</span></button>`).join("")}</div>
                ${sub >= 0 && ch[sub] ? `<div class="lz__subbody">${ch[sub].body ? `<p>${rich(ch[sub].body)}</p>` : ""}${ch[sub].points ? `<ul class="lz__pts">${ch[sub].points.map((p) => `<li>${rich(p)}</li>`).join("")}</ul>` : ""}
                  ${ch[sub].facts ? `<dl class="lz__facts">${ch[sub].facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${rich(f.value)}</dd></div>`).join("")}</dl>` : ""}</div>` : ""}` : ""}
            </div>
            ${demoNode ? `<div class="lz__demo">${media(demoNode)}</div>` : ""}
          </div>`;
        stage.querySelectorAll("[data-sub]").forEach((b) => (b.onclick = () => { sub = +b.dataset.sub === sub && !d.openFirst ? -1 : +b.dataset.sub; paint(); }));
        if (demoNode && !demoNode.media) demo = W.Demos.run(stage.querySelector(".lz__demo"), demoNode.demo);
        if (!RM()) g.fromTo(stage.querySelector(".lz__sgrid"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" });
      };
      // FLIP the tiles between the grid and the compact row
      const flip = (change) => {
        const before = tiles.map((t) => t.getBoundingClientRect());
        change();
        if (RM()) return;
        const s = W.scale || 1;
        tiles.forEach((t, i) => {
          const a = before[i], b = t.getBoundingClientRect();
          g.fromTo(t, { x: (a.left - b.left) / s, y: (a.top - b.top) / s }, { x: 0, y: 0, duration: 0.6, ease: "power3.out", clearProps: "transform" });
        });
      };
      const select = (i) => {
        if (i === open || i < 0) {
          killDemo();
          open = -1; sub = -1;
          flip(() => { lz.classList.remove("is-open"); tiles.forEach((t) => t.classList.remove("is-on")); stage.innerHTML = ""; });
          return;
        }
        const was = open;
        open = i; sub = d.openFirst && (kids[i].children || []).length ? 0 : -1;
        const apply = () => { lz.classList.add("is-open"); tiles.forEach((t, k) => t.classList.toggle("is-on", k === i)); };
        if (was < 0) flip(apply); else apply();
        paint();
      };
      tiles.forEach((t) => (t.onclick = () => select(+t.dataset.i)));
      const reset = () => { killDemo(); open = -1; sub = -1; lz.classList.remove("is-open"); tiles.forEach((t) => t.classList.remove("is-on")); stage.innerHTML = ""; };
      return {
        builds: d.build ? kids.length : 0,
        onEnter() { reset(); },
        onLeave() { reset(); },
        onEscape() { if (open < 0) return false; select(-1); return true; }
      };
    }
  };

  /* =====================================================================
   * chatReplay: a scripted conversation, one message per →
   * ===================================================================== */
  W.layouts.chatReplay = {
    render(d) {
      const msgs = d.messages || [];
      const side = d.side;
      const bubble = (m, i) => {
        const role = m.role || "user";
        const inner = role === "tool"
          ? `<span class="cr__tool">${W.icon(m.icon || "tools")}<span><b>${esc(m.tool || "Tool call")}</b>${m.text ? `<small>${rich(m.text)}</small>` : ""}</span>${m.result ? `<em class="cr__res">${rich(m.result)}</em>` : ""}</span>`
          : role === "approval"
          ? `<span class="cr__appr">${W.icon("shield")}<span><b>${rich(m.title || "Allow this action?")}</b>${m.text ? `<small>${rich(m.text)}</small>` : ""}</span><span class="cr__btns"><i>Deny</i><i class="on">Allow</i></span></span>`
          : role === "artifact"
          ? `<span class="cr__art">${W.icon("app")}<span><b>${rich(m.title || "Artifact")}</b>${m.text ? `<small>${rich(m.text)}</small>` : ""}</span></span>`
          : `<span class="cr__txt">${rich(m.text || "")}</span>`;
        return `<li class="cr__m cr__m--${esc(role)}" data-build="${i + 1}" data-build-hide>${role === "assistant" ? `<span class="cr__av">${W.logo("claude")}</span>` : ""}${inner}${m.tokens ? `<span class="cr__tok">${Number(m.tokens).toLocaleString("en-NZ")} tokens</span>` : ""}</li>`;
      };
      const sideHTML = !side ? "" : side.type === "context"
        ? `<aside class="cr__side card rv"><p class="eyebrow">${esc(side.title || "Context window")}</p>
            <div class="cr__meter"><span class="cr__mfill"></span></div>
            <p class="cr__mval"><b class="cr__used">0</b> / ${Number(side.max || 200000).toLocaleString("en-NZ")} tokens</p>
            ${side.usage ? `<div class="cr__use"><p class="eyebrow">${esc(side.usage.title || "Usage so far")}</p>
              <p class="cr__mval"><b class="cr__ucum">0</b> ${esc(side.usage.unit || "tokens processed")}</p>
              <div class="cr__ubars">${msgs.map((m, i) => (m.role === "assistant" || m.role === "tool") ? `<i data-i="${i}"><span></span></i>` : "").join("")}</div>
              <p class="cr__ulast micro"></p></div>` : ""}
            <ul class="cr__mlist">${(side.notes || []).map((x) => `<li>${rich(x)}</li>`).join("")}</ul></aside>`
        : `<aside class="cr__side cr__side--art card rv"><p class="eyebrow">${esc(side.title || "Artifact")}</p>
            <div class="cr__artbody">${(side.blocks || [])
              .map((b) => `<div class="cr__blk" data-at="${b.at || 1}">${
                b.kpis ? `<div class="cr__kpis">${b.kpis.map((k) => `<div><small>${esc(k.label)}</small><b>${esc(k.value)}</b>${k.delta ? `<em class="${String(k.delta).startsWith("-") ? "neg" : ""}">${esc(k.delta)}</em>` : ""}</div>`).join("")}</div>`
                : b.bars ? `<div class="cr__bars">${b.title ? `<small>${esc(b.title)}</small>` : ""}${b.bars.map((x) => `<div class="cr__bar"><span>${esc(x.label)}</span><i style="--w:${x.pct}%"></i><em>${esc(x.value)}</em></div>`).join("")}</div>`
                : b.text ? `<p class="small">${rich(b.text)}</p>` : ""}</div>`)
              .join("")}</div></aside>`;
      return `
      <div class="cr ${side ? "has-side" : ""}">
        ${head(d)}
        <div class="cr__body">
          <div class="cr__win rv">
            <div class="cr__bar0"><i></i><i></i><i></i><span>${esc(d.window || "Claude")}</span></div>
            <ol class="cr__list scrollable">${msgs.map(bubble).join("")}</ol>
          </div>
          ${sideHTML}
        </div>
      </div>`;
    },
    mount(el, d) {
      const msgs = d.messages || [];
      const list = el.querySelector(".cr__list");
      const items = [...el.querySelectorAll(".cr__m")];
      const side = d.side || {};
      const fill = el.querySelector(".cr__mfill");
      const used = el.querySelector(".cr__used");
      const blks = [...el.querySelectorAll(".cr__blk")];
      // Usage: every model call (each tool step and each answer) re-reads the whole window so far
      const ucum = el.querySelector(".cr__ucum"), ulast = el.querySelector(".cr__ulast");
      const ubars = [...el.querySelectorAll(".cr__ubars i")];
      const callIn = (i) => (+side.base || 0) + msgs.slice(0, i).reduce((a, m) => a + (+m.tokens || 0), 0);
      const callCost = (i) => callIn(i) + (msgs[i].role === "assistant" ? +msgs[i].tokens || 0 : 0);
      const maxIn = Math.max(1, ...ubars.map((x) => callIn(+x.dataset.i)));
      const fmt = (n) => Math.round(n).toLocaleString("en-NZ");
      const sync = (b, animate) => {
        // keep the newest message in view
        const lastShown = items[b - 1];
        if (lastShown) {
          const target = Math.max(0, lastShown.offsetTop + lastShown.offsetHeight - list.clientHeight + 16);
          animate && !RM() ? g.to(list, { scrollTop: target, duration: 0.6, ease: "power2.out" }) : (list.scrollTop = target);
        } else list.scrollTop = 0;
        if (fill) {
          const tot = msgs.slice(0, b).reduce((a, m) => a + (+m.tokens || 0), 0) + (+side.base || 0);
          const pct = Math.min(100, (tot / (side.max || 200000)) * 100);
          const o = { v: +used.dataset.v || 0 };
          used.dataset.v = tot;
          if (animate && !RM()) {
            g.to(fill, { width: pct + "%", duration: 0.8, ease: "power3.out" });
            g.to(o, { v: tot, duration: 0.8, onUpdate: () => (used.textContent = Math.round(o.v).toLocaleString("en-NZ")) });
          } else { fill.style.width = pct + "%"; used.textContent = tot.toLocaleString("en-NZ"); }
          fill.classList.toggle("is-warn", pct > 75);
        }
        if (ucum) {
          const done = ubars.filter((x) => +x.dataset.i < b);
          const tot = done.reduce((a, x) => a + callCost(+x.dataset.i), 0);
          const o = { v: +ucum.dataset.v || 0 };
          ucum.dataset.v = tot;
          if (animate && !RM()) g.to(o, { v: tot, duration: 0.8, onUpdate: () => (ucum.textContent = fmt(o.v)) });
          else ucum.textContent = fmt(tot);
          ubars.forEach((x) => {
            const on = +x.dataset.i < b;
            const h = on ? (callIn(+x.dataset.i) / maxIn) * 100 : 0;
            const bar = x.firstElementChild;
            animate && !RM() ? g.to(bar, { height: h + "%", duration: 0.7, ease: "power3.out" }) : (bar.style.height = h + "%");
            x.classList.toggle("is-last", on && x === done[done.length - 1]);
          });
          const last = done[done.length - 1];
          const lbl = (side.usage && side.usage.lastLabel) || "This step re-read {n} tokens";
          ulast.textContent = last ? lbl.replace("{n}", fmt(callIn(+last.dataset.i))) : "";
        }
        blks.forEach((k) => {
          const on = b >= +k.dataset.at;
          if (on && !k.classList.contains("is-on") && animate && !RM()) {
            g.fromTo(k, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" });
            k.querySelectorAll(".cr__bar i").forEach((i) => g.fromTo(i, { width: 0 }, { width: i.style.getPropertyValue("--w"), duration: 1, ease: "power3.out", delay: 0.2 }));
          } else {
            g.set(k, { autoAlpha: on ? 1 : 0, y: 0 });
            k.querySelectorAll(".cr__bar i").forEach((i) => (i.style.width = on ? i.style.getPropertyValue("--w") : 0));
          }
          k.classList.toggle("is-on", on);
        });
        // typewriter on the newest assistant message
        if (animate && !RM() && lastShown && lastShown.classList.contains("cr__m--assistant")) {
          const t = lastShown.querySelector(".cr__txt");
          if (t && !t.dataset.typed) {
            t.dataset.typed = 1;
            const full = t.innerHTML;
            const txt = t.textContent;
            const o = { n: 0 };
            g.to(o, { n: txt.length, duration: Math.min(2.2, 0.25 + txt.length / 140), ease: "none", onUpdate: () => (t.textContent = txt.slice(0, Math.round(o.n))), onComplete: () => (t.innerHTML = full) });
          }
        }
      };
      return {
        builds: msgs.length,
        onEnter(b) { items.forEach((i) => { const t = i.querySelector(".cr__txt"); if (t) delete t.dataset.typed; }); sync(b, false); },
        onBuild(b) { sync(b, true); }
      };
    }
  };

  /* =====================================================================
   * chatBranches: one conversation, several ways to recover it (retry, edit, branch)
   * ===================================================================== */
  // The real controls, drawn as they appear in the Claude apps (glyphs, not screenshots)
  const CTRL = { copy: ["⧉", "Copy"], retry: ["↻", "Retry"], edit: ["✎", "Edit"], up: ["👍︎", "Good"], down: ["👎︎", "Bad"] };
  const ctrlBtn = (k, hot) => {
    const c = CTRL[k] || [k, k];
    return `<span class="cb__btn${hot ? " is-hot" : ""}" title="${esc(c[1])}"><i>${c[0]}</i>${hot ? `<b>${esc(c[1])}</b>` : ""}</span>`;
  };
  const miniMsg = (m) => {
    const role = m.role || "user";
    if (role === "menu")
      return `<li class="cr__m cb__menu"><p>${rich(m.title || "Rewind")}</p><ol>${(m.items || []).map((x, i) => `<li class="${i === m.sel ? "is-sel" : ""}">${i === m.sel ? "❯ " : "&nbsp;&nbsp;"}${rich(x)}</li>`).join("")}</ol>${m.hint ? `<small>${rich(m.hint)}</small>` : ""}</li>`;
    if (role === "cmd")
      return `<li class="cr__m cb__cmd${m.hot ? " is-hot" : ""}${m.out ? " is-out" : ""}"><span>&gt;</span><code>${rich(m.text)}</code>${m.tag ? `<span class="cb__tag">${rich(m.tag)}</span>` : ""}</li>`;
    if (role === "out")
      return `<li class="cr__m cb__outl${m.hot ? " is-hot" : ""}${m.out ? " is-out" : ""}"><span>●</span><code>${rich(m.text)}</code>${m.tag ? `<span class="cb__tag">${rich(m.tag)}</span>` : ""}</li>`;
    const flags = `${m.out ? " is-out" : ""}${m.edited ? " is-edited" : ""}${m.hot ? " is-hot" : ""}`;
    const ver = m.ver ? `<span class="cb__ver${m.verHot ? " is-hot" : ""}">‹ ${esc(m.ver)} ›</span>` : "";
    const tag = m.tag ? `<span class="cb__tag">${rich(m.tag)}</span>` : "";
    const bar = m.bar ? `<span class="cb__bar">${m.bar.map((k) => ctrlBtn(k, k === m.barHot)).join("")}</span>` : "";
    const edit = m.editBtn ? `<span class="cb__bar cb__bar--user">${ctrlBtn("edit", m.editBtn === "hot")}</span>` : "";
    const saveRow = m.saving ? `<span class="cb__save"><i>Cancel</i><i class="on">Save</i></span>` : "";
    return `<li class="cr__m cr__m--${esc(role)}${flags}">${role === "assistant" ? `<span class="cr__av">${W.logo("claude")}</span>` : ""}<span class="cb__col"><span class="cr__txt">${rich(m.text || "")}</span>${saveRow}${ver || tag || bar || edit ? `<span class="cb__meta">${edit}${m.edited ? W.icon("doc") : ""}${ver}${bar}${tag}</span>` : ""}</span></li>`;
  };
  W.layouts.chatBranches = {
    render(d) {
      const opts = d.options || [];
      const states = [{ messages: d.messages || [] }, ...opts];
      return `
      <div class="cr cb has-side">
        ${head(d)}
        <div class="cr__body">
          <div class="cr__win rv">
            <div class="cr__bar0"><i></i><i></i><i></i><span class="cb__wt">${esc(d.window || "Claude")}</span><small class="cb__state"></small></div>
            <div class="cb__stack">${states.map((s, i) => `<div class="cb__list ${s.app === "code" ? "is-code" : ""}" data-s="${i}"><ol class="cr__list">${(s.messages || []).map(miniMsg).join("")}</ol>
              ${s.howto ? `<div class="cb__how"><span class="cb__howl">${esc(s.howtoLabel || "How")}</span>${s.howto.map((h, k) => `<span class="cb__step"><i>${k + 1}</i>${rich(h)}</span>`).join("")}</div>` : ""}</div>`).join("")}</div>
          </div>
          <aside class="cb__opts">${opts
            .map((o, i) => `<button class="cb__opt card ${o.tone === "avoid" ? "is-avoid" : ""}" data-i="${i + 1}" data-build="${i + 1}">
              <span class="cb__ico">${W.icon(o.icon || "arrow")}</span>
              <span class="cb__txt"><b>${rich(o.title || o.label)}</b>${o.body ? `<small>${rich(o.body)}</small>` : ""}${o.effect ? `<em>${rich(o.effect)}</em>` : ""}</span>
            </button>`)
            .join("")}</aside>
        </div>
        ${d.takeaway ? `<p class="takeaway" data-build="${opts.length + 1}">${rich(d.takeaway)}</p>` : ""}
      </div>`;
    },
    mount(el, d) {
      const opts = d.options || [];
      const lists = [...el.querySelectorAll(".cb__list")];
      const btns = [...el.querySelectorAll(".cb__opt")];
      const state = el.querySelector(".cb__state");
      const wt = el.querySelector(".cb__wt");
      let cur = -1;
      const show = (i, animate) => {
        if (i === cur) return;
        cur = i;
        lists.forEach((l, j) => {
          const on = j === i;
          l.classList.toggle("is-on", on);
          // opacity only: an inline visibility:visible would show through the hidden lists and slides
          const items = l.querySelectorAll(".cr__list > li, .cb__how");
          if (on && animate && !RM()) g.fromTo(items, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power3.out", clearProps: "opacity,transform" });
          else g.set(items, { clearProps: "opacity,transform,visibility" });
        });
        btns.forEach((b) => b.classList.toggle("is-sel", +b.dataset.i === i));
        const st = i ? opts[i - 1] : d;
        wt.textContent = (st && st.window) || d.window || "Claude";
        el.querySelector(".cr__win").classList.toggle("is-code", !!(st && st.app === "code"));
        state.textContent = i ? (opts[i - 1].label || opts[i - 1].title || "").replace(/<[^>]+>/g, "") : (d.startLabel || "Where we are");
      };
      btns.forEach((b) => (b.onclick = (e) => { e.stopPropagation(); show(+b.dataset.i, true); }));
      return {
        builds: opts.length + (d.takeaway ? 1 : 0),
        onEnter(b) { cur = -1; show(Math.min(b, opts.length), false); },
        onBuild(b) { show(Math.min(b, opts.length), true); }
      };
    }
  };

  /* =====================================================================
   * briefCompare: a weak prompt and a strong one, side by side, with what each part adds
   * ===================================================================== */
  W.layouts.briefCompare = {
    render(d) {
      const L = d.weak || {}, R = d.strong || {};
      const parts = d.parts || [];
      const col = (x, cls, build) => `
        <div class="bc__col ${cls}" data-build="${build}">
          <p class="bc__lbl">${rich(x.label || "")}</p>
          <div class="bc__prompt">${x.segments ? x.segments.map((s) => `<span class="bc__seg" data-p="${esc(s.part || "")}">${rich(s.text)}</span>`).join(" ") : rich(x.prompt || "")}</div>
          <div class="bc__out"><span class="cr__av">${W.logo("claude")}</span><div>${x.output ? `<p>${rich(x.output)}</p>` : ""}${x.outputList ? `<ul>${x.outputList.map((li) => `<li>${rich(li)}</li>`).join("")}</ul>` : ""}</div></div>
          ${x.verdict ? `<p class="bc__verdict">${rich(x.verdict)}</p>` : ""}
        </div>`;
      return `
      <div class="bc">
        ${head(d)}
        <div class="bc__grid">${col(L, "bc__col--weak", 1)}${col(R, "bc__col--strong", 2)}</div>
        <div class="bc__parts" data-build="3">${parts.map((p) => `<button class="bc__chip" data-p="${esc(p.id)}">${esc(p.label)}</button>`).join("")}<p class="bc__why"></p></div>
      </div>`;
    },
    mount(el, d) {
      const parts = d.parts || [];
      const chips = [...el.querySelectorAll(".bc__chip")];
      const segs = [...el.querySelectorAll(".bc__seg")];
      const why = el.querySelector(".bc__why");
      const pick = (id) => {
        chips.forEach((c) => c.classList.toggle("is-on", c.dataset.p === id));
        segs.forEach((s) => s.classList.toggle("is-on", s.dataset.p === id));
        el.querySelector(".bc").classList.toggle("has-pick", !!id);
        const p = parts.find((x) => x.id === id);
        why.innerHTML = p ? `<b>${esc(p.label)}.</b> ${rich(p.why || "")}` : rich(d.partsHint || "Press → or click a part to see what it changed.");
      };
      chips.forEach((c) => (c.onclick = (e) => { e.stopPropagation(); pick(c.dataset.p); }));
      const at = (b) => (b > 3 ? (parts[b - 4] || {}).id : null);
      return {
        builds: 3 + parts.length,
        onEnter(b) { pick(at(b)); },
        onBuild(b) { pick(at(b)); }
      };
    }
  };

  /* =====================================================================
   * filePeek: a file in an editor frame with callouts that light its lines
   * ===================================================================== */
  W.layouts.filePeek = {
    render(d) {
      const lines = d.lines || String(d.code || "").split("\n");
      const tint = (s) => {
        const t = esc(s);
        if (/^---\s*$/.test(s)) return `<span class="fp__fm">${t}</span>`;
        if (/^#{1,6}\s/.test(s)) return `<span class="fp__h">${t}</span>`;
        if (/^\s*(\/\/|<!--|#!)/.test(s)) return `<span class="fp__c">${t}</span>`;
        const kv = s.match(/^(\s*"?[\w.-]+"?\s*:)(.*)$/);
        if (kv) return `<span class="fp__k">${esc(kv[1])}</span>${esc(kv[2])}`;
        return t.replace(/`([^`]+)`/g, '<span class="fp__code">`$1`</span>');
      };
      const calls = d.callouts || [];
      return `
      <div class="fp">
        ${head(d)}
        <div class="fp__body">
          <div class="fp__win rv">
            <div class="cr__bar0"><i></i><i></i><i></i><span>${esc(d.file || "SKILL.md")}</span>${d.path ? `<small>${esc(d.path)}</small>` : ""}</div>
            <ol class="fp__code scrollable">${lines.map((l, i) => `<li data-ln="${i + 1}"><span class="fp__ln">${i + 1}</span><code>${tint(l) || "&nbsp;"}</code></li>`).join("")}</ol>
          </div>
          <ol class="fp__calls">${calls
            .map((c, i) => `<li class="fp__call" data-build="${i + 1}" data-i="${i}"><span class="fp__n">${i + 1}</span><div><b>${rich(c.title)}</b><p>${rich(c.body || "")}</p></div></li>`)
            .join("")}</ol>
        </div>
      </div>`;
    },
    mount(el, d) {
      const calls = d.callouts || [];
      const rows = [...el.querySelectorAll(".fp__code li")];
      const code = el.querySelector(".fp__code");
      const cards = [...el.querySelectorAll(".fp__call")];
      const focus = (i) => {
        const c = calls[i];
        cards.forEach((k, j) => k.classList.toggle("is-cur", j === i));
        el.querySelector(".fp__win").classList.toggle("is-focus", i >= 0);
        rows.forEach((r) => {
          const n = +r.dataset.ln;
          r.classList.toggle("is-hl", !!c && n >= c.lines[0] && n <= (c.lines[1] || c.lines[0]));
        });
        if (c) {
          const r = rows[c.lines[0] - 1];
          if (r) { const t = Math.max(0, r.offsetTop - code.clientHeight / 3); RM() ? (code.scrollTop = t) : g.to(code, { scrollTop: t, duration: 0.6, ease: "power2.out" }); }
        }
      };
      cards.forEach((k) => (k.onclick = () => focus(+k.dataset.i)));
      return { builds: calls.length, onEnter: (b) => focus(b - 1), onBuild: (b) => focus(b - 1) };
    }
  };

  /* =====================================================================
   * exercise: workshop brief with a countdown timer (T start/pause, R reset)
   * ===================================================================== */
  W.layouts.exercise = {
    render(d) {
      const list = (title, xs, cls = "") => (xs && xs.length ? `<div class="ex__blk ${cls} rv"><p class="eyebrow eyebrow--plain">${esc(title)}</p><ul>${xs.map((x) => `<li>${rich(x)}</li>`).join("")}</ul></div>` : "");
      const R = 120, C = 2 * Math.PI * R;
      return `
      <div class="ex">
        <div class="ex__main">
          ${head(d)}
          <div class="ex__meta rv">${[d.format, d.minutes ? d.minutes + " minutes" : "", d.output ? "Output: " + d.output : ""].filter(Boolean).map((x) => `<span class="chip">${rich(x)}</span>`).join("")}</div>
          <ol class="ex__steps">${(d.steps || []).map((s, i) => `<li class="rv"><span class="ex__n">${i + 1}</span><span>${rich(s)}</span></li>`).join("")}</ol>
          <div class="ex__cols">${list(d.successLabel || "Done when", d.success, "ex__blk--ok")}${list(d.materialsLabel || "You'll need", d.materials)}</div>
        </div>
        ${d.minutes ? `<div class="ex__timer rv">
          <button class="ex__clock" aria-label="Start or pause the timer">
            <svg viewBox="0 0 280 280"><circle class="ex__track" cx="140" cy="140" r="${R}"/><circle class="ex__prog" cx="140" cy="140" r="${R}" style="stroke-dasharray:${C};stroke-dashoffset:0"/></svg>
            <span class="ex__time">${two(d.minutes)}:00</span>
            <span class="ex__state micro">Press T to start</span>
          </button>
          <p class="micro muted">T start / pause · R reset</p>
        </div>` : ""}
      </div>`;
    },
    mount(el, d) {
      if (!d.minutes) return {};
      const total = d.minutes * 60;
      const timeEl = el.querySelector(".ex__time"), stateEl = el.querySelector(".ex__state"), prog = el.querySelector(".ex__prog");
      const C = 2 * Math.PI * 120;
      let left = total, run = null, end = 0;
      const paint = () => {
        const m = Math.floor(left / 60), s = Math.floor(left % 60);
        timeEl.textContent = `${two(m)}:${two(s)}`;
        prog.style.strokeDashoffset = C * (1 - left / total);
        el.querySelector(".ex__timer").classList.toggle("is-low", left <= 60 && left > 0);
        el.querySelector(".ex__timer").classList.toggle("is-done", left <= 0);
      };
      const tick = () => { left = Math.max(0, (end - Date.now()) / 1000); paint(); if (left <= 0) { stop(); stateEl.textContent = "Time"; } };
      const start = () => { end = Date.now() + left * 1000; run = setInterval(tick, 250); stateEl.textContent = "Running"; el.querySelector(".ex__timer").classList.add("is-run"); };
      const stop = () => { clearInterval(run); run = null; el.querySelector(".ex__timer").classList.remove("is-run"); };
      const toggleRun = () => { if (run) { stop(); stateEl.textContent = "Paused"; } else if (left > 0) start(); };
      const reset = () => { stop(); left = total; paint(); stateEl.textContent = "Press T to start"; };
      el.querySelector(".ex__clock").onclick = toggleRun;
      window.addEventListener("keydown", (e) => {
        if (!isActive(el) || e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === "t" || e.key === "T") toggleRun();
        else if (e.key === "r" || e.key === "R") reset();
      });
      paint();
      return {};
    }
  };

  /* =====================================================================
   * check: knowledge check; → reveals each answer, or click an option
   * ===================================================================== */
  W.layouts.check = {
    render(d) {
      const qs = d.questions || [];
      return `
      <div class="ck ${d.oneAtATime ? "ck--one" : ""}">
        ${head(d)}
        ${d.oneAtATime ? `<div class="ck__dots rv">${qs.map((_, i) => `<button class="ck__dot" data-i="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join("")}</div>` : ""}
        <div class="ck__grid" style="--cols:${d.oneAtATime ? 1 : d.columns || Math.min(qs.length, 3)}">${qs
          .map((q, i) => q.fix && q.fix.demo ? `<article class="card ck__q has-demo ${d.oneAtATime ? "" : "rv"}" data-q="${i}">
            <div class="ck__main"><p class="ck__n micro">Question ${i + 1}</p>
            <h3 class="ck__text">${rich(q.q)}</h3>
            <ol class="ck__opts">${q.options.map((o, j) => `<li><button class="ck__opt" data-o="${j}"><span class="ck__l">${String.fromCharCode(65 + j)}</span><span>${rich(o)}</span></button></li>`).join("")}</ol>
            <p class="ck__why">${rich(q.why || "")}</p></div>
            <div class="ck__fix ck__demo"><p class="ck__fixh"><b>${esc(d.fixLabel || "Where to change it")}</b><span>${rich(q.fix.where || "")}</span></p><div class="ck__stage"></div></div>
          </article>` : `<article class="card ck__q ${d.oneAtATime ? "" : "rv"}" data-q="${i}">
            <p class="ck__n micro">Question ${i + 1}</p>
            <h3 class="ck__text">${rich(q.q)}</h3>
            <ol class="ck__opts">${q.options.map((o, j) => `<li><button class="ck__opt" data-o="${j}"><span class="ck__l">${String.fromCharCode(65 + j)}</span><span>${rich(o)}</span></button></li>`).join("")}</ol>
            ${q.fix ? `<div class="ck__foot"><p class="ck__why">${rich(q.why || "")}</p>
              <div class="ck__fix"><p class="ck__fixh"><b>${esc(d.fixLabel || "Where to change it")}</b><span>${rich(q.fix.where || "")}</span></p>
                <div class="ck__fixc">${(q.fix.lines || []).map((l) => `<div class="${l.del != null ? "is-del" : l.add != null ? "is-add" : ""}"><i>${l.del != null ? "−" : l.add != null ? "+" : ""}</i><span>${rich(l.del != null ? l.del : l.add != null ? l.add : l.text || "")}</span></div>`).join("")}</div></div></div>`
              : `<p class="ck__why">${rich(q.why || "")}</p>`}
          </article>`)
          .join("")}</div>
      </div>`;
    },
    mount(el, d) {
      const qs = d.questions || [];
      const cards = [...el.querySelectorAll(".ck__q")];
      const demos = [];
      const reveal = (i, picked, animate) => {
        const q = qs[i], c = cards[i];
        c.classList.add("is-revealed");
        if (q.fix && q.fix.demo && !demos[i]) demos[i] = W.Demos.run(c.querySelector(".ck__stage"), q.fix.demo);
        c.querySelectorAll(".ck__opt").forEach((b) => {
          const j = +b.dataset.o;
          b.classList.toggle("is-right", j === q.answer);
          b.classList.toggle("is-wrong", picked != null && j === picked && j !== q.answer);
        });
        const why = c.querySelectorAll(".ck__why, .ck__fix");
        animate && !RM() ? g.fromTo(why, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.25, ease: "power3.out" }) : g.set(why, { autoAlpha: 1 });
      };
      const hide = (i) => {
        const c = cards[i];
        c.classList.remove("is-revealed");
        if (demos[i]) { demos[i].kill(); demos[i] = null; }
        c.querySelectorAll(".ck__opt").forEach((b) => b.classList.remove("is-right", "is-wrong"));
        g.set(c.querySelectorAll(".ck__why, .ck__fix"), { autoAlpha: 0 });
      };
      cards.forEach((c, i) => c.querySelectorAll(".ck__opt").forEach((b) => (b.onclick = () => reveal(i, +b.dataset.o, true))));
      if (d.oneAtATime) {
        // One question at a time: → shows the answer, the next → moves to the next question
        const dots = [...el.querySelectorAll(".ck__dot")];
        let cur = -1;
        const showQ = (i, animate) => {
          if (i !== cur) {
            cards.forEach((c, j) => { c.classList.toggle("is-cur", j === i); if (j !== i) g.set(c, { autoAlpha: 0 }); });
            if (animate && !RM()) g.fromTo(cards[i], { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" });
            else g.set(cards[i], { autoAlpha: 1, y: 0 });
            cur = i;
          }
          dots.forEach((x, j) => { x.classList.toggle("is-cur", j === i); x.classList.toggle("is-done", j < i); });
        };
        dots.forEach((x) => (x.onclick = (e) => { e.stopPropagation(); hide(+x.dataset.i); showQ(+x.dataset.i, true); }));
        const sync1 = (b, animate) => {
          const i = Math.min(qs.length - 1, Math.floor(b / 2));
          showQ(i, animate);
          b % 2 === 1 ? reveal(i, null, animate) : hide(i);
        };
        return { builds: qs.length * 2 - 1, onEnter: (b) => { cur = -1; sync1(b, false); }, onBuild: (b) => sync1(b, true) };
      }
      const sync = (b, prev, animate) => qs.forEach((_, i) => (i < b ? (i >= prev || !animate) && reveal(i, null, animate) : hide(i)));
      return { builds: qs.length, onEnter: (b) => sync(b, 0, false), onBuild: (b, prev) => sync(b, prev, true) };
    }
  };
})();
