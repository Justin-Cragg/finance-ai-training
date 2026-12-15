/* Explorer: a Vitruvian-style blueprint of one concept (a core surrounded by 3–8 parts),
 * click-or-press to dissect each part, with an optional "lens" switcher (e.g. platform, sector, maturity level)
 * that changes what each part is called.
 *
 * Data: a model object, either inline in the slide's data or registered once with
 *   WORKSHOP.model("agent", { ... })   and referenced from slides as   data: { model: "agent" }
 * Field reference: references/content-schema.md → "Explorer model". */
(function () {
  const W = window.WORKSHOP;
  const g = window.gsap;
  const { esc, rich } = W;

  const VB = 800, CX = 400, CY = 390, R_NODE = 245, NODE_R = 50, CORE_R = 92;
  const rad = (d) => (d * Math.PI) / 180;
  const pct = (v) => (v / VB) * 100;
  const MAX_PARTS = 8;

  /** Short diagram label derived from a full lens term (first clause, no parentheses). */
  const shortTerm = (t = "") => t.split(" · ")[0].split(":")[0].replace(/\s*\(.*?\)\s*/g, " ").trim();

  const DEFAULT_LABELS = {
    eyebrow: "",
    heading: "",
    figure: "",
    figureSub: "",
    foot: "",
    mirror: "",
    demoTag: "In practice",
    sourcesTag: "Comes from",
    exampleTag: "Example",
    lensCaption: "Shown as",
    hint: "Press → to explore each part, or click one."
  };

  function setup(A) {
    const parts = (A.parts || []).slice(0, MAX_PARTS);
    const n = Math.max(parts.length, 1);
    const ang = parts.map((_, i) => -90 + (i * 360) / n);
    const pos = (i) => ({ x: CX + R_NODE * Math.cos(rad(ang[i])), y: CY + R_NODE * Math.sin(rad(ang[i])) });
    const L = { ...DEFAULT_LABELS, ...(A.labels || {}) };
    return { parts, pos, L, lenses: A.lenses || [] };
  }

  const iconFor = (p) => W.ICONS[p.icon] || W.ICONS[p.id] || W.ICONS.spark;

  function svg(A, S) {
    const { parts, pos, L } = S;
    const P = parts.map((_, i) => pos(i));
    const ticks = Array.from({ length: 72 }, (_, i) => {
      const a = rad(i * 5), r1 = 350, r2 = i % 6 === 0 ? 364 : 357;
      return `M${CX + r1 * Math.cos(a)} ${CY + r1 * Math.sin(a)}L${CX + r2 * Math.cos(a)} ${CY + r2 * Math.sin(a)}`;
    }).join("");
    const poly = P.length > 2 ? P.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("") + "Z" : "";
    const nerve = (p) => {
      const dx = p.x - CX, dy = p.y - CY, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
      return { x1: CX + ux * (CORE_R + 10), y1: CY + uy * (CORE_R + 10), x2: p.x - ux * (NODE_R + 6), y2: p.y - uy * (NODE_R + 6) };
    };
    const loop = A.loop || [];
    const loopR = CORE_R + 26;
    const core = A.core || {};

    return `
    <svg class="anat__svg" viewBox="0 0 ${VB} ${VB}" role="group" aria-label="${esc(A.aria || `${core.name || "Core"} surrounded by its parts`)}">
      <defs>
        <radialGradient id="anCore"><stop offset="0" stop-color="#86BC25" stop-opacity=".28"/><stop offset=".7" stop-color="#86BC25" stop-opacity=".05"/><stop offset="1" stop-color="#86BC25" stop-opacity="0"/></radialGradient>
        <path id="anLoopPath" d="M${CX} ${CY - loopR} a${loopR} ${loopR} 0 1 1 -0.01 0"/>
      </defs>

      <g class="an-cons">
        <circle class="dr" cx="${CX}" cy="${CY}" r="350"/>
        <rect class="dr" x="105" y="150" width="590" height="590"/>
        <path class="dr thin" d="M105 150L695 740M695 150L105 740"/>
        <path class="dr thin" d="M30 ${CY}H770M${CX} 22V782"/>
        <circle class="dr thin dash" cx="${CX}" cy="${CY}" r="${R_NODE}"/>
        <circle class="dr thin" cx="${CX}" cy="${CY}" r="168"/>
        <path class="dr ticks" d="${ticks}"/>
        ${poly ? `<path class="dr thin dash" d="${poly}"/>` : ""}
        <path class="dr thin" d="M105 760H695M105 752V768M695 752V768"/>
      </g>

      <g class="an-annot">
        ${L.figure ? `<text x="34" y="56" class="an-note">${esc(L.figure)}</text>` : ""}
        ${L.figureSub ? `<text x="34" y="78" class="an-note an-note--sm">${esc(L.figureSub)}</text>` : ""}
        ${L.foot ? `<text x="400" y="786" class="an-note an-note--sm" text-anchor="middle">${esc(L.foot)}</text>` : ""}
        ${L.mirror ? `<text x="766" y="770" class="an-note an-note--mirror" text-anchor="start" transform="translate(1532 0) scale(-1 1)">${esc(L.mirror)}</text>` : ""}
      </g>

      <g class="an-nerves">${P.map((p, i) => {
        const nv = nerve(p);
        return `<line class="dr nerve" data-i="${i}" x1="${nv.x1}" y1="${nv.y1}" x2="${nv.x2}" y2="${nv.y2}"/>`;
      }).join("")}</g>

      <g class="an-core an-hit" data-id="${esc(core.id || "core")}" tabindex="0" role="button" aria-label="${esc(core.name || "")}">
        <circle cx="${CX}" cy="${CY}" r="150" fill="url(#anCore)" class="an-core__halo"/>
        <circle class="an-core__ring an-spin" cx="${CX}" cy="${CY}" r="${loopR}"/>
        <circle class="an-core__body" cx="${CX}" cy="${CY}" r="${CORE_R}"/>
        <circle class="an-core__inner" cx="${CX}" cy="${CY}" r="${CORE_R - 12}"/>
        <text class="an-core__label" x="${CX}" y="${CY + 4}" text-anchor="middle">${esc(core.short || core.name || "")}</text>
        <text class="an-core__sub" x="${CX}" y="${CY + 30}" text-anchor="middle">${esc(core.tagline || "")}</text>
        <g class="an-loop">${loop.map((w, i) => `<text class="an-loop__t" dy="-6"><textPath href="#anLoopPath" startOffset="${(i / loop.length) * 100 + 4}%">${esc(w)} ›</textPath></text>`).join("")}</g>
        <circle class="an-core__orbit" r="5" cx="${CX}" cy="${CY - loopR}"/>
      </g>

      ${parts.map((p, i) => {
        const q = P[i];
        return `<g class="an-node an-hit" data-id="${esc(p.id)}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(p.name)}: ${esc(p.tagline || "")}">
          <circle class="an-node__halo" cx="${q.x}" cy="${q.y}" r="${NODE_R + 16}"/>
          <circle class="an-node__body" cx="${q.x}" cy="${q.y}" r="${NODE_R}"/>
          <circle class="an-node__inner" cx="${q.x}" cy="${q.y}" r="${NODE_R - 8}"/>
          <g class="an-node__ico" transform="translate(${q.x - 21} ${q.y - 21}) scale(1.75)">${iconFor(p)}</g>
          <text class="an-node__num" x="${q.x + NODE_R + 6}" y="${q.y - NODE_R + 10}">${esc(p.numeral || "")}</text>
        </g>`;
      }).join("")}
      <circle class="an-pulse" r="4" cx="${CX}" cy="${CY}" opacity="0"/>
    </svg>`;
  }

  function labels(A, S) {
    const core = A.core || {};
    return S.parts.map((p, i) => {
      const q = S.pos(i);
      const above = q.y < CY - 150;
      const top = above ? pct(q.y - NODE_R - 16) : pct(q.y + NODE_R + 16);
      return `<div class="an-label ${above ? "an-label--above" : ""}" data-id="${esc(p.id)}" style="left:${pct(q.x)}%;top:${top}%">
        <strong>${esc(p.name)}</strong>${p.tagline ? `<span class="an-label__tag">${esc(p.tagline)}</span>` : ""}<span class="an-label__term" data-term></span>
      </div>`;
    }).join("") + `<div class="an-label an-label--core" data-id="${esc(core.id || "core")}" style="left:50%;top:${pct(CY + CORE_R + 40)}%"><span class="an-label__term" data-term></span></div>`;
  }

  function panelOverview(A, S, lens) {
    const o = A.overview || {};
    const loop = o.showLoop === false ? [] : A.loop || [];
    const body = [].concat(o.body || []);
    return `
      ${o.eyebrow ? `<p class="eyebrow">${rich(o.eyebrow)}</p>` : ""}
      ${o.heading ? `<h3 class="h2 ap__title">${rich(o.heading)}<span class="dot">.</span></h3>` : ""}
      ${body[0] ? `<p class="ap__def">${rich(body[0])}</p>` : ""}
      ${loop.length ? `<ol class="ap__loop">${loop.map((w, i) => `<li><span>${i + 1}</span>${esc(w)}</li>`).join("")}</ol>` : ""}
      ${body.slice(1).map((b) => `<p class="ap__def">${rich(b)}</p>`).join("")}
      ${lens ? `<div class="ap__plat card">
        <div class="logo-row">${W.logos(lens.logos)}</div>
        <p><strong>${esc(lens.label)}</strong>${lens.products ? ` · ${esc(lens.products)}` : ""}</p>
        ${lens.blurb ? `<p class="micro muted">${esc(lens.blurb)}</p>` : ""}
      </div>` : ""}
      <p class="micro muted ap__hint">${esc(S.L.hint)}${S.lenses.length > 1 ? " Switch the view above." : ""}</p>`;
  }

  function panelPart(A, S, p, lensId) {
    const media = p.media
      ? /\.(mp4|webm)$/i.test(p.media)
        ? `<video src="${esc(p.media)}" autoplay muted loop playsinline></video>`
        : `<img src="${esc(p.media)}" alt="${esc(p.name)}: ${esc(S.L.demoTag)}">`
      : "";
    const hasDemo = media || (p.demo && W.Demos && W.Demos.has(p.demo));
    return `
      <p class="eyebrow">${p.numeral ? `Fig. ${esc(p.numeral)} · ` : ""}${esc(p.tagline || "")}</p>
      <h3 class="h2 ap__title">${esc(p.name)}<span class="dot">.</span></h3>
      ${p.definition ? `<p class="ap__def">${rich(p.definition)}</p>` : ""}
      ${p.analogy ? `<blockquote class="ap__analogy">“${rich(p.analogy)}”</blockquote>` : ""}
      ${p.sources ? `<div class="ap__src"><span class="micro">${esc(S.L.sourcesTag)}</span><div>${p.sources.map((x) => `<span>${rich(x)}</span>`).join("")}</div></div>` : ""}
      ${hasDemo ? `<div class="ap__demo">${media}<span class="ap__demo-tag micro">${esc(S.L.demoTag)}</span></div>` : ""}
      ${p.example ? `<div class="ap__ex"><span class="micro">${esc(S.L.exampleTag)}</span><p>${rich(p.example)}</p></div>` : ""}
      ${S.lenses.length > 1 ? `<div class="ap__terms" style="--lenses:${S.lenses.length}">${S.lenses
        .map((pl) => `<div class="ap__term ${pl.id === lensId ? "is-current" : ""}" data-plat="${esc(pl.id)}">
          ${pl.logos ? `<div class="logo-row">${W.logos(pl.logos, "logo--sm")}</div>` : ""}<span class="micro">${esc(pl.label)}</span><p>${esc(p.terms?.[pl.id] || "")}</p></div>`)
        .join("")}</div>` : ""}`;
  }

  W.Explorer = {
    render(d) {
      const A = W.resolveModel(d);
      if (!A) return `<p>Explorer: no model found. Set data.model to a name registered with WORKSHOP.model().</p>`;
      const S = setup(A);
      const eyebrow = d.eyebrow ?? S.L.eyebrow;
      const heading = d.heading ?? S.L.heading;
      return `
      <div class="anat ${S.lenses.length ? "" : "anat--nolens"}">
        <div class="anat__head">
          <div>
            ${eyebrow ? `<p class="eyebrow rv">${rich(eyebrow)}</p>` : ""}
            ${heading ? `<h2 class="h3 anat__title split">${rich(heading)}<span class="dot">.</span></h2>` : ""}
          </div>
          ${S.lenses.length > 1 ? `<div class="seg anat__seg rv" role="tablist" aria-label="${esc(A.lensLabel || "View")}">
            <span class="seg__thumb"></span>
            ${S.lenses.map((p, i) => `<button role="tab" data-plat="${esc(p.id)}" class="${i === 0 ? "is-on" : ""}">${esc(p.label)}</button>`).join("")}
          </div>` : ""}
        </div>
        <div class="anat__body">
          <figure class="anat__fig">
            <div class="anat__canvas">${svg(A, S)}${labels(A, S)}</div>
            <figcaption class="anat__cap micro"><span class="logo-row" data-cap-logos></span><span data-cap-text></span></figcaption>
          </figure>
          <aside class="anat__panel scrollable" aria-live="polite"><div class="ap"></div></aside>
        </div>
      </div>`;
    },

    mount(el, d) {
      const A = W.resolveModel(d);
      if (!A) return {};
      const S = setup(A);
      const core = A.core || { id: "core" };
      const order = [core.id || "core", ...S.parts.map((p) => p.id)];
      const byId = Object.fromEntries([core, ...S.parts].map((p) => [p.id || "core", p]));
      const svgEl = el.querySelector(".anat__svg");
      const panel = el.querySelector(".ap");
      const seg = el.querySelector(".anat__seg");
      const thumb = seg && seg.querySelector(".seg__thumb");
      const pulse = el.querySelector(".an-pulse");
      const orbit = el.querySelector(".an-core__orbit");
      let lens = S.lenses[0] ? S.lenses[0].id : null;
      let sel = null;
      let demo = null;
      let pulseTl = null;
      let orbitTl = null;
      let drawn = false;

      const strokes = [...svgEl.querySelectorAll(".dr")];
      strokes.forEach((s) => {
        let L = 1000;
        try { L = s.getTotalLength(); } catch (e) {}
        s.style.strokeDasharray = s.classList.contains("dash") ? "" : L;
        s.dataset.len = L;
      });

      const setThumb = () => {
        if (!seg) return;
        const b = seg.querySelector("button.is-on");
        if (!b) return;
        thumb.style.width = b.offsetWidth + "px";
        thumb.style.transform = `translateX(${b.offsetLeft - 4}px)`;
      };

      const setLens = (id, animate = true) => {
        lens = id;
        const P = S.lenses.find((p) => p.id === id);
        if (seg) seg.querySelectorAll("button").forEach((b) => b.classList.toggle("is-on", b.dataset.plat === id));
        setThumb();
        el.querySelectorAll(".an-label").forEach((lb) => {
          const part = byId[lb.dataset.id];
          const t = lb.querySelector("[data-term]");
          const txt = id ? shortTerm(part?.terms?.[id]) : "";
          if (animate && !W.reducedMotion()) {
            g.to(t, { autoAlpha: 0, y: -6, duration: 0.2, onComplete: () => { t.textContent = txt; g.fromTo(t, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" }); } });
          } else t.textContent = txt;
        });
        el.querySelector("[data-cap-logos]").innerHTML = P ? W.logos(P.logos, "logo--sm") : "";
        el.querySelector("[data-cap-text]").innerHTML = P ? `${esc(S.L.lensCaption)} <strong>${esc(P.label)}</strong>${P.products ? `: ${esc(P.products)}` : ""}` : "";
        if (sel) panel.querySelectorAll(".ap__term").forEach((t) => t.classList.toggle("is-current", t.dataset.plat === id));
        else if (panel.innerHTML) swapPanel(false);
        if (animate && !W.reducedMotion()) {
          g.fromTo(svgEl.querySelectorAll(".an-node__body, .an-core__body"), { strokeWidth: 3 }, { strokeWidth: 1.4, duration: 0.9, stagger: 0.05, ease: "power2.out" });
        }
      };

      const startPulse = (i) => {
        if (pulseTl) pulseTl.kill();
        g.set(pulse, { autoAlpha: 0 });
        if (i == null || W.reducedMotion()) return;
        const ln = svgEl.querySelector(`.nerve[data-i="${i}"]`);
        if (!ln) return;
        const x1 = +ln.getAttribute("x1"), y1 = +ln.getAttribute("y1"), x2 = +ln.getAttribute("x2"), y2 = +ln.getAttribute("y2");
        pulseTl = g.timeline({ repeat: -1, repeatDelay: 0.25 })
          .set(pulse, { attr: { cx: x1, cy: y1 }, autoAlpha: 1 })
          .to(pulse, { attr: { cx: x2, cy: y2 }, duration: 1.1, ease: "power1.inOut" })
          .to(pulse, { autoAlpha: 0, duration: 0.2 })
          .set(pulse, { attr: { cx: x2, cy: y2 }, autoAlpha: 1 })
          .to(pulse, { attr: { cx: x1, cy: y1 }, duration: 1.1, ease: "power1.inOut" })
          .to(pulse, { autoAlpha: 0, duration: 0.2 });
      };

      const runDemo = () => {
        if (demo) { demo.kill(); demo = null; }
        const host = panel.querySelector(".ap__demo");
        if (!host || host.querySelector("img,video")) return;
        const p = byId[sel];
        if (p && p.demo) demo = W.Demos.run(host, p.demo);
      };

      function swapPanel(animate = true) {
        const P = S.lenses.find((p) => p.id === lens);
        const html = sel ? panelPart(A, S, byId[sel], lens) : panelOverview(A, S, P);
        const apply = () => {
          panel.innerHTML = html;
          panel.parentElement.scrollTop = 0;
          runDemo();
          if (animate && !W.reducedMotion())
            g.fromTo(panel.children, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: "power3.out" });
        };
        if (animate && panel.innerHTML && !W.reducedMotion()) g.to(panel.children, { autoAlpha: 0, y: -10, duration: 0.2, stagger: 0.01, onComplete: apply });
        else apply();
      }

      const select = (id, animate = true) => {
        if (id === sel) return;
        sel = id;
        svgEl.classList.toggle("has-sel", !!id);
        el.querySelector(".anat__canvas").classList.toggle("has-sel", !!id);
        svgEl.querySelectorAll(".an-hit").forEach((n) => n.classList.toggle("is-active", n.dataset.id === id));
        el.querySelectorAll(".an-label").forEach((n) => n.classList.toggle("is-active", n.dataset.id === id));
        svgEl.querySelectorAll(".nerve").forEach((n) => n.classList.toggle("is-active", !!id && order.indexOf(id) - 1 === +n.dataset.i));
        const i = order.indexOf(id) - 1;
        startPulse(i >= 0 ? i : null);
        if (id && animate && !W.reducedMotion()) {
          const node = svgEl.querySelector(`.an-hit[data-id="${id}"] .an-node__body, .an-hit[data-id="${id}"] .an-core__body`);
          if (node) g.fromTo(node, { scale: 1.15, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.45)" });
        }
        swapPanel(animate);
      };

      // Clicking a part moves the deck build, so → continues from there.
      svgEl.querySelectorAll(".an-hit").forEach((n) => {
        const act = () => { const k = order.indexOf(n.dataset.id) + 1; W.deck.setBuild(sel === n.dataset.id ? 0 : k); };
        n.addEventListener("click", (e) => { e.stopPropagation(); act(); });
        n.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); act(); } });
      });
      el.querySelectorAll(".an-label").forEach((lb) => lb.addEventListener("click", () => W.deck.setBuild(order.indexOf(lb.dataset.id) + 1)));
      svgEl.addEventListener("click", () => sel && W.deck.setBuild(0));
      if (seg) seg.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => setLens(b.dataset.plat)));

      setLens(lens, false);

      const drawIn = () => {
        if (drawn || W.reducedMotion()) {
          strokes.forEach((s) => (s.style.strokeDashoffset = 0));
          g.set([...svgEl.querySelectorAll(".an-hit, .an-annot"), ...el.querySelectorAll(".an-label")], { clearProps: "opacity,visibility" });
          drawn = true;
          return;
        }
        drawn = true;
        strokes.forEach((s) => { if (!s.classList.contains("dash")) s.style.strokeDashoffset = s.dataset.len; });
        g.timeline()
          .fromTo(svgEl.querySelectorAll(".an-cons .dr"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, stagger: 0.05 }, 0)
          .to(svgEl.querySelectorAll(".an-cons .dr:not(.dash)"), { strokeDashoffset: 0, duration: 2.2, stagger: 0.12, ease: "power2.inOut" }, 0)
          .fromTo(svgEl.querySelector(".an-core"), { autoAlpha: 0, scale: 0.6, transformOrigin: "50% 50%" }, { autoAlpha: 1, scale: 1, duration: 1.2, ease: "power3.out" }, 0.5)
          .to(svgEl.querySelectorAll(".nerve"), { strokeDashoffset: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" }, 1.1)
          .fromTo(svgEl.querySelectorAll(".an-node"), { autoAlpha: 0, scale: 0.4, transformOrigin: "50% 50%" }, { autoAlpha: 1, scale: 1, duration: 0.9, stagger: 0.1, ease: "back.out(1.6)" }, 1.3)
          .fromTo(el.querySelectorAll(".an-label"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.08 }, 1.7)
          .fromTo(svgEl.querySelector(".an-annot"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 2)
          // hand opacity back to CSS so selection dimming works
          .set([...svgEl.querySelectorAll(".an-hit"), ...el.querySelectorAll(".an-label")], { clearProps: "opacity,visibility" });
      };

      const startOrbit = () => {
        if (orbitTl || W.reducedMotion()) return;
        const r = CORE_R + 26, o = { a: -90 };
        orbitTl = g.to(o, { a: 270, duration: 8, repeat: -1, ease: "none", onUpdate: () => { orbit.setAttribute("cx", CX + r * Math.cos(rad(o.a))); orbit.setAttribute("cy", CY + r * Math.sin(rad(o.a))); } });
      };

      return {
        builds: order.length,
        onEnter(b) {
          setThumb();
          drawIn();
          startOrbit();
          select(b ? order[b - 1] : null, false);
          if (!panel.innerHTML) swapPanel(false);
        },
        onBuild(b) { select(b ? order[b - 1] : null); },
        onLeave() {
          if (demo) { demo.kill(); demo = null; }
          if (pulseTl) pulseTl.kill();
          if (orbitTl) { orbitTl.kill(); orbitTl = null; }
          sel = "__reset__";
        },
        onResize: setThumb,
        onEscape() { if (sel) { W.deck.setBuild(0); return true; } return false; }
      };
    }
  };
})();
