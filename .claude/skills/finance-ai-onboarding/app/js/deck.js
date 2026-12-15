/* Deck engine: chapters → slides → builds. Transitions, keyboard/clicker, hash routing, chrome. */
(function () {
  const W = window.WORKSHOP;
  const g = window.gsap;
  const S = { slides: [], index: -1, build: 0, tl: null, wheelLock: 0, wheelAcc: 0 };
  /* Colour mode: "mixed" keeps each slide's own theme; "dark" or "light" forces the whole deck.
     Set the default in config.options.theme; L cycles it live and the choice is remembered. */
  const MODES = ["mixed", "dark", "light"];
  const MODE_LABEL = { mixed: "Mixed", dark: "Dark", light: "Light" };
  let mode = (() => {
    let m = null;
    try { m = localStorage.getItem("workshop-theme"); } catch (e) {}
    m = m || ((W.config && W.config.options) || {}).theme || "mixed";
    return MODES.includes(m) ? m : "mixed";
  })();
  const themeOf = (def) => (mode === "mixed" ? def.theme || "dark" : mode);
  function setMode(m) {
    mode = MODES.includes(m) ? m : "mixed";
    try { localStorage.setItem("workshop-theme", mode); } catch (e) {}
    S.slides.forEach((x) => {
      if (!x.el) return;
      x.el.classList.remove("theme-dark", "theme-light");
      x.el.classList.add("theme-" + themeOf(x.def));
    });
    const cur = S.slides[S.index];
    if (cur) document.body.dataset.theme = themeOf(cur.def);
    document.documentElement.dataset.mode = mode;
    const b = W.qs("#modeBtn");
    if (b) { b.querySelector("span").textContent = MODE_LABEL[mode]; b.setAttribute("aria-label", "Colour mode: " + MODE_LABEL[mode] + ". Press L to change."); }
    if (liveEl) liveEl.textContent = "Colour mode: " + MODE_LABEL[mode];
  }
  const cycleMode = () => setMode(MODES[(MODES.indexOf(mode) + 1) % MODES.length]);

  let stage, railEl, notesEl, overviewEl, helpEl, liveEl, blackEl, glowA, glowB;

  const cur = () => S.slides[S.index];
  const RM = () => W.reducedMotion();

  /* ---------------- Build the slide list ---------------- */
  function collect() {
    const on = W.config.chapters || {};
    W.chapters = W.chapters.filter((c) => on[c.id] !== false);
    W.chapters.forEach((ch, ci) => {
      ch.number = ci + 1;
      const list = [];
      if (ch.opener !== false)
        list.push({ layout: "chapter", title: ch.title, theme: ch.openerTheme || "dark", notes: ch.openerNotes, data: {} });
      // A slide with `requires: "<chapter id>"` is dropped when that chapter is switched off in config.chapters
      list.push(...(ch.slides || []).filter((sl) => sl && (!sl.requires || on[sl.requires] !== false)));
      ch._count = list.length;
      ch._start = S.slides.length;
      list.forEach((def, si) => S.slides.push({ def, ch, ci, si }));
    });
  }

  function mountAll() {
    S.slides.forEach((s, i) => {
      const def = s.def;
      const layout = W.layouts[def.layout];
      const el = document.createElement("section");
      el.className = `slide slide--${def.layout} theme-${themeOf(def)}`;
      el.setAttribute("aria-roledescription", "slide");
      el.setAttribute("aria-label", def.title || s.ch.title);
      el.dataset.index = i;
      const ctx = { chapter: s.ch, chapterIndex: s.ci, slideIndex: s.si, index: i, config: W.config, deck: API };
      let html;
      try {
        html = layout ? layout.render(def.data || {}, ctx, def) : `<p>Unknown layout “${W.esc(def.layout)}”</p>`;
      } catch (err) {
        console.error(err);
        html = `<p>Slide error in layout “${W.esc(def.layout)}”: ${W.esc(err.message)}</p>`;
      }
      el.innerHTML = `<div class="slide__inner">${html}</div>`;
      stage.appendChild(el);
      s.el = el;
      W.qsa(".split", el).forEach(W.splitWords);
      try {
        s.api = (layout && layout.mount && layout.mount(el, def.data || {}, ctx, def)) || {};
      } catch (err) {
        console.error(err);
        s.api = {};
      }
      const domBuilds = W.qsa("[data-build]", el).reduce((m, e) => Math.max(m, +e.dataset.build || 0), 0);
      s.builds = s.api.builds != null ? s.api.builds : domBuilds;
    });
  }

  /* ---------------- Entry + build animation ---------------- */
  const buildOf = (e) => +e.dataset.build || 0;

  function primeBuilds(s, b) {
    W.qsa("[data-build]", s.el).forEach((e) => {
      const show = buildOf(e) <= b;
      g.set(e, show ? { autoAlpha: 1, y: 0 } : hiddenState(e));
      e.classList.toggle("is-built", show);
    });
  }

  /* Builds wait "ghosted" (faint) so the layout is legible before it's revealed; data-build-hide hides fully. */
  const GHOST = 0.1;
  const hiddenState = (e) => (e.hasAttribute("data-build-hide") ? { autoAlpha: 0, y: 24 } : { autoAlpha: GHOST, y: 0 });

  function hiddenByBuild(node, b) {
    const host = node.closest("[data-build]");
    return host && buildOf(host) > b;
  }

  function entryTimeline(s, b, at = 0) {
    const tl = g.timeline();
    const el = s.el;
    const words = W.qsa(".split .wi", el).filter((n) => !hiddenByBuild(n, b));
    const rv = W.qsa(".rv", el).filter((n) => !n.hasAttribute("data-build") && !hiddenByBuild(n, b));
    const built = W.qsa("[data-build]", el).filter((n) => buildOf(n) <= b && !hiddenByBuild(n.parentElement, b));
    if (RM()) {
      g.set([...words, ...rv], { clearProps: "transform,opacity,visibility" });
      return tl;
    }
    if (words.length) tl.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.05, stagger: 0.022, ease: "power4.out" }, at);
    if (rv.length) tl.fromTo(rv, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.06, ease: "power3.out" }, at + 0.12);
    if (built.length) tl.fromTo(built, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.05, ease: "power3.out" }, at + 0.2);
    const ghosts = W.qsa("[data-build]", el).filter((n) => buildOf(n) > b && !n.hasAttribute("data-build-hide"));
    if (ghosts.length) tl.fromTo(ghosts, { autoAlpha: 0, y: 30 }, { autoAlpha: GHOST, y: 0, duration: 0.9, stagger: 0.05, ease: "power3.out" }, at + 0.25);
    return tl;
  }

  function revealBuild(e) {
    e.classList.add("is-built");
    if (RM()) return g.set(e, { autoAlpha: 1, y: 0 });
    const ghosted = !e.hasAttribute("data-build-hide");
    g.fromTo(e, ghosted ? { autoAlpha: GHOST, y: 0, scale: 0.985 } : { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.85, ease: "power3.out" });
    const words = W.qsa(".split .wi", e);
    if (words.length) g.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.02, ease: "power4.out" });
    const rv = W.qsa(".rv", e);
    if (rv.length) g.fromTo(rv, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "power3.out", delay: 0.08 });
  }
  function hideBuild(e) {
    e.classList.remove("is-built");
    if (RM()) return g.set(e, hiddenState(e));
    g.to(e, { ...hiddenState(e), duration: 0.35, ease: "power2.in" });
  }

  /* ---------------- Navigation ---------------- */
  function go(i, build = 0, opts = {}) {
    if (i < 0 || i >= S.slides.length) return;
    const from = cur();
    const to = S.slides[i];
    if (from === to) return setBuild(build);
    const dir = i > S.index ? 1 : -1;
    const chapterChange = !from || from.ci !== to.ci;

    if (S.tl) S.tl.progress(1).kill();
    if (from) {
      from.api.onLeave && from.api.onLeave();
      from.el.classList.remove("is-active");
      from.el.classList.add("is-leaving");
    }
    S.index = i;
    S.build = Math.max(0, Math.min(build, to.builds));
    to.el.classList.add("is-active");
    to.el.scrollTop = 0;
    primeBuilds(to, S.build);
    document.body.dataset.theme = themeOf(to.def);

    const tl = g.timeline({
      onComplete: () => {
        if (from) {
          from.el.classList.remove("is-leaving");
          g.set(from.el, { clearProps: "all" });
        }
        g.set(to.el, { clearProps: "transform,filter" });
      }
    });
    S.tl = tl;
    const instant = opts.instant;

    if (RM() || instant) {
      if (from) tl.to(from.el, { autoAlpha: 0, duration: instant ? 0 : 0.25 }, 0);
      tl.fromTo(to.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: instant ? 0.6 : 0.3 }, 0);
      tl.add(entryTimeline(to, S.build), 0.05);
    } else if (chapterChange) {
      if (from) tl.to(from.el, { autoAlpha: 0, scale: 0.93, filter: "blur(10px)", duration: 0.7, ease: "power3.inOut" }, 0);
      tl.fromTo(to.el, { autoAlpha: 0, scale: 1.05, filter: "blur(16px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1.1, ease: "power3.out" }, from ? 0.38 : 0);
      tl.add(entryTimeline(to, S.build), from ? 0.5 : 0.1);
    } else {
      tl.to(from.el, { autoAlpha: 0, x: -dir * 70, duration: 0.55, ease: "power2.in" }, 0);
      tl.fromTo(to.el, { autoAlpha: 0, x: dir * 90 }, { autoAlpha: 1, x: 0, duration: 0.95, ease: "power3.out" }, 0.3);
      tl.add(entryTimeline(to, S.build), 0.36);
    }

    tl.call(() => to.api.onEnter && to.api.onEnter(S.build, dir), null, chapterChange && from && !RM() ? 0.55 : 0.3);
    if (chapterChange) moveGlow(to.ci);
    afterChange();
  }

  function setBuild(b) {
    const s = cur();
    b = Math.max(0, Math.min(b, s.builds));
    const prev = S.build;
    if (b === prev) return;
    S.build = b;
    W.qsa("[data-build]", s.el).forEach((e) => {
      const k = buildOf(e);
      const show = k <= b, was = k <= prev;
      if (show && !was) revealBuild(e);
      else if (!show && was) hideBuild(e);
    });
    s.api.onBuild && s.api.onBuild(b, prev);
    afterChange();
  }

  function next() {
    const s = cur();
    if (S.build < s.builds) setBuild(S.build + 1);
    else go(S.index + 1, 0);
  }
  function prev() {
    if (S.build > 0) setBuild(S.build - 1);
    else if (S.index > 0) go(S.index - 1, S.slides[S.index - 1].builds);
  }
  function goChapter(ci) {
    const ch = W.chapters[ci];
    if (ch) go(ch._start, 0);
  }

  /* ---------------- Chrome ---------------- */
  function buildChrome() {
    W.qs("#topbarTitle").textContent = W.config.event?.title || "";
    railEl.innerHTML = `
      <button class="rail__btn rail__btn--prev" aria-label="Previous">${W.icon("arrow")}</button>
      <div class="rail__chapters">${W.chapters
        .map(
          (ch, ci) => `<button class="rail__ch" style="--n:${ch._count}" data-ch="${ci}" aria-label="Go to chapter ${ci + 1}: ${W.esc(ch.title)}">
            <span class="rail__bar"><span class="rail__fill"></span></span>
            <span class="rail__label">${String(ci + 1).padStart(2, "0")} ${W.esc(ch.short || ch.title)}</span></button>`
        )
        .join("")}</div>
      <span class="rail__count"></span>
      <button class="rail__btn rail__btn--next" aria-label="Next">${W.icon("arrow")}</button>`;
    railEl.querySelector(".rail__btn--prev").onclick = prev;
    railEl.querySelector(".rail__btn--next").onclick = next;
    W.qsa(".rail__ch", railEl).forEach((b) => (b.onclick = () => goChapter(+b.dataset.ch)));
    if ((W.config.options || {}).showSlideCounter === false) railEl.querySelector(".rail__count").style.display = "none";

    overviewEl.innerHTML = W.chapters
      .map(
        (ch, ci) => `<section class="overview__ch"><h3><b>${String(ci + 1).padStart(2, "0")}</b>${W.esc(ch.title)}</h3>
        <div class="overview__grid">${S.slides
          .map((s, i) => (s.ci === ci ? `<button class="overview__item" data-i="${i}"><small>${ci + 1}.${s.si + 1}</small><span>${W.esc(s.def.title || ch.title)}</span></button>` : ""))
          .join("")}</div></section>`
      )
      .join("");
    W.qsa(".overview__item", overviewEl).forEach((b) => (b.onclick = () => { toggle(overviewEl, false); go(+b.dataset.i, 0); }));

    helpEl.innerHTML = `<div class="help__card"><h4>Presenter controls</h4><dl>
      <dt>→ Space PgDn</dt><dd>Next build / slide (works with clickers)</dd>
      <dt>← PgUp</dt><dd>Previous</dd>
      <dt>1 – ${W.chapters.length}</dt><dd>Jump to chapter</dd>
      <dt>Home / End</dt><dd>First / last slide</dd>
      <dt>O / Esc</dt><dd>Overview of all slides</dd>
      <dt>N</dt><dd>Speaker notes</dd>
      <dt>F</dt><dd>Fullscreen</dd>
      <dt>L</dt><dd>Colour mode: mixed, all dark, all light</dd>
      <dt>B or .</dt><dd>Black screen</dd>
      <dt>?</dt><dd>This help</dd></dl></div>`;
    helpEl.onclick = () => toggle(helpEl, false);
  }

  function afterChange() {
    const s = cur();
    W.qsa(".rail__ch", railEl).forEach((b, ci) => {
      const ch = W.chapters[ci];
      let pct = 0;
      if (ci < s.ci) pct = 100;
      else if (ci === s.ci) pct = ((s.si + (s.builds ? S.build / (s.builds + 1) : 0) + 1) / ch._count) * 100;
      b.querySelector(".rail__fill").style.width = pct + "%";
      b.classList.toggle("is-current", ci === s.ci);
    });
    railEl.querySelector(".rail__count").textContent = `${S.index + 1} / ${S.slides.length}`;
    W.qs("#topbarChapter").innerHTML = `<b>${String(s.ci + 1).padStart(2, "0")}</b>${W.esc(s.ch.title)}`;
    W.qsa(".overview__item", overviewEl).forEach((b) => b.classList.toggle("is-current", +b.dataset.i === S.index));
    const notes = s.def.notes;
    notesEl.innerHTML = `<h4>Notes · ${s.ci + 1}.${s.si + 1} ${W.esc(s.def.title || "")}${s.builds ? ` · build ${S.build}/${s.builds}` : ""}</h4>${
      !notes ? '<p class="muted">No notes for this slide.</p>' : Array.isArray(notes) ? `<ul>${notes.map((n) => `<li>${W.rich(n)}</li>`).join("")}</ul>` : `<p>${W.rich(notes)}</p>`
    }`;
    liveEl.textContent = `Slide ${S.index + 1} of ${S.slides.length}: ${s.def.title || s.ch.title}`;
    const hash = `#/${s.ci + 1}/${s.si + 1}${S.build ? "/" + S.build : ""}`;
    if (location.hash !== hash) history.replaceState(null, "", hash);
  }

  const GLOW = [[-18, -14], [22, 18], [0, 4], [-24, 16], [20, -18]];
  function moveGlow(ci) {
    const [x, y] = GLOW[ci % GLOW.length];
    if (RM()) return g.set(glowA, { xPercent: x, yPercent: y });
    g.to(glowA, { xPercent: x, yPercent: y, duration: 2.6, ease: "power2.inOut" });
    g.to(glowB, { xPercent: -x * 1.3, yPercent: -y * 1.2, duration: 3.2, ease: "power2.inOut" });
  }

  function toggle(el, force) {
    const on = force != null ? force : !el.classList.contains("is-open");
    el.classList.toggle("is-open", on);
    return on;
  }

  function fromHash() {
    const m = location.hash.match(/^#\/(\d+)(?:\/(\d+))?(?:\/(\d+))?/);
    if (!m) return { i: 0, b: 0 };
    const ch = W.chapters[Math.max(0, +m[1] - 1)];
    if (!ch) return { i: 0, b: 0 };
    const si = Math.min(Math.max(0, (+m[2] || 1) - 1), ch._count - 1);
    return { i: ch._start + si, b: +m[3] || 0 };
  }

  /* ---------------- Input ---------------- */
  function onKey(e) {
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    const onButton = document.activeElement && document.activeElement.tagName === "BUTTON";
    if (blackEl.classList.contains("is-open") && !["b", "B", "."].includes(k)) { toggle(blackEl, false); return; }
    switch (k) {
      case "ArrowRight": case "PageDown": case "ArrowDown":
        e.preventDefault(); next(); break;
      case " ":
        if (onButton) return;
        e.preventDefault(); e.shiftKey ? prev() : next(); break;
      case "ArrowLeft": case "PageUp": case "ArrowUp": case "Backspace":
        e.preventDefault(); prev(); break;
      case "Home": go(0, 0); break;
      case "End": go(S.slides.length - 1, 0); break;
      case "Escape":
        if (helpEl.classList.contains("is-open")) toggle(helpEl, false);
        else if (notesEl.classList.contains("is-open") && !overviewEl.classList.contains("is-open")) toggle(notesEl, false);
        else if (cur().api.onEscape && cur().api.onEscape()) {}
        else toggle(overviewEl);
        break;
      case "o": case "O": toggle(overviewEl); break;
      case "l": case "L": cycleMode(); break;
      case "n": case "N": toggle(notesEl); break;
      case "f": case "F":
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
        else document.exitFullscreen?.();
        break;
      case "b": case "B": case ".": toggle(blackEl); break;
      case "?": case "h": case "H": toggle(helpEl); break;
      default:
        if (/^[1-9]$/.test(k) && +k <= W.chapters.length) { toggle(overviewEl, false); goChapter(+k - 1); }
    }
  }

  function bindInput() {
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", () => {
      const { i, b } = fromHash();
      if (i !== S.index) go(i, b);
      else setBuild(b);
    });
    // Touch swipe
    let sx = 0, sy = 0, st = 0;
    stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { sx = e.clientX; sy = e.clientY; st = Date.now(); } });
    stage.addEventListener("pointerup", (e) => {
      if (e.pointerType === "mouse" || !st) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      st = 0;
      if (Math.abs(dx) > 60 && Math.abs(dy) < 50) dx < 0 ? next() : prev();
    });
    // Wheel / trackpad (desktop only, debounced so inertia doesn't skip slides)
    stage.addEventListener("wheel", (e) => {
      if (window.innerWidth <= 900) return;
      if (e.target.closest(".scrollable")) return;
      const now = Date.now();
      if (now < S.wheelLock) return;
      S.wheelAcc += e.deltaY;
      if (Math.abs(S.wheelAcc) > 70) {
        S.wheelAcc > 0 ? next() : prev();
        S.wheelAcc = 0;
        S.wheelLock = now + 950;
      }
    }, { passive: true });
    let rt;
    window.addEventListener("resize", () => {
      fit();
      clearTimeout(rt);
      rt = setTimeout(() => { const s = cur(); s && s.api.onResize && s.api.onResize(S.build); }, 120);
    });
  }

  /* ---------------- Fit the 1920x1080 canvas to the window ---------------- */
  const CANVAS_W = 1920, CANVAS_H = 1080;
  function fit() {
    const c = W.qs("#canvas");
    if (!c) return;
    const s = window.innerWidth <= 900 ? 1 : Math.min(window.innerWidth / CANVAS_W, window.innerHeight / CANVAS_H);
    c.style.setProperty("--scale", s.toFixed(5));
    W.scale = s; // layouts that convert pointer positions divide client deltas by W.scale
  }

  /* ---------------- Public API + boot ---------------- */
  const API = { go, next, prev, goChapter, setBuild, get index() { return S.index; }, get build() { return S.build; }, slides: S.slides };
  W.deck = API;

  function boot() {
    stage = W.qs("#stage");
    railEl = W.qs("#rail");
    notesEl = W.qs("#notes");
    overviewEl = W.qs("#overview");
    helpEl = W.qs("#help");
    liveEl = W.qs("#live");
    blackEl = W.qs("#blackout");
    glowA = W.qs(".bg__glow");
    glowB = W.qs(".bg__glow--2");
    blackEl.onclick = () => toggle(blackEl, false);
    fit();
    if (!g) {
      document.body.innerHTML = '<p style="padding:40px;font-family:sans-serif">Animation library failed to load (vendor/gsap.min.js).</p>';
      return;
    }
    // ?shot → used for automated screenshots: don't throttle animation time under headless virtual time
    if (/[?&]shot\b/.test(location.search)) { g.ticker.lagSmoothing(0); g.globalTimeline.timeScale(4); }
    collect();
    mountAll();
    buildChrome();
    bindInput();
    const mb = W.qs("#modeBtn");
    if (mb) mb.onclick = (e) => { e.stopPropagation(); cycleMode(); mb.blur(); };
    setMode(mode);
    if ((W.config.options || {}).notesOpenOnStart) toggle(notesEl, true);
    const { i, b } = fromHash();
    const start = () => go(i, b, { instant: true });
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
