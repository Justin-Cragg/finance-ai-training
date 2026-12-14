/* Layered diagram: rows ("lanes") of nodes, an animated step-through flow (one step per → press),
 * an optional controls band, and an optional tag overlay (press T or the toggle) that colour-codes nodes.
 * Field reference: references/content-schema.md → "diagram". */
(function () {
  const W = window.WORKSHOP;
  const g = window.gsap;
  const { esc, rich } = W;

  const TAG_COLOURS = 6; // --tag-1 … --tag-6 in css/diagram.css
  const tagsOf = (n) => [].concat(n.tags || n.part || []);

  /** Tag legend: an array of { id, label }, or the name of an explorer model (its core + parts become the tags). */
  function legendOf(d) {
    let t = d.tags;
    if (typeof t === "string") {
      const m = W.models[t];
      t = m ? [m.core, ...(m.parts || [])].filter(Boolean).map((p) => ({ id: p.id, label: p.short || p.name })) : [];
    }
    return (t || []).map((x, i) => ({ ...x, c: (i % TAG_COLOURS) + 1 }));
  }

  function nodeHtml(n, legend) {
    const tags = tagsOf(n);
    const first = legend.find((l) => l.id === tags[0]);
    return `<div class="anode${n.detail ? " has-detail" : ""}" data-id="${esc(n.id)}" data-tags="${esc(tags.join(" "))}" ${first ? `style="--pc:var(--tag-${first.c})"` : ""}>
      <span class="anode__ico">${n.logo ? W.logo(n.logo) : W.icon(n.icon || "spark")}</span>
      <span class="anode__txt"><b>${esc(n.title)}</b>${n.sub ? `<small>${esc(n.sub)}</small>` : ""}</span>
      ${tags.length ? `<span class="anode__tags">${tags.map((id) => {
        const l = legend.find((x) => x.id === id);
        return `<i class="ptag" style="--pc:var(--tag-${l ? l.c : 1})">${esc(l ? l.label : id)}</i>`;
      }).join("")}</span>` : ""}
    </div>`;
  }

  W.Diagram = {
    render(d) {
      const legend = legendOf(d);
      const lvl = d.level || 0;
      const controls = d.controls || (d.governance ? { items: d.governance } : null);
      const eyebrow = d.eyebrow || d.tier || "";
      return `
      <div class="arch">
        <header class="arch__head">
          <div class="arch__titles">
            ${eyebrow || lvl ? `<p class="eyebrow rv"><span class="arch__tier">${rich(eyebrow)}</span>${lvl ? `<span class="level" title="${esc(d.levelLabel || "Level")} ${lvl} of 3">${[1, 2, 3].map((i) => `<i class="${i <= lvl ? "on" : ""}"></i>`).join("")}</span>` : ""}</p>` : ""}
            <h2 class="h3 arch__title split">${rich(d.title || "")}</h2>
            ${d.lede ? `<p class="arch__lede rv">${rich(d.lede)}</p>` : ""}
          </div>
          <div class="arch__tools rv">
            <div class="logo-row">${W.logos(d.logos)}</div>
            ${legend.length ? `<button class="pill-btn" data-tags-btn aria-pressed="false">${W.icon(d.tagIcon || "spark")} ${esc(d.tagButton || "Show tags")} <kbd>T</kbd></button>` : ""}
          </div>
        </header>
        <div class="arch__body ${(d.flow || []).length ? "" : "arch__body--noflow"}">
          <div class="arch__diagram">
            <svg class="arch__wires" aria-hidden="true"><g class="w-old"></g><g class="w-cur"></g><circle class="w-pkt" r="6"/></svg>
            ${(d.lanes || [])
              .map((l) => `<div class="lane rv"><div class="lane__label">${esc(l.label || "")}</div><div class="lane__nodes">${(l.nodes || []).map((n) => nodeHtml(n, legend)).join("")}</div></div>`)
              .join("")}
            ${controls ? `<div class="gov rv"><div class="gov__label">${W.icon(controls.icon || "shield")} ${esc(controls.label || "Governance & controls")}</div><ul>${(controls.items || []).map((x) => `<li>${rich(x)}</li>`).join("")}</ul></div>` : ""}
          </div>
          ${(d.flow || []).length ? `<aside class="arch__flow scrollable">
            <p class="micro muted rv">${esc(d.walkLabel || "Walk-through · press →")}</p>
            <ol>${d.flow.map((f, i) => `<li data-i="${i + 1}" class="rv"><span class="fl__n">${i + 1}</span><span>${rich(f.label)}</span></li>`).join("")}</ol>
            <div class="arch__info" hidden></div>
          </aside>` : ""}
        </div>
        ${legend.length ? `<div class="arch__legend">${legend.map((l) => `<span class="ptag" style="--pc:var(--tag-${l.c})">${esc(l.label)}</span>`).join("")}</div>` : ""}
      </div>`;
    },

    mount(el, d) {
      const root = el.querySelector(".arch");
      const diagram = el.querySelector(".arch__diagram");
      const svg = el.querySelector(".arch__wires");
      const gOld = svg.querySelector(".w-old");
      const gCur = svg.querySelector(".w-cur");
      const pkt = svg.querySelector(".w-pkt");
      const flow = d.flow || [];
      const nodes = Object.fromEntries([...el.querySelectorAll(".anode")].map((n) => [n.dataset.id, n]));
      const steps = [...el.querySelectorAll(".arch__flow li")];
      const btn = el.querySelector("[data-tags-btn]");
      let tl = null;

      // Warn early about typos in flow paths: the step would silently draw nothing.
      flow.forEach((f, i) => (f.path || []).forEach((id) => { if (!nodes[id]) console.warn(`diagram "${d.title}": flow step ${i + 1} references unknown node "${id}"`); }));

      const rel = (node) => {
        let x = 0, y = 0, n = node;
        while (n && n !== diagram) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        return { x, y, w: node.offsetWidth, h: node.offsetHeight };
      };
      const segment = (a, b) => {
        const A = rel(a), B = rel(b);
        const ac = { x: A.x + A.w / 2, y: A.y + A.h / 2 }, bc = { x: B.x + B.w / 2, y: B.y + B.h / 2 };
        if (Math.abs(ac.y - bc.y) > Math.min(A.h, B.h) * 0.6) {
          const down = bc.y > ac.y;
          const p1 = { x: ac.x, y: down ? A.y + A.h : A.y }, p2 = { x: bc.x, y: down ? B.y : B.y + B.h };
          const dy = (p2.y - p1.y) / 2;
          return `M${p1.x} ${p1.y}C${p1.x} ${p1.y + dy} ${p2.x} ${p2.y - dy} ${p2.x} ${p2.y}`;
        }
        const right = bc.x > ac.x;
        const p1 = { x: right ? A.x + A.w : A.x, y: ac.y }, p2 = { x: right ? B.x : B.x + B.w, y: bc.y };
        const dx = (p2.x - p1.x) / 2;
        return `M${p1.x} ${p1.y}C${p1.x + dx} ${p1.y} ${p2.x - dx} ${p2.y} ${p2.x} ${p2.y}`;
      };
      const pathFor = (ids) => {
        const ns = ids.map((id) => nodes[id]).filter(Boolean);
        let dstr = "";
        for (let i = 0; i < ns.length - 1; i++) if (ns[i] !== ns[i + 1]) dstr += segment(ns[i], ns[i + 1]);
        return dstr;
      };
      const mk = (dstr, cls) => {
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", dstr);
        p.setAttribute("class", cls);
        return p;
      };
      const size = () => {
        svg.setAttribute("width", diagram.offsetWidth);
        svg.setAttribute("height", diagram.offsetHeight);
        svg.setAttribute("viewBox", `0 0 ${diagram.offsetWidth} ${diagram.offsetHeight}`);
      };

      function render(b, animate) {
        if (tl) { tl.kill(); tl = null; }
        size();
        gOld.innerHTML = "";
        gCur.innerHTML = "";
        g.set(pkt, { autoAlpha: 0 });
        Object.values(nodes).forEach((n) => n.classList.remove("is-hot", "is-visited"));
        steps.forEach((s, i) => { s.classList.toggle("is-done", i + 1 < b); s.classList.toggle("is-cur", i + 1 === b); });
        root.classList.toggle("is-walking", b > 0);
        for (let i = 0; i < b; i++) {
          const ids = flow[i].path || [];
          ids.forEach((id) => nodes[id] && nodes[id].classList.add(i === b - 1 ? "is-hot" : "is-visited"));
          if (i < b - 1) { const ds = pathFor(ids); if (ds) gOld.appendChild(mk(ds, "w-path w-path--old")); }
        }
        if (b > 0) {
          const ids = flow[b - 1].path || [];
          ids.forEach((id) => nodes[id] && nodes[id].classList.remove("is-visited"));
          const ds = pathFor(ids);
          if (!ds) return;
          const p = mk(ds, "w-path w-path--cur");
          gCur.appendChild(p);
          const L = p.getTotalLength();
          if (!animate || W.reducedMotion()) return;
          p.style.strokeDasharray = L;
          p.style.strokeDashoffset = L;
          const o = { t: 0 };
          const segs = Math.max(1, ids.length - 1);
          tl = g.timeline()
            .to(p, { strokeDashoffset: 0, duration: 0.55 * segs + 0.2, ease: "power2.inOut" }, 0)
            .set(pkt, { autoAlpha: 1 }, 0)
            .to(o, {
              t: 1, duration: 0.55 * segs + 0.2, ease: "power2.inOut",
              onUpdate: () => { const pt = p.getPointAtLength(L * o.t); pkt.setAttribute("cx", pt.x); pkt.setAttribute("cy", pt.y); }
            }, 0)
            .to(pkt, { autoAlpha: 0, scale: 2.2, transformOrigin: "50% 50%", duration: 0.4 })
            .set(pkt, { scale: 1 })
            .call(() => p.style.removeProperty("stroke-dasharray"));
          const cur = steps[b - 1];
          const box = cur && cur.closest(".arch__flow");
          if (box && box.scrollHeight > box.clientHeight) cur.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
      }

      const toggleTags = () => {
        if (!btn) return;
        const on = !root.classList.contains("show-anat");
        root.classList.toggle("show-anat", on);
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", on);
        if (on && !W.reducedMotion()) g.fromTo(el.querySelectorAll(".anode:not([data-tags='']) .anode__tags"), { autoAlpha: 0, y: 4 }, { autoAlpha: 1, y: 0, stagger: 0.03, duration: 0.4 });
      };
      if (btn) btn.addEventListener("click", toggleTags);
      steps.forEach((s) => s.addEventListener("click", () => W.deck.setBuild(+s.dataset.i)));
      // Node detail: click a node that has `detail` to read what it is, in the walk-through panel
      const info = el.querySelector(".arch__info");
      const allNodes = (d.lanes || []).flatMap((l) => l.nodes || []);
      const closeInfo = () => { if (info) { info.hidden = true; Object.values(nodes).forEach((n) => n.classList.remove("is-sel")); } };
      if (info) Object.entries(nodes).forEach(([id, n]) => {
        const def = allNodes.find((x) => x.id === id);
        if (!def || !def.detail) return;
        n.addEventListener("click", (e) => {
          e.stopPropagation();
          if (n.classList.contains("is-sel")) return closeInfo();
          const x = def.detail;
          info.innerHTML = `<button class="arch__infox" aria-label="Close">×</button><p class="micro">${esc(x.kicker || def.sub || "")}</p><h4>${esc(def.title)}</h4>${x.body ? `<p>${rich(x.body)}</p>` : ""}${(x.points || []).length ? `<ul>${x.points.map((p) => `<li>${rich(p)}</li>`).join("")}</ul>` : ""}${x.risk ? `<p class="arch__risk">${rich(x.risk)}</p>` : ""}`;
          info.hidden = false;
          info.querySelector(".arch__infox").onclick = (ev) => { ev.stopPropagation(); closeInfo(); };
          Object.values(nodes).forEach((m) => m.classList.toggle("is-sel", m === n));
          if (!W.reducedMotion()) g.fromTo(info, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", clearProps: "opacity,transform" });
        });
      });
      window.addEventListener("keydown", (e) => {
        if ((e.key === "t" || e.key === "T" || e.key === "a" || e.key === "A") && el.classList.contains("is-active") && !e.metaKey && !e.ctrlKey) toggleTags();
      });

      return {
        builds: flow.length,
        onEnter(b) { render(b, false); },
        onBuild(b, prev) { render(b, b > prev); },
        onResize(b) { render(b, false); },
        onLeave() { if (tl) tl.kill(); closeInfo(); },
        onEscape() { if (info && !info.hidden) { closeInfo(); return true; } return false; }
      };
    }
  };
})();
