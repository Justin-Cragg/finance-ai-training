/* Slide layouts. Each: { render(data, ctx, def) → html, mount?(el, data, ctx, def) → { builds?, onEnter?, onLeave?, onBuild?, onResize?, onEscape? } }
 * Conventions used by the deck engine:
 *   .split        → headline words reveal through a mask
 *   .rv           → fades/rises in on slide entry (staggered in DOM order)
 *   data-build=n  → hidden until the nth press of → on this slide
 */
(function () {
  const W = window.WORKSHOP;
  const g = window.gsap;
  const { esc, rich } = W;
  const two = (n) => String(n).padStart(2, "0");

  const head = (d, cls = "") => `
    <header class="shead ${cls}">
      ${d.eyebrow ? `<p class="eyebrow rv">${rich(d.eyebrow)}</p>` : ""}
      ${d.heading ? `<h2 class="h2 split">${rich(d.heading)}</h2>` : ""}
      ${d.lede ? `<p class="lede rv">${rich(d.lede)}</p>` : ""}
    </header>`;

  /* ---------- hero (title slide) ---------- */
  W.layouts.hero = {
    render(d) {
      const e = W.config.event || {};
      const orbit = (r, n, cls) =>
        `<g class="orb ${cls}"><circle class="orb__ring" cx="300" cy="300" r="${r}"/>${Array.from({ length: n }, (_, i) => {
          const a = (i / n) * Math.PI * 2;
          return `<circle class="orb__node" cx="${300 + r * Math.cos(a)}" cy="${300 + r * Math.sin(a)}" r="${cls === "o2" ? 7 : 4.5}"/>`;
        }).join("")}</g>`;
      return `
      <div class="hero">
        <div class="hero__copy">
          <p class="eyebrow rv">${esc(e.audience || "")}${e.client ? ` · ${esc(e.client)}` : ""}</p>
          <h1 class="mega split">${rich(d.title || e.title || "")}<span class="dot">.</span></h1>
          <p class="lede rv">${rich(e.subtitle || "")}</p>
          <div class="hero__meta rv">${[e.date || new Date().toLocaleDateString((W.config.options || {}).locale || "en-NZ", { day: "numeric", month: "long", year: "numeric" }), e.location].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join("")}</div>
        </div>
        <div class="hero__art" aria-hidden="true">
          <svg viewBox="0 0 600 600">
            <defs><radialGradient id="heroCore"><stop offset="0" stop-color="#86BC25" stop-opacity=".55"/><stop offset="1" stop-color="#86BC25" stop-opacity="0"/></radialGradient></defs>
            <circle cx="300" cy="300" r="150" fill="url(#heroCore)" class="hero__halo"/>
            ${orbit(270, 0, "o0")}${orbit(215, 5, "o2")}${orbit(150, 3, "o1")}${orbit(95, 0, "o3")}
            <circle cx="300" cy="300" r="26" fill="#86BC25" class="hero__dot"/>
          </svg>
        </div>
        <p class="hero__hint micro rv">Press <kbd>→</kbd> to begin</p>
      </div>`;
    },
    mount(el) {
      const rings = el.querySelectorAll(".orb__ring");
      rings.forEach((r) => { const L = 2 * Math.PI * +r.getAttribute("r"); r.style.strokeDasharray = L; r.style.strokeDashoffset = L; });
      return {
        onEnter() {
          if (W.reducedMotion()) { g.set(rings, { strokeDashoffset: 0 }); return; }
          g.to(rings, { strokeDashoffset: 0, duration: 2.2, stagger: 0.18, ease: "power2.inOut" });
          g.fromTo(el.querySelector(".hero__dot"), { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 1.2, ease: "elastic.out(1, 0.5)", delay: 0.3 });
          g.fromTo(el.querySelectorAll(".orb__node"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.08, delay: 0.9 });
        }
      };
    }
  };

  /* ---------- chapter opener (auto-generated per chapter) ---------- */
  W.layouts.chapter = {
    render(d, ctx) {
      const ch = ctx.chapter;
      return `
      <div class="opener">
        <div class="opener__num" aria-hidden="true">${two(ch.number)}</div>
        <div class="opener__copy">
          <p class="eyebrow rv">Chapter ${ch.number} of ${W.chapters.length}${ch.duration ? ` · ${esc(ch.duration)}` : ""}</p>
          <h2 class="h1 split">${rich(ch.title)}<span class="dot">.</span></h2>
          ${ch.lede ? `<p class="lede rv">${rich(ch.lede)}</p>` : ""}
        </div>
        <span class="opener__line" aria-hidden="true"></span>
      </div>`;
    },
    mount(el) {
      return {
        onEnter() {
          if (W.reducedMotion()) return;
          g.fromTo(el.querySelector(".opener__num"), { yPercent: 18, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.6, ease: "power3.out" });
          g.fromTo(el.querySelector(".opener__line"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power3.inOut", delay: 0.2 });
        }
      };
    }
  };

  /* ---------- presenters ---------- */
  W.layouts.presenters = {
    render(d) {
      const ppl = W.config.presenters || [];
      const initials = (n) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
      return `
      <div class="presenters">
        ${head(d)}
        <div class="people">${ppl
          .map(
            (p) => `<article class="person rv">
              <div class="person__avatar">${p.photo ? `<img src="${esc(p.photo)}" alt="">` : `<span>${esc(initials(p.name || "?"))}</span>`}</div>
              <div><h3 class="h3">${esc(p.name)}</h3><p class="person__role">${esc(p.role)}${p.org ? ` · ${esc(p.org)}` : ""}</p>
              ${p.blurb ? `<p class="person__blurb">${rich(p.blurb)}</p>` : ""}</div></article>`
          )
          .join("")}</div>
        ${d.whatWeDo ? `<div class="wwd rv"><span class="micro muted">What we do</span><div class="wwd__chips">${d.whatWeDo.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div></div>` : ""}
      </div>`;
    }
  };

  /* ---------- agenda (built from the chapter list) ---------- */
  W.layouts.agenda = {
    render(d) {
      return `
      <div class="agenda">
        ${head(d)}
        <ol class="agenda__list${W.chapters.length > 7 ? " is-dense" : ""}">${W.chapters
          .map(
            (ch, i) => `<li class="rv"><button class="agenda__item" data-ch="${i}">
              <span class="agenda__num">${two(i + 1)}</span>
              <span class="agenda__title">${rich(ch.title)}</span>
              <span class="agenda__sum">${rich(ch.summary || "")}</span>
              <span class="agenda__time">${esc(ch.duration || "")}</span></button></li>`
          )
          .join("")}</ol>
      </div>`;
    },
    mount(el, d, ctx) {
      el.querySelectorAll(".agenda__item").forEach((b) => (b.onclick = () => ctx.deck.goChapter(+b.dataset.ch)));
    }
  };

  /* ---------- cards (outcomes, products, platforms, actions) ---------- */
  W.layouts.cards = {
    render(d) {
      const cards = d.cards || [];
      const card = (c, i) => `
        <article class="card xcard ${d.build ? "" : "rv"}" ${d.build ? `data-build="${i + 1}"` : ""}>
          <div class="xcard__top">
            ${c.logos ? `<div class="logo-row">${W.logos(c.logos, "logo--lg")}</div>` : c.icon ? `<span class="xcard__icon">${W.icon(c.icon)}</span>` : ""}
            ${c.num ? `<span class="xcard__num">${esc(c.num)}</span>` : ""}
          </div>
          <h3 class="h3">${rich(c.title)}</h3>
          ${c.meta ? `<p class="xcard__meta">${rich(c.meta)}</p>` : ""}
          <p class="xcard__body">${rich(c.body || "")}</p>
          ${c.chips ? `<div class="xcard__chips">${c.chips.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div>` : ""}
        </article>`;
      const last = cards.length + 1;
      return `
      <div class="cards">
        ${head(d)}
        <div class="cards__grid" style="--cols:${d.columns || 3}">${cards.map(card).join("")}</div>
        ${d.takeaway ? `<p class="takeaway ${d.build ? "" : "rv"}" ${d.build ? `data-build="${last}"` : ""}>${rich(d.takeaway)}</p>` : ""}
        ${d.footnote ? `<p class="footnote micro rv">${rich(d.footnote)}</p>` : ""}
      </div>`;
    }
  };

  /* ---------- statement ---------- */
  W.layouts.statement = {
    render(d) {
      return `
      <div class="statement">
        ${d.eyebrow ? `<p class="eyebrow rv">${rich(d.eyebrow)}</p>` : ""}
        <p class="statement__text split">${rich(d.text)}</p>
        ${d.sub ? `<p class="lede rv">${rich(d.sub)}</p>` : ""}
      </div>`;
    }
  };

  /* ---------- video ---------- */
  W.layouts.video = {
    render(d) {
      const lvl = d.level || 1;
      return `
      <div class="vslide">
        <div class="vslide__media rv">${W.Video.render(d.video)}</div>
        <div class="vslide__copy">
          <p class="eyebrow rv">${rich(d.kicker || "")}</p>
          <h2 class="h2 split">${rich(d.title)}</h2>
          <p class="vslide__body rv">${rich(d.body || "")}</p>
          <div class="vslide__meta rv">
            <div class="logo-row">${W.logos(d.logos)}</div>
            ${d.level ? `<div class="level" title="${esc(d.levelLabel || "Complexity")} ${lvl} of 3"><span class="micro muted">${esc(d.levelLabel || "Complexity")}</span>${[1, 2, 3].map((i) => `<i class="${i <= lvl ? "on" : ""}"></i>`).join("")}</div>` : ""}
          </div>
          ${d.watchFor ? `<div class="watch"><p class="micro muted rv">${esc(d.watchLabel || "What to watch for")}</p><ul>${d.watchFor
            .map((w, i) => `<li data-build="${i + 1}"><span class="watch__n">${i + 1}</span><span>${rich(w)}</span></li>`)
            .join("")}</ul></div>` : ""}
        </div>
      </div>`;
    },
    mount(el) {
      return W.Video.mount(el);
    }
  };

  /* ---------- explorer (interactive core + parts blueprint) ---------- */
  W.layouts.explorer = {
    render(d) { return W.Explorer.render(d); },
    mount(el, d) { return W.Explorer.mount(el, d); }
  };

  /* ---------- explorerMap: the model's parts × lenses grid ---------- */
  W.layouts.explorerMap = {
    render(d) {
      const A = W.resolveModel(d);
      if (!A) return `<p>explorerMap: no model found.</p>`;
      const parts = [A.core, ...(A.parts || [])].filter(Boolean);
      const lenses = A.lenses || [];
      return `
      <div class="amap">
        ${head(d)}
        <div class="amap__grid" style="--cols:${lenses.length}">
          <div class="amap__corner rv"></div>
          ${lenses
            .map((p, ci) => `<div class="amap__ph" data-build="${ci + 1}">${p.logos ? `<div class="logo-row">${W.logos(p.logos)}</div>` : ""}<strong>${esc(p.label)}</strong>${p.products ? `<span class="micro muted">${esc(p.products)}</span>` : ""}</div>`)
            .join("")}
          ${parts
            .map(
              (pt) => `<div class="amap__part rv"><span class="amap__ico">${W.icon(pt.icon || pt.id)}</span><span><strong>${esc(pt.short || pt.name)}</strong>${pt.tagline ? `<small>${esc(pt.tagline)}</small>` : ""}</span></div>
              ${lenses.map((p, ci) => `<div class="amap__cell" data-build="${ci + 1}">${esc((pt.terms || {})[p.id] || "")}</div>`).join("")}`
            )
            .join("")}
        </div>
        ${d.takeaway ? `<p class="takeaway" data-build="${lenses.length + 1}">${rich(d.takeaway)}</p>` : ""}
      </div>`;
    }
  };

  /* ---------- diagram (layered nodes + animated flow) ---------- */
  W.layouts.diagram = {
    render(d) { return W.Diagram.render(d); },
    mount(el, d) { return W.Diagram.mount(el, d); }
  };

  /* ---------- compare matrix ---------- */
  W.layouts.compare = {
    render(d) {
      const cols = d.columns || [];
      const meter = (m) => (m ? `<span class="meter" aria-label="${m} of 5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= m ? "on" : ""}"></i>`).join("")}</span>` : "");
      const ir = d.iconRow;
      const irModel = ir && ir.model ? W.models[ir.model] : null;
      const irIcons = !ir ? [] : irModel ? [irModel.core, ...(irModel.parts || [])].filter(Boolean).map((p) => ({ icon: p.icon || p.id, label: p.name })) : (ir.icons || []).map((x) => (typeof x === "string" ? { icon: x, label: x } : x));
      return `
      <div class="compare">
        ${head(d)}
        <div class="cmp scrollable" style="--cols:${cols.length}">
          <div class="cmp__row cmp__row--head rv">
            <div></div>
            ${cols.map((c, i) => `<div class="cmp__colhead"><span class="chip chip--accent">${esc(c.tier || "")}</span><div class="logo-row">${W.logos(c.logos)}</div><strong>${esc(c.title)}</strong></div>`).join("")}
          </div>
          ${(d.groups || [])
            .map(
              (grp, gi) => `<div class="cmp__group" data-build="${gi + 1}">
                <div class="cmp__glabel micro">${esc(grp.label)}</div>
                ${grp.rows
                  .map((r) => `<div class="cmp__row"><div class="cmp__label">${esc(r.label)}</div>${r.cells.map((c) => `<div class="cmp__cell">${rich(c.t)}${meter(c.m)}</div>`).join("")}</div>`)
                  .join("")}
              </div>`
            )
            .join("")}
          ${ir ? `<div class="cmp__group cmp__group--anat" data-build="${(d.groups || []).length + 1}">
            <div class="cmp__row"><div class="cmp__label"><strong>${esc(ir.label || "")}</strong></div>
            ${cols.map(() => `<div class="cmp__cell cmp__anat">${irIcons.map((p) => `<span title="${esc(p.label)}">${W.icon(p.icon)}</span>`).join("")}</div>`).join("")}</div></div>` : ""}
        </div>
        ${d.takeaway ? `<p class="takeaway" data-build="${(d.groups || []).length + (ir ? 2 : 1)}">${rich(d.takeaway)}</p>` : ""}
      </div>`;
    }
  };

  /* ---------- timeline ---------- */
  W.layouts.timeline = {
    render(d) {
      const eras = d.eras || [];
      return `
      <div class="tline">
        ${head(d)}
        <div class="tline__track" style="--n:${eras.length}">
          <div class="tline__rail"><span class="tline__fill"></span></div>
          ${eras
            .map(
              (e, i) => `<article class="tline__era ${e.now ? "is-now" : ""} ${e.future ? "is-future" : ""} ${i === 0 ? "rv" : ""}" ${i === 0 ? "" : `data-build="${i}"`}>
                <span class="tline__dot"></span>
                <span class="tline__year">${esc(e.year)}${e.now ? ' <em class="chip chip--accent">Now</em>' : ""}</span>
                <h3 class="h3">${rich(e.title)}</h3>
                <p>${rich(e.body)}</p>
                ${e.logos ? `<div class="logo-row">${W.logos(e.logos, "logo--sm")}</div>` : ""}
              </article>`
            )
            .join("")}
        </div>
      </div>`;
    },
    mount(el, d) {
      const fill = el.querySelector(".tline__fill");
      const n = (d.eras || []).length;
      const set = (b, animate) => {
        const pct = n <= 1 ? 100 : (Math.min(b, n - 1) / (n - 1)) * 100;
        animate && !W.reducedMotion() ? g.to(fill, { width: pct + "%", duration: 1, ease: "power3.inOut" }) : g.set(fill, { width: pct + "%" });
      };
      return { onEnter: (b) => set(b, true), onBuild: (b) => set(b, true), onResize: (b) => set(b) };
    }
  };

  /* ---------- split: two contrasting lists ---------- */
  W.layouts.split = {
    render(d) {
      const col = (c, b) => `
        <div class="sp__col sp__col--${c.tone || "keep"}" data-build="${b}">
          <h3 class="h3"><span class="sp__mark">${c.tone === "fade" ? "↘" : "↗"}</span>${rich(c.title)}</h3>
          <ul>${c.items.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>
        </div>`;
      return `
      <div class="sp">
        ${head(d)}
        <div class="sp__cols">${col(d.left, 1)}${col(d.right, 2)}</div>
        ${d.takeaway ? `<p class="takeaway" data-build="3">${rich(d.takeaway)}</p>` : ""}
      </div>`;
    }
  };

  /* ---------- stats: big numbers that count up ---------- */
  W.layouts.stats = {
    render(d) {
      const stats = d.stats || [];
      const last = stats.length + 1;
      return `
      <div class="stats">
        ${head(d)}
        <div class="stats__grid" style="--cols:${d.columns || Math.min(stats.length, 4) || 1}">${stats
          .map((s, i) => `<div class="stat ${d.build ? "" : "rv"}" ${d.build ? `data-build="${i + 1}"` : ""}>
            <p class="stat__value"><span class="stat__pre">${esc(s.prefix || "")}</span><span class="stat__num" data-to="${+s.value || 0}" data-dec="${s.decimals || 0}">${d.build ? "0" : esc(fmtNum(+s.value || 0, s.decimals || 0))}</span><span class="stat__suf">${esc(s.suffix || "")}</span></p>
            <p class="stat__label">${rich(s.label || "")}</p>
            ${s.sub ? `<p class="stat__sub micro">${rich(s.sub)}</p>` : ""}
          </div>`)
          .join("")}</div>
        ${d.takeaway ? `<p class="takeaway ${d.build ? "" : "rv"}" ${d.build ? `data-build="${last}"` : ""}>${rich(d.takeaway)}</p>` : ""}
        ${d.source ? `<p class="footnote micro rv">${rich(d.source)}</p>` : ""}
      </div>`;
    },
    mount(el, d) {
      const nums = [...el.querySelectorAll(".stat__num")];
      const count = (n, animate) => {
        const to = +n.dataset.to, dec = +n.dataset.dec;
        if (!animate || W.reducedMotion()) { n.textContent = fmtNum(to, dec); return; }
        const o = { v: 0 };
        g.to(o, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => (n.textContent = fmtNum(o.v, dec)) });
      };
      const sync = (b, animateNew, prev = 0) => nums.forEach((n, i) => {
        const shown = !d.build || i + 1 <= b;
        const isNew = !d.build || (i + 1 <= b && i + 1 > prev);
        if (shown) { if (isNew) count(n, animateNew); }
        else n.textContent = "0";
      });
      return {
        onEnter: (b) => sync(b, true),
        onBuild: (b, prev) => sync(b, b > prev, prev)
      };
    }
  };
  const fmtNum = (v, dec) => Number(v).toLocaleString((W.config.options || {}).locale || "en-NZ", { minimumFractionDigits: dec, maximumFractionDigits: dec });

  /* ---------- steps: a numbered process, one step per press ---------- */
  W.layouts.steps = {
    render(d) {
      const steps = d.steps || [];
      return `
      <div class="steps">
        ${head(d)}
        <ol class="steps__track" style="--n:${steps.length}">
          <span class="steps__rail" aria-hidden="true"><span class="steps__fill"></span></span>
          ${steps
            .map((s, i) => `<li class="step" data-build="${i + 1}">
              <span class="step__n">${s.icon ? W.icon(s.icon) : two(i + 1)}</span>
              ${s.meta ? `<span class="step__meta micro">${rich(s.meta)}</span>` : ""}
              <h3 class="h3">${rich(s.title)}</h3>
              ${s.body ? `<p>${rich(s.body)}</p>` : ""}
            </li>`)
            .join("")}
        </ol>
        ${d.takeaway ? `<p class="takeaway" data-build="${steps.length + 1}">${rich(d.takeaway)}</p>` : ""}
      </div>`;
    },
    mount(el, d) {
      const fill = el.querySelector(".steps__fill");
      const n = (d.steps || []).length;
      const set = (b, animate) => {
        const pct = n <= 1 ? (b ? 100 : 0) : (Math.max(0, Math.min(b, n) - 1) / (n - 1)) * 100;
        animate && !W.reducedMotion() ? g.to(fill, { width: pct + "%", duration: 0.9, ease: "power3.inOut" }) : g.set(fill, { width: pct + "%" });
      };
      return { onEnter: (b) => set(b, true), onBuild: (b) => set(b, true), onResize: (b) => set(b) };
    }
  };

  /* ---------- quote: a large pull quote with attribution ---------- */
  W.layouts.quote = {
    render(d) {
      return `
      <div class="quote">
        ${d.eyebrow ? `<p class="eyebrow rv">${rich(d.eyebrow)}</p>` : ""}
        <blockquote class="quote__text split">${rich(d.quote || "")}</blockquote>
        ${d.by ? `<p class="quote__by rv"><strong>${esc(d.by)}</strong>${d.role ? `<span>${esc(d.role)}</span>` : ""}</p>` : ""}
      </div>`;
    }
  };

  /* ---------- media: an image, GIF or video with supporting copy ---------- */
  W.layouts.media = {
    render(d) {
      const src = d.src || "";
      const isVid = /\.(mp4|webm)$/i.test(src);
      const m = !src
        ? `<div class="media__ph"><span class="micro">${esc(d.placeholder || "Media to be added")}</span></div>`
        : isVid
          ? `<video src="${esc(src)}" ${d.poster ? `poster="${esc(d.poster)}"` : ""} autoplay muted loop playsinline></video>`
          : `<img src="${esc(src)}" alt="${esc(d.alt || d.heading || "")}">`;
      return `
      <div class="media ${d.side === "left" ? "media--flip" : ""} ${d.full ? "media--full" : ""}">
        <figure class="media__frame rv" style="--fit:${d.fit === "contain" ? "contain" : "cover"}">${m}${d.caption ? `<figcaption class="micro">${rich(d.caption)}</figcaption>` : ""}</figure>
        ${d.full ? "" : `<div class="media__copy">
          ${d.eyebrow ? `<p class="eyebrow rv">${rich(d.eyebrow)}</p>` : ""}
          ${d.heading ? `<h2 class="h2 split">${rich(d.heading)}</h2>` : ""}
          ${d.body ? `<p class="lede rv">${rich(d.body)}</p>` : ""}
          ${d.points ? `<ul class="media__pts">${d.points.map((p, i) => `<li data-build="${i + 1}">${rich(p)}</li>`).join("")}</ul>` : ""}
        </div>`}
      </div>`;
    }
  };

  /* ---------- closing ---------- */
  W.layouts.closing = {
    render(d) {
      const ppl = W.config.presenters || [];
      return `
      <div class="closing">
        <p class="eyebrow rv">${esc(W.config.event?.title || "")}</p>
        <h2 class="mega split">${rich(d.heading)}<span class="dot">.</span></h2>
        ${d.sub ? `<p class="lede rv">${rich(d.sub)}</p>` : ""}
        <div class="closing__people rv">${ppl.map((p) => `<div><strong>${esc(p.name)}</strong><span>${esc(p.role)}${p.org ? ` · ${esc(p.org)}` : ""}</span></div>`).join("")}</div>
        <img class="closing__logo rv" src="assets/logos/deloitte.svg" alt="Deloitte">
      </div>`;
    }
  };
})();
