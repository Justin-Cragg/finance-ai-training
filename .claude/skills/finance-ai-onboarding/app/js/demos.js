/* Built-in animated demos for the explorer's "In practice" box. They are data-driven: a part sets
 *   demo: { type: "search", scenes: [ ... ] }
 * and the matching animation plays, looping until the part is closed. Types and fields are listed in
 * references/content-schema.md → "Demos". Add your own with WORKSHOP.Demos.register("name", (host, spec) => ({ kill() {} })).
 * A real recording (part.media) always replaces the demo. */
(function () {
  const W = window.WORKSHOP;
  const g = window.gsap;

  function stageIn(host, html) {
    const box = document.createElement("div");
    box.className = "dm";
    box.innerHTML = html;
    host.appendChild(box);
    return box;
  }
  const $ = (box, s) => box.querySelector(s);
  const $$ = (box, s) => [...box.querySelectorAll(s)];
  /** Show which scene is playing in the panel's demo tag ("In practice · <label>"). */
  const sceneTag = (host, label) => {
    const tag = host.querySelector(".ap__demo-tag");
    if (!tag) return;
    if (!tag.dataset.base) tag.dataset.base = tag.textContent;
    tag.textContent = label ? `${tag.dataset.base} · ${label}` : tag.dataset.base;
  };
  const done = (box, tl, host) => ({ kill() { tl && tl.kill(); box.remove(); host && sceneTag(host, ""); } });
  const scenesOf = (spec) => (spec.scenes && spec.scenes.length ? spec.scenes : [spec]);

  /** Type text into an element over `dur` seconds (adds to timeline). */
  const typeInto = (tl, el, text, dur, at) => {
    const o = { n: 0 };
    tl.to(o, { n: text.length, duration: dur, ease: "none", onUpdate: () => (el.textContent = text.slice(0, Math.round(o.n))) }, at);
  };

  const TYPES = {
    /* loop: a reasoning ring with a running log.
     * { ring: ["Reason","Act","Observe"], center: "LLM", steps: [["Reason", "text"], ["Act", "text"], …] } */
    loop(host, spec) {
      const ring = (spec.ring || ["Reason", "Act", "Observe"]).slice(0, 3);
      const steps = spec.steps || [];
      const box = stageIn(host, `
        <div class="dm-llm">
          <div class="dm-llm__ring">${ring.map((s, i) => `<span class="dm-llm__st" data-s="${W.esc(s)}" style="--i:${i}">${W.esc(s)}</span>`).join("")}<i class="dm-llm__dot"></i><b>${W.esc(spec.center || "")}</b></div>
          <div class="dm-llm__log"></div>
        </div>`);
      if (W.reducedMotion()) { $(box, ".dm-llm__log").innerHTML = steps.map(([k, t]) => `<p><em>${W.esc(k)}</em> ${W.esc(t)}</p>`).join(""); return done(box); }
      const log = $(box, ".dm-llm__log");
      const tl = g.timeline({ repeat: -1, repeatDelay: 1.2, onRepeat: () => (log.innerHTML = "") });
      tl.call(() => (log.innerHTML = ""));
      steps.forEach(([k, t], i) => {
        tl.call(() => {
          $$(box, ".dm-llm__st").forEach((s) => s.classList.toggle("on", s.dataset.s === k));
          const p = document.createElement("p");
          p.innerHTML = `<em>${W.esc(k)}</em> <span></span>`;
          log.appendChild(p);
          if (log.children.length > 4) log.firstElementChild.remove();
          const span = p.querySelector("span");
          const o = { n: 0 };
          g.to(o, { n: t.length, duration: Math.min(1.4, t.length * 0.022), ease: "none", onUpdate: () => (span.textContent = t.slice(0, Math.round(o.n))) });
        }, null, i * 2);
        tl.to($(box, ".dm-llm__dot"), { rotate: "+=120", duration: 0.8, ease: "power2.inOut" }, i * 2);
      });
      tl.to({}, { duration: 1.5 });
      return done(box, tl);
    },

    /* search: a question, three sources scanned, the relevant ones light up, a cited answer.
     * { scenes: [{ label, q, docs: ["A","B","C"], hit: [0,1], ans, cite }] }  (or one scene's fields directly) */
    search(host, spec) {
      const scenes = scenesOf(spec);
      const box = stageIn(host, `
        <div class="dm-kn">
          <div class="dm-bubble dm-bubble--q"></div>
          <div class="dm-kn__docs">
            ${[0, 1, 2].map(() => `<div class="dm-doc"><b></b><i></i><i class="hl"></i><i></i></div>`).join("")}
            <span class="dm-kn__scan"></span>
          </div>
          <div class="dm-bubble dm-bubble--a"><span class="t"></span><cite></cite></div>
        </div>`);
      box.classList.add("dm--log");
      const docs = $$(box, ".dm-doc");
      const fill = (s) => {
        sceneTag(host, s.label);
        $(box, ".dm-bubble--q").textContent = s.q || "";
        docs.forEach((d, i) => (d.querySelector("b").textContent = (s.docs || [])[i] || ""));
        $(box, "cite").textContent = s.cite || "";
        $(box, ".t").textContent = "";
      };
      if (W.reducedMotion()) { fill(scenes[0]); $(box, ".t").textContent = scenes[0].ans || ""; return done(box, null, host); }
      const tl = g.timeline({ repeat: -1, repeatDelay: 1.2 });
      scenes.forEach((s) => {
        const hitIdx = s.hit || [0];
        const hits = hitIdx.map((i) => docs[i]).filter(Boolean);
        const misses = docs.filter((_, i) => !hitIdx.includes(i));
        tl.call(() => fill(s))
          .set(docs, { clearProps: "transform,borderColor,opacity,visibility" })
          .set($$(box, ".dm-doc .hl"), { backgroundColor: "rgba(134,188,37,0)" })
          .set($$(box, ".dm-bubble"), { autoAlpha: 0 })
          .set($(box, ".dm-bubble--a"), { display: "none" })
          .fromTo($(box, ".dm-bubble--q"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 })
          .fromTo(docs, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.5 }, "+=0.2")
          .fromTo($(box, ".dm-kn__scan"), { left: "0%", autoAlpha: 1 }, { left: "100%", duration: 1.2, ease: "power1.inOut" })
          .to($(box, ".dm-kn__scan"), { autoAlpha: 0, duration: 0.2 })
          .to(hits, { y: -6, borderColor: "#86BC25", duration: 0.4, stagger: 0.1 }, "<")
          .to(misses.length ? misses : {}, { autoAlpha: 0.35, duration: 0.4 }, "<")
          .to(hits.map((d) => d.querySelector(".hl")), { backgroundColor: "rgba(134,188,37,.9)", duration: 0.4, stagger: 0.1 }, "<")
          .set($(box, ".dm-bubble--a"), { display: "block" }, "+=0.2")
          .fromTo($(box, ".dm-bubble--a"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4 });
        typeInto(tl, $(box, ".t"), s.ans || "", 1.6, ">");
        tl.fromTo($(box, "cite"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
          .to({}, { duration: 2.4 })
          .to($$(box, ".dm-bubble, .dm-doc"), { autoAlpha: 0, duration: 0.4 });
      });
      return done(box, tl, host);
    },

    /* remember: something said once is stored, then applied later without being asked.
     * { before: { when: "Monday", text }, store: { label: "Memory", chip }, after: { when: "Thursday", q, a } }
     * `a` may use <strong>. */
    remember(host, spec) {
      const b = spec.before || {}, st = spec.store || {}, a = spec.after || {};
      const box = stageIn(host, `
        <div class="dm-mem">
          <div class="dm-mem__col">
            <span class="dm-mem__day">${W.esc(b.when || "")}</span>
            <div class="dm-bubble dm-bubble--q">${W.esc(b.text || "")}</div>
          </div>
          <div class="dm-mem__store"><span class="micro">${W.esc(st.label || "Memory")}</span><div class="dm-chip">${W.esc(st.chip || "")}</div></div>
          <div class="dm-mem__col">
            <span class="dm-mem__day">${W.esc(a.when || "")}</span>
            <div class="dm-bubble dm-bubble--q dm-q2">${W.esc(a.q || "")}</div>
            <div class="dm-bubble dm-bubble--a">${W.rich(a.a || "")}</div>
          </div>
        </div>`);
      if (W.reducedMotion()) return done(box);
      const [c1, c2] = $$(box, ".dm-mem__col");
      const chip = $(box, ".dm-chip");
      const tl = g.timeline({ repeat: -1, repeatDelay: 1.2 });
      tl.set([c1.children, c2.children, chip], { autoAlpha: 0 })
        .to(c1.children, { autoAlpha: 1, stagger: 0.25, duration: 0.5 })
        .fromTo(chip, { autoAlpha: 0, x: -40, scale: 0.8 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.7, ease: "back.out(1.7)" }, "+=0.5")
        .to(c1, { autoAlpha: 0.35, duration: 0.4 }, "+=0.6")
        .to($(c2, ".dm-mem__day"), { autoAlpha: 1, duration: 0.4 })
        .to($(c2, ".dm-q2"), { autoAlpha: 1, duration: 0.5 })
        .to(chip, { boxShadow: "0 0 0 6px rgba(134,188,37,.35)", duration: 0.35, yoyo: true, repeat: 1 }, "+=0.3")
        .to($(c2, ".dm-bubble--a"), { autoAlpha: 1, duration: 0.5 })
        .to({}, { duration: 2.2 })
        .to([c1, c2, chip], { autoAlpha: 0, duration: 0.4 })
        .set([c1, c2], { autoAlpha: 1 });
      return done(box, tl);
    },

    /* checklist: a document card loads and its steps tick off one by one.
     * { file: "SKILL.md", badge: "loaded on demand", meta: "line 1<br>line 2", steps: ["…", "…"] } */
    checklist(host, spec) {
      const steps = spec.steps || [];
      const box = stageIn(host, `
        <div class="dm-sk">
          <div class="dm-sk__file">
            <div class="dm-sk__hd"><span>${W.esc(spec.file || "")}</span>${spec.badge ? `<em class="dm-sk__badge">${W.esc(spec.badge)}</em>` : ""}</div>
            ${spec.meta ? `<p class="dm-sk__meta">${W.rich(spec.meta)}</p>` : ""}
            <ol>${steps.map((s) => `<li><i>${W.icon("check")}</i>${W.esc(s)}</li>`).join("")}</ol>
          </div>
        </div>`);
      if (W.reducedMotion()) { $$(box, "li").forEach((l) => l.classList.add("on")); return done(box); }
      const tl = g.timeline({ repeat: -1, repeatDelay: 1 });
      tl.call(() => $$(box, "li").forEach((l) => l.classList.remove("on")))
        .fromTo($(box, ".dm-sk__file"), { autoAlpha: 0, y: 20, rotateX: 18 }, { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.8, ease: "power3.out" });
      if (spec.badge) tl.fromTo($(box, ".dm-sk__badge"), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, "-=0.2");
      tl.fromTo($$(box, "li"), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, stagger: 0.1, duration: 0.4 }, "-=0.1");
      $$(box, "li").forEach((l, i) => tl.call(() => l.classList.add("on"), null, `+=${i ? 0.55 : 0.4}`));
      tl.to({}, { duration: 2 }).to($(box, ".dm-sk__file"), { autoAlpha: 0, y: -12, duration: 0.4 });
      return done(box, tl);
    },

    /* calls: a terminal-style log of requests and responses, typed out line by line (max 4 lines per scene).
     * { scenes: [{ label, lines: [ { dir: "out", text }, { dir: "in", text: "multi\nline" }, { dir: "out", text, badge, ok: true } ] }] }
     * dir "out" = request (→ call), "in" = response (← result). `k` overrides the prefix. ok:true = green badge, else amber. */
    calls(host, spec) {
      const scenes = scenesOf(spec);
      const max = Math.min(4, Math.max(...scenes.map((s) => (s.lines || []).length)));
      const box = stageIn(host, `<div class="dm-tl">${Array.from({ length: max }, () =>
        `<div class="dm-tl__line"><span class="k"></span><span class="c"></span><pre class="c"></pre><em class="dm-tl__appr"></em></div>`).join("")}</div>`);
      box.classList.add("dm--log");
      const rows = $$(box, ".dm-tl__line");
      const fill = (s, full) => {
        sceneTag(host, s.label);
        rows.forEach((r, i) => {
          const ln = (s.lines || [])[i];
          r.style.display = ln && full ? "flex" : "none";
          if (!ln) return;
          const inbound = ln.dir === "in";
          r.className = `dm-tl__line ${inbound ? "in" : "out"}`;
          r.querySelector(".k").textContent = ln.k || (inbound ? "← result" : "→ call");
          const [span, pre] = r.querySelectorAll(".c");
          span.style.display = inbound ? "none" : "";
          pre.style.display = inbound ? "" : "none";
          span.textContent = pre.textContent = full ? ln.text || "" : "";
          const badge = r.querySelector(".dm-tl__appr");
          badge.textContent = ln.badge || "";
          badge.style.display = ln.badge ? "" : "none";
          badge.classList.toggle("ok", !!ln.ok);
        });
      };
      if (W.reducedMotion()) { fill(scenes[0], true); return done(box, null, host); }
      const tl = g.timeline({ repeat: -1, repeatDelay: 1.2 });
      scenes.forEach((s) => {
        const lines = (s.lines || []).slice(0, max);
        tl.call(() => fill(s, false)).set(rows, { autoAlpha: 0 }).set($$(box, ".dm-tl__appr"), { autoAlpha: 0 });
        lines.forEach((ln, i) => {
          const r = rows[i];
          const target = r.querySelectorAll(".c")[ln.dir === "in" ? 1 : 0];
          tl.set(r, { display: "flex" }, i ? "+=0.5" : ">").to(r, { autoAlpha: 1, duration: 0.3 });
          typeInto(tl, target, ln.text || "", Math.min(1.2, 0.3 + (ln.text || "").length * 0.02), ">");
          if (ln.badge) tl.fromTo(r.querySelector(".dm-tl__appr"), { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(2)" });
        });
        tl.to({}, { duration: 2.4 }).to(rows, { autoAlpha: 0, duration: 0.4 });
      });
      return done(box, tl, host);
    },

    /* hub: one centre wired out to up to four systems, with packets flowing.
     * { center: "Agent", centerSub: "MCP", systems: ["ERP","SharePoint","Outlook","Database"], caption } */
    hub(host, spec) {
      const sys = (spec.systems || []).slice(0, 4);
      const box = stageIn(host, `
        <div class="dm-mcp">
          <svg viewBox="0 0 320 170" class="dm-mcp__svg" preserveAspectRatio="none">
            ${sys.map((_, i) => `<path class="dm-mcp__wire" d="M160 85 C ${i < 2 ? 110 : 210} 85, ${i < 2 ? 90 : 230} ${i % 2 ? 140 : 30}, ${i < 2 ? 55 : 265} ${i % 2 ? 140 : 30}"/>`).join("")}
            ${sys.map(() => `<circle class="dm-mcp__pkt" r="3.5" cx="160" cy="85"/>`).join("")}
          </svg>
          <div class="dm-mcp__hub"><b>${W.esc(spec.center || "")}</b><span>${W.esc(spec.centerSub || "")}</span></div>
          ${sys.map((n, i) => `<div class="dm-mcp__sys s${i}"><i>${W.icon(spec.icon || "mcp")}</i>${W.esc(n)}</div>`).join("")}
          ${spec.caption ? `<p class="dm-mcp__cap micro">${W.esc(spec.caption)}</p>` : ""}
        </div>`);
      if (W.reducedMotion()) return done(box);
      const wires = $$(box, ".dm-mcp__wire");
      const pkts = $$(box, ".dm-mcp__pkt");
      const tiles = $$(box, ".dm-mcp__sys");
      wires.forEach((w) => { const L = w.getTotalLength(); w.style.strokeDasharray = L; w.style.strokeDashoffset = L; w.dataset.len = L; });
      const tl = g.timeline({ repeat: -1, repeatDelay: 0.8 });
      tl.set(tiles, { autoAlpha: 0.25, scale: 0.92 })
        .set(pkts, { autoAlpha: 0 })
        .set(wires, { strokeDashoffset: (i, w) => w.dataset.len })
        .fromTo($(box, ".dm-mcp__hub"), { scale: 0.8, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6, ease: "back.out(1.8)" });
      wires.forEach((w, i) => {
        tl.to(w, { strokeDashoffset: 0, duration: 0.55, ease: "power2.out" }, `>-0.15`)
          .to(tiles[i], { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, "<0.35");
      });
      wires.forEach((w, i) => {
        const L = +w.dataset.len, o = { p: 0 };
        tl.set(pkts[i], { autoAlpha: 1 }, 3 + i * 0.35).to(o, {
          p: 1, duration: 0.9, ease: "power1.inOut",
          onUpdate: () => { const pt = w.getPointAtLength(L * o.p); pkts[i].setAttribute("cx", pt.x); pkts[i].setAttribute("cy", pt.y); }
        }, 3 + i * 0.35).set(pkts[i], { autoAlpha: 0 });
      });
      tl.to({}, { duration: 1.8 });
      return done(box, tl);
    }
  };

  const typeOf = (spec) => (typeof spec === "string" ? spec : spec && spec.type);

  W.Demos = {
    types: TYPES,
    has: (spec) => !!TYPES[typeOf(spec)],
    run(host, spec) {
      const fn = TYPES[typeOf(spec)];
      if (!fn) return null;
      try { return fn(host, typeof spec === "string" ? {} : spec); }
      catch (e) { console.error("demo failed", spec, e); return null; }
    },
    register(name, fn) { TYPES[name] = fn; }
  };
  (W._demoQueue || []).forEach(([name, fn]) => (TYPES[name] = fn));
})();
