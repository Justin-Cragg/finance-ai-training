/* Realistic app screens, recreated in HTML: a Claude chat, Cowork, Excel or a browser with Claude beside it,
 * or a terminal. Two ways to use one:
 *   - as a demo:   demo: { type: "screen", app, title, pane, steps }   loops in the explorer and layerZoom panels
 *   - as a slide:  layout: "screenDemo", data: { screen: {…}, stages: [{ label, caption }] }   one stage per → press
 * Every step is reversible (display/opacity/attr tweens only), so the timeline can be scrubbed both ways.
 * These are recreations for teaching, not recordings: set `media` to a real capture to replace one.
 * Fields: references/content-schema.md → "Screens". */
(function () {
  const W = window.WORKSHOP;
  const g = window.gsap;
  const { esc, rich } = W;
  const RM = () => W.reducedMotion();
  const ico = (n) => W.icon(n);

  const KIND_ICON = { tool: "tools", connector: "mcp", skill: "skills", memory: "memory", search: "search", file: "doc", code: "flow", command: "arrow", subagent: "team", hook: "shield", web: "search", project: "knowledge" };
  const KIND_LABEL = { connector: "Connector", skill: "Skill", memory: "Memory", file: "Project file", code: "Code", command: "Command", subagent: "Subagent", hook: "Hook", web: "Web search", project: "Project" };

  /* ---------------- panes: the thing beside (or behind) the chat ---------------- */
  const item = (x, inner, cls = "") => `<div class="sc-it ${cls}" ${x.k ? `data-k="${esc(x.k)}"` : ""} ${x.hidden ? "data-hidden" : ""}>${inner}</div>`;

  function blockHTML(b) {
    if (b.kpis) return `<div class="sc-kpis">${b.kpis.map((k) => `<div><small>${esc(k.label)}</small><b>${esc(k.value)}</b>${k.delta ? `<em class="${String(k.delta).startsWith("-") ? "neg" : ""}">${esc(k.delta)}</em>` : ""}</div>`).join("")}</div>`;
    if (b.bars) {
      const max = Math.max(...b.bars.map((x) => Math.abs(+x.n || 0)), 1);
      return `<div class="sc-bars">${b.title ? `<small class="sc-cap">${esc(b.title)}</small>` : ""}${b.bars.map((x) => item(x, `<span>${esc(x.label)}</span><i style="--w:${Math.max(2, Math.round((Math.abs(+x.n || 0) / max) * 100))}%" class="${(+x.n || 0) < 0 ? "neg" : ""}"></i><em>${esc(x.value)}</em>`, "sc-bar")).join("")}</div>`;
    }
    if (b.table) return tableHTML(b.table, b.title);
    if (b.chips) return `<div class="sc-chips">${b.chips.map((c) => `<span class="${c.on ? "on" : ""}">${esc(c.label || c)}</span>`).join("")}</div>`;
    if (b.text) return item(b, `<p>${rich(b.text)}</p>`, "sc-ptext");
    return "";
  }
  function tableHTML(t, title) {
    return `<div class="sc-tbl">${title ? `<small class="sc-cap">${esc(title)}</small>` : ""}<table>
      ${t.cols ? `<thead><tr>${t.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>` : ""}
      <tbody>${(t.rows || []).map((r) => `<tr>${r.map((c) => `<td>${rich(String(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  const PANES = {
    project(p) {
      return `<div class="sc-ph">${ico("knowledge")}<b>${esc(p.name || "Project")}</b>${p.badge ? `<span class="sc-badge">${esc(p.badge)}</span>` : ""}</div>
        ${p.instructions ? item({ k: "instructions" }, `<small class="sc-cap">Instructions</small><p class="sc-instr">${rich(p.instructions)}</p>`, "sc-box") : ""}
        ${p.files ? `<small class="sc-cap">Files</small><div class="sc-list">${p.files.map((f) => item(f, `${ico(f.icon || "doc")}<span><b>${esc(f.name)}</b>${f.meta ? `<small>${esc(f.meta)}</small>` : ""}</span>`, "sc-row")).join("")}</div>` : ""}
        ${p.connectors ? `<small class="sc-cap">Connectors</small><div class="sc-list sc-list--inline">${p.connectors.map((c) => item(c, `${c.logo ? W.logo(c.logo, "logo--sm") : ico(c.icon || "mcp")}<span>${esc(c.name)}</span>`, "sc-pill")).join("")}</div>` : ""}
        ${p.memory ? item({ k: "memory" }, `<small class="sc-cap">Project memory</small><p>${rich(p.memory)}</p>`, "sc-box") : ""}`;
    },
    memory(p) {
      return `<div class="sc-ph">${ico("memory")}<b>${esc(p.title || "Memory")}</b>${p.badge ? `<span class="sc-badge">${esc(p.badge)}</span>` : ""}</div>
        ${p.lede ? `<p class="sc-muted">${rich(p.lede)}</p>` : ""}
        <div class="sc-list">${(p.items || []).map((x) => item(x, `<i class="sc-bul"></i><p>${rich(x.text)}</p>`, "sc-row sc-mem")).join("")}</div>`;
    },
    connectors(p) {
      return `<div class="sc-ph">${ico("tools")}<b>${esc(p.title || "Tools and connectors")}</b></div>
        <div class="sc-list">${(p.items || []).map((x) => item(x, `${x.logo ? W.logo(x.logo, "logo--sm") : ico(x.icon || "mcp")}<span><b>${esc(x.name)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span><i class="sc-tog ${x.on === false ? "" : "on"}"></i>`, "sc-row")).join("")}</div>`;
    },
    /* A code editor (the IDE app): { kind: "code", files: ["a.py", …], tab, lines: [{ k, text, add, hidden }] } */
    code(p) {
      return `<div class="sc-ide"><div class="sc-ide__files"><small>EXPLORER</small>${(p.files || []).map((f) => `<span class="${f === p.tab ? "is-on" : ""}">${esc(f)}</span>`).join("")}</div>
        <div class="sc-ide__ed"><div class="sc-ide__tabs"><span>${esc(p.tab || "")}</span></div>
        <div class="sc-ide__code">${(p.lines || []).map((l, i) => `<div class="sc-ln ${l.add ? "is-add" : ""}" ${l.k ? `data-k="${esc(l.k)}"` : ""} ${l.hidden ? "data-hidden" : ""}><i>${i + 1}</i><code>${esc(l.text || "")}</code></div>`).join("")}</div></div></div>`;
    },
    /* A file open beside the chat, e.g. a skill's SKILL.md: { kind: "file", title, path, lines: [{ k, text, hidden, add }], pop: { k, label, value } }
     * `hi` a line to select it, `show` the pop ("Edit with Claude" plus a request box; a `type` step on pop.k + "-in" types the request), then `hide` old lines and `show` new ones. */
    file(p) {
      const pk = (p.pop && p.pop.k) || "edit";
      return `<div class="sc-fileh">${ico("doc")}<b>${esc(p.title || "")}</b>${p.path ? `<small>${esc(p.path)}</small>` : ""}</div>
        <div class="sc-filec">${(p.lines || []).map((l) => `<div class="sc-fl ${l.add ? "is-add" : ""}" ${l.k ? `data-k="${esc(l.k)}"` : ""} ${l.hidden ? "data-hidden" : ""}><code>${esc(l.text || "")}</code></div>`).join("")}</div>
        ${p.pop ? `<div class="sc-edit" data-k="${esc(pk)}" data-hidden><b>${ico("spark")}${esc(p.pop.label || "Edit with Claude")}</b><span class="sc-input" data-k="${esc(pk)}-in" data-val="${esc(p.pop.value || "")}"></span></div>` : ""}`;
    },
    folder(p) {
      return `<div class="sc-ph">${ico(p.icon || "skills")}<b>${esc(p.title || "")}</b>${p.badge ? `<span class="sc-badge">${esc(p.badge)}</span>` : ""}</div>
        <div class="sc-tree">${(p.lines || []).map((x) => item(x, `<span style="--d:${x.depth || 0}">${x.dir ? "▸ " : ""}${esc(x.text)}</span>${x.note ? `<small>${esc(x.note)}</small>` : ""}`, "sc-tline")).join("")}</div>`;
    },
    plugin(p) {
      return `<div class="sc-plug">
        <div class="sc-plug__top"><span class="sc-plug__ico">${ico(p.icon || "app")}</span><span><b>${esc(p.name)}</b><small>${esc(p.by || "")}${p.version ? ` · v${esc(p.version)}` : ""}</small></span>
          <span class="sc-btn" data-k="install" data-s="idle"><span class="a">Install</span><span class="b">✓ Installed</span></span></div>
        ${p.desc ? `<p class="sc-muted">${rich(p.desc)}</p>` : ""}
        <small class="sc-cap">Includes</small>
        <div class="sc-list">${(p.parts || []).map((x) => item(x, `${ico(x.icon || "app")}<span><b>${esc(x.label)}</b><small>${esc(x.value)}</small></span>`, "sc-row")).join("")}</div></div>`;
    },
    artifact(p) {
      const vs = p.versions || [];
      return `<div class="sc-art">
        <div class="sc-art__bar">${vs.length ? vs.map((v, i) => `<b data-ver="${i + 1}" ${i ? "data-hidden" : ""}>${esc(v.title || p.title || "Artifact")}</b>`).join("") : `<b>${esc(p.title || "Artifact")}</b>`}
          <span class="sc-art__v">${vs.map((v, i) => `<span data-ver="${i + 1}" ${i ? "data-hidden" : ""}>${esc(v.label || "v" + (i + 1))}</span>`).join("")} ▾</span>
          <span class="sc-art__btns"><i>Copy</i><i class="sc-share" data-k="sharebtn">Share</i></span></div>
        <div class="sc-art__body">${vs.map((v, i) => `<div class="sc-ver" data-ver="${i + 1}" ${i ? "data-hidden" : ""}>${(v.blocks || []).map(blockHTML).join("")}</div>`).join("")}
          <div class="sc-art__empty" data-k="building" data-s="build"><span class="b"><span class="sc-spin"></span>Building…</span><span class="e">${esc(p.empty || "Artifacts appear here")}</span></div></div>
        ${p.share ? `<div class="sc-pop" data-k="share" data-hidden><b>${esc(p.share.title || "Share artifact")}</b>
          ${(p.share.rows || []).map((r) => `<p class="sc-pop__row">${ico(r.icon || "team")}<span>${rich(r.text)}</span></p>`).join("")}
          <span class="sc-pop__link">${ico("app")}<code>${esc(p.share.link || "claude.ai/public/artifacts/…")}</code><i>Copy link</i></span>
          ${p.share.note ? `<small>${rich(p.share.note)}</small>` : ""}</div>` : ""}
      </div>`;
    },
    progress(p) {
      return `<div class="sc-ph">${ico("check")}<b>${esc(p.title || "Progress")}</b></div>
        <div class="sc-list">${(p.items || []).map((x) => item(x, `<i class="sc-tick"></i><span>${rich(x.text)}</span>`, "sc-row sc-prog")).join("")}</div>
        ${p.files ? `<small class="sc-cap">${esc(p.filesTitle || "Output")}</small><div class="sc-list">${p.files.map((f) => item(f, `${ico(f.icon || "doc")}<span><b>${esc(f.name)}</b>${f.meta ? `<small>${esc(f.meta)}</small>` : ""}</span>`, "sc-row")).join("")}</div>` : ""}`;
    },
    sheet(p, steps) {
      const fills = {};
      steps.forEach((s, si) => (s.fill || []).forEach(([r, c, v, tone]) => (fills[r + ":" + c] = { v, tone, si })));
      const cols = p.cols || [];
      return `<div class="sc-sheet">
        <div class="sc-xl"><span>${esc(p.file || "Book1.xlsx")}</span>${(p.tabs || ["Home", "Insert", "Formulas", "Data"]).map((t) => `<i>${esc(t)}</i>`).join("")}</div>
        <div class="sc-fx"><b>fx</b><span>${esc(p.formula || "")}</span></div>
        <table class="sc-grid"><thead><tr><th></th>${cols.map((c, i) => `<th>${String.fromCharCode(65 + i)}</th>`).join("")}</tr></thead>
        <tbody><tr class="sc-hdr"><th>1</th>${cols.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>
        ${(p.rows || []).map((r, ri) => `<tr><th>${ri + 2}</th>${cols.map((_, ci) => {
          const f = fills[ri + ":" + ci];
          return `<td>${f ? `<span class="sc-fill ${esc(f.tone || "")}" data-si="${f.si}">${esc(f.v)}</span>` : esc(r[ci] != null ? r[ci] : "")}</td>`;
        }).join("")}</tr>`).join("")}</tbody></table></div>`;
    },
    page(p) {
      return `<div class="sc-page">
        <div class="sc-url">${ico("search")}<span>${esc(p.url || "")}</span></div>
        <div class="sc-page__body"><b class="sc-page__t">${esc(p.title || "")}</b>
          ${(p.fields || []).map((f) => `<label class="sc-field"><small>${esc(f.label)}</small><span class="sc-input" data-k="${esc(f.k)}" data-val="${esc(f.value || "")}">${esc(f.initial || "")}</span></label>`).join("")}
          ${p.button ? `<span class="sc-btn sc-btn--page" data-k="${esc(p.buttonK || "submit")}" data-s="idle"><span class="a">${esc(p.button)}</span><span class="b">✓ ${esc(p.done || "Done")}</span></span>` : ""}</div></div>`;
    },
    /* A settings or app page: left nav plus rows of controls. Used to show how something is SET UP.
     * { kind: "form", title, nav: [{ k, label, icon }], navOn, crumb, sections: [{ title, sub, rows: [{ k, title, sub, control, value, label, done, on, hidden }] }] }
     * control: "textarea" | "input" (typed by a `type` step) · "toggle" (`toggleOn`) · "button" (`press`) · "select" (a dropdown showing `value`; `press` changes it to `done`; with `options`, an `open` step shows the menu first, highlighting `pick` or `done`) · "tag" (a static pill showing `value`) · "file" (a file row, `show` it) · "card" (title/sub with a button) */
    form(p) {
      const ctl = (r) => {
        if (r.control === "textarea" || r.control === "input")
          return `<span class="sc-input ${r.control === "textarea" ? "sc-ta" : ""}" data-k="${esc(r.k)}" data-val="${esc(r.value || "")}">${esc(r.initial || "")}</span>${r.placeholder ? `<i class="sc-phd">${esc(r.placeholder)}</i>` : ""}`;
        if (r.control === "toggle") return `<i class="sc-tog2" data-k="${esc(r.k)}" data-on="${r.on ? 1 : 0}"></i>`;
        if (r.control === "select") return `<span class="sc-sel" data-k="${esc(r.k)}" data-s="idle"><span class="a">${esc(r.value || r.label || "Choose")}</span><span class="b">${esc(r.done || r.value || "")}</span><i>▾</i>${r.options ? `<span class="sc-menu">${r.options.map((o) => `<span class="${o === (r.pick || r.done || r.value) ? "is-pick" : ""}">${o === r.value ? "✓ " : ""}${esc(o)}</span>`).join("")}</span>` : ""}</span>`;
        if (r.control === "tag") return `<span class="sc-tag" ${r.k ? `data-k="${esc(r.k)}"` : ""}>${esc(r.value || "")}</span>`;
        if (r.control === "button" || r.control === "card") return `<span class="sc-btn sc-btn--sm" data-k="${esc(r.k)}" data-s="idle"><span class="a">${esc(r.label || "Open")}</span><span class="b">✓ ${esc(r.done || "Done")}</span></span>`;
        return "";
      };
      const row = (r) => {
        const block = r.control === "textarea" || r.control === "input";
        if (r.control === "file") return item(r, `${ico(r.icon || "doc")}<span><b>${esc(r.title)}</b>${r.sub ? `<small>${esc(r.sub)}</small>` : ""}</span>`, "sc-row sc-frow");
        return `<div class="sc-fr ${block ? "is-block" : ""} ${r.control === "card" ? "is-card" : ""}" ${r.hidden ? "data-hidden" : ""} ${r.rk ? `data-k="${esc(r.rk)}"` : ""}>
          ${r.control === "card" ? `<span class="sc-fr__ico">${r.logo ? W.logo(r.logo, "logo--sm") : ico(r.icon || "app")}</span>` : ""}
          <div class="sc-fr__t">${r.title ? `<b>${esc(r.title)}</b>` : ""}${r.sub ? `<small>${rich(r.sub)}</small>` : ""}${block ? ctl(r) : ""}</div>${block ? "" : ctl(r)}</div>`;
      };
      return `<div class="sc-form">
        ${p.nav ? `<nav class="sc-fnav">${p.navTitle ? `<b class="sc-fnav__t">${esc(p.navTitle)}</b>` : ""}${p.nav.map((n) => `<span class="sc-nv" data-nav="${esc(n.k)}" ${n.k === p.navOn ? `data-on="1"` : ""}>${ico(n.icon || "app")}${esc(n.label)}</span>`).join("")}</nav>` : ""}
        <div class="sc-fmain">${p.crumb ? `<p class="sc-fcrumb">${rich(p.crumb)}</p>` : ""}${(p.sections || []).map((sec) => `<section class="sc-fsec" ${sec.k ? `data-k="${esc(sec.k)}"` : ""} ${sec.hidden ? "data-hidden" : ""}>${sec.title ? `<h4>${esc(sec.title)}</h4>` : ""}${sec.sub ? `<p class="sc-muted">${rich(sec.sub)}</p>` : ""}${(sec.rows || []).map(row).join("")}</section>`).join("")}</div>
      </div>`;
    },
    slide(p) {
      return `<div class="sc-deck"><div class="sc-thumbs">${Array.from({ length: p.thumbs || 4 }, (_, i) => `<i class="${i === (p.current || 1) - 1 ? "on" : ""}"></i>`).join("")}</div>
        <div class="sc-slide">${(p.items || []).map((x) => item(x, x.kind === "title" ? `<b>${rich(x.text)}</b>` : x.kind === "bars" ? blockHTML({ bars: x.bars }) : `<p>${rich(x.text)}</p>`, "sc-sl sc-sl--" + esc(x.kind || "text"))).join("")}</div></div>`;
    }
  };

  /* ---------------- chat steps ---------------- */
  function stepHTML(s, i, app) {
    const at = `data-i="${i}"`;
    if (s.user != null)
      return `<div class="sc-m sc-u" ${at}>${s.files ? `<div class="sc-files">${s.files.map((f) => `<span class="sc-file">${ico("doc")}${esc(f)}</span>`).join("")}</div>` : ""}<div class="sc-ub">${rich(s.user)}</div></div>`;
    if (s.tool != null) {
      const kind = s.kind || "tool";
      return `<div class="sc-m sc-t sc-t--${esc(kind)}" ${at}><span class="sc-ti">${ico(s.icon || KIND_ICON[kind] || "tools")}</span>
        <span class="sc-tt">${KIND_LABEL[kind] ? `<i class="sc-kind">${esc(s.label || KIND_LABEL[kind])}</i>` : ""}<b>${rich(s.tool)}</b>${s.sub ? `<small>${rich(s.sub)}</small>` : ""}</span>
        <i class="sc-st" data-s="run"></i>${s.result ? `<em class="sc-tr">${rich(s.result)}</em>` : ""}</div>`;
    }
    if (s.say != null)
      return `<div class="sc-m sc-a" ${at}>${app === "terminal" ? `<span class="sc-dot">●</span>` : `<span class="sc-av">${W.logo("claude")}</span>`}<div class="sc-ab"><p class="sc-txt">${rich(s.say)}</p>
        ${s.table ? tableHTML(s.table) : ""}${s.list ? `<ul>${s.list.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}
        ${s.card ? `<span class="sc-card">${ico(s.card.icon || "app")}<span><b>${esc(s.card.title)}</b><small>${esc(s.card.sub || "")}</small></span></span>` : ""}</div></div>`;
    if (s.approve != null)
      return `<div class="sc-m sc-ap" ${at} data-s="ask">${ico("shield")}<span><b>${rich(s.approve)}</b>${s.sub ? `<small>${rich(s.sub)}</small>` : ""}</span>
        <span class="sc-apb">${(s.buttons || ["Deny", s.allow || "Allow"]).map((b, j, a) => `<i class="${j === (s.pick != null ? s.pick : a.length - 1) ? "on" : ""}">${esc(b)}</i>`).join("")}</span><span class="sc-apd">✓ ${esc(s.done || "Allowed")}</span></div>`;
    if (s.divider != null) return `<div class="sc-m sc-div" ${at}><span>${rich(s.divider)}</span></div>`;
    if (s.cmd != null) return `<div class="sc-m sc-cmd" ${at}><span>&gt;</span><code></code></div>`;
    if (s.out != null) return `<div class="sc-m sc-out" ${at}><code>${rich(s.out)}</code></div>`;
    return "";
  }

  const APP = {
    claude: { title: "Claude", chat: "main", placeholder: "Reply to Claude…" },
    cowork: { title: "Claude · Cowork", chat: "main", placeholder: "Describe a task…" },
    excel: { title: "Excel", chat: "side", placeholder: "Ask Claude about this workbook…" },
    browser: { title: "Chrome", chat: "side", placeholder: "Ask Claude about this page…" },
    powerpoint: { title: "PowerPoint", chat: "side", placeholder: "Ask Claude to change this deck…" },
    terminal: { title: "Terminal", chat: "main", placeholder: "" },
    ide: { title: "Visual Studio Code", chat: "side", placeholder: "Ask Claude to edit…" },
    settings: { title: "Claude · Settings", chat: "none" },
    web: { title: "Claude", chat: "none" }
  };

  function screenHTML(spec) {
    const app = APP[spec.app] ? spec.app : "claude";
    const A = APP[app];
    const steps = spec.steps || [];
    if (spec.media)
      return `<div class="sc sc--media">${/\.(mp4|webm)$/i.test(spec.media) ? `<video src="${esc(spec.media)}" autoplay muted loop playsinline></video>` : `<img src="${esc(spec.media)}" alt="${esc(spec.title || "")}">`}</div>`;
    const pane = spec.pane && PANES[spec.pane.kind] ? `<div class="sc-pane sc-pane--${esc(spec.pane.kind)}" ${spec.pane.hidden ? "data-hidden" : ""}>${PANES[spec.pane.kind](spec.pane, steps)}</div>` : "";
    const chat = `<div class="sc-chat">
        ${app === "claude" || app === "cowork" ? `<div class="sc-crumb">${spec.crumb ? `<span>${esc(spec.crumb)}</span><i>›</i>` : ""}<b>${esc(spec.chatTitle || "New chat")}</b></div>` : app !== "terminal" ? `<div class="sc-crumb">${W.logo("claude")}<b>Claude</b></div>` : ""}
        <div class="sc-msgs">${steps.map((s, i) => stepHTML(s, i, app)).join("")}</div>
        ${A.placeholder ? `<div class="sc-comp">${spec.slash ? `<div class="sc-slash" data-hidden>${spec.slash.map((c) => `<div class="sc-sl2" ${c.k ? `data-k="${esc(c.k)}"` : ""}><b>${esc(c.cmd)}</b><span>${esc(c.desc || "")}</span>${c.by ? `<small>${esc(c.by)}</small>` : ""}</div>`).join("")}</div>` : ""}<span class="sc-in"></span><span class="sc-ph0">${esc(spec.placeholder || A.placeholder)}</span><span class="sc-send">↑</span></div>` : ""}
      </div>`;
    const rail = !spec.noRail && (app === "claude" || app === "cowork" || app === "web") ? `<div class="sc-rail">${W.logo("claude")}<i>${ico("doc")}</i><i>${ico("knowledge")}</i><i>${ico("app")}</i></div>` : "";
    /* frame: "browser" (a browser tab and address bar, for the web app) · "phone" (a mobile app in a phone) · default: a desktop window */
    const frame = spec.frame || "";
    const badge = spec.badge ? `<em class="${spec.badgeStep ? "is-step" : ""}">${esc(spec.badge)}</em>` : "";
    const win = frame === "browser"
      ? `<div class="sc-win sc-win--browser"><i></i><i></i><i></i><span class="sc-tab">${W.logo("claude")}${esc(spec.title || A.title)}</span><span class="sc-url">${esc(spec.url || "claude.ai")}</span>${badge}</div>`
      : frame === "phone"
      ? `<div class="sc-win sc-win--phone"><b>9:41</b><span class="sc-notch"></span>${badge}<b class="sc-bat">▮▮▮ 100%</b></div>`
      : `<div class="sc-win"><i></i><i></i><i></i><span>${esc(spec.title || A.title)}</span>${badge}</div>`;
    return `<div class="sc sc--${app} ${frame ? "sc-f--" + esc(frame) : ""} ${pane ? "has-pane" : ""} ${spec.pane && spec.pane.wide ? "pane-wide" : ""}">
      ${win}
      <div class="sc-body">${frame === "phone" ? "" : rail}${A.chat === "none" ? pane : A.chat === "side" ? pane + chat : chat + pane}</div>
    </div>`;
  }

  /* Wrap each word of the assistant text so it can stream in */
  function splitWords(el) {
    const walk = (n) => {
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w));
            else { const s = document.createElement("span"); s.className = "sc-w"; s.textContent = w; frag.appendChild(s); }
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
    };
    walk(el);
  }

  /** Build the (paused) timeline for a mounted screen. Returns { tl, stageEnds: [t1, t2, …] }. */
  function build(box, spec) {
    const steps = spec.steps || [];
    const $ = (s) => box.querySelector(s);
    const $$ = (s) => [...box.querySelectorAll(s)];
    const tl = g.timeline({ paused: true });
    const msg = (i) => box.querySelector(`.sc-m[data-i="${i}"]`);
    const comp = $(".sc-in"), ph0 = $(".sc-ph0");
    const byK = (k) => $$(`[data-k="${k}"]`);
    $$(".sc-txt").forEach(splitWords);
    $$("[data-hidden]").forEach((e) => g.set(e, { display: "none" }));
    $$(".sc-m").forEach((e) => g.set(e, { display: "none" }));
    $$(".sc-fill").forEach((e) => g.set(e, { opacity: 0 }));
    if (steps.some((s) => s.built)) byK("building").forEach((e) => g.set(e, { display: "flex", attr: { "data-s": "empty" } }));
    const show = (el, at, disp = "flex") => {
      tl.set(el, { display: disp }, at);
      tl.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", immediateRender: false }, at);
    };
    const stageEnds = [];
    let t = 0.4, stage = steps.length ? steps[0].stage || 1 : 1;
    const typeComp = (text, dur) => {
      if (!comp) return;
      const plain = String(text).replace(/<[^>]+>/g, "");
      const o = { n: 0 };
      tl.set(ph0, { display: "none" }, t);
      tl.to(o, { n: plain.length, duration: dur, ease: "none", immediateRender: false, onUpdate: () => (comp.textContent = plain.slice(0, Math.round(o.n))) }, t);
      const o2 = { n: 0 };
      tl.to(o2, { n: 1, duration: 0.01, immediateRender: false, onUpdate: () => (comp.textContent = o2.n >= 1 ? "" : plain) }, t + dur + 0.25);
      tl.set(ph0, { display: "" }, t + dur + 0.25);
    };
    steps.forEach((s, i) => {
      const st = s.stage || stage;
      if (st !== stage) { stageEnds.push(t); stage = st; t += 0.2; }
      const el = msg(i);
      if (s.slash != null) {
        /* The "/" command menu above the message box: types "/", shows the menu, highlights one command */
        const pop = $(".sc-slash"), d = s.dur || 1.8, o = { n: 0 };
        tl.set(ph0, { display: "none" }, t);
        tl.to(o, { n: 1, duration: 0.01, immediateRender: false, onUpdate: () => (comp.textContent = o.n >= 1 ? "/" : "") }, t);
        if (pop) show(pop, t + 0.1, "flex");
        if (s.slash) byK(s.slash).forEach((e) => tl.set(e, { attr: { "data-hi": "1" } }, t + 0.7));
        const o2 = { n: 0 };
        tl.to(o2, { n: 1, duration: 0.01, immediateRender: false, onUpdate: () => (comp.textContent = o2.n >= 1 ? "" : "/") }, t + d);
        if (pop) tl.set(pop, { display: "none" }, t + d);
        tl.set(ph0, { display: "" }, t + d);
        t += d + 0.1;
      } else if (s.user != null) {
        const dur = Math.min(1.6, String(s.user).length * 0.028);
        typeComp(s.user, dur);
        t += dur + 0.3;
        show(el, t);
        t += 0.7;
      } else if (s.tool != null) {
        show(el, t);
        const stEl = el.querySelector(".sc-st"), res = el.querySelector(".sc-tr");
        tl.set(stEl, { attr: { "data-s": "ok" } }, t + (s.dur || 0.9));
        if (res) { tl.set(res, { display: "block" }, t + (s.dur || 0.9)); tl.fromTo(res, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, t + (s.dur || 0.9)); }
        if (s.hi) hi(s.hi, t + 0.2);
        t += (s.dur || 0.9) + 0.45;
      } else if (s.say != null) {
        show(el, t);
        const ws = [...el.querySelectorAll(".sc-w")];
        const dur = Math.min(2.2, ws.length * 0.045);
        g.set(ws, { opacity: 0 });
        tl.to(ws, { opacity: 1, duration: 0.12, stagger: ws.length ? dur / ws.length : 0, immediateRender: false }, t + 0.15);
        const extra = [...el.querySelectorAll(".sc-tbl, ul, .sc-card")];
        if (extra.length) { g.set(extra, { opacity: 0 }); tl.to(extra, { opacity: 1, duration: 0.4, immediateRender: false }, t + 0.15 + dur); }
        t += dur + (extra.length ? 0.9 : 0.5);
      } else if (s.approve != null) {
        show(el, t);
        if (!s.hold) tl.set(el, { attr: { "data-s": "done" } }, t + (s.dur || 1.3));
        t += (s.dur || 1.3) + 0.4;
      } else if (s.divider != null) {
        $$(".sc-m").forEach((m) => { if (+m.dataset.i < i) tl.set(m, { display: "none" }, t); });
        show(el, t);
        t += 0.8;
      } else if (s.cmd != null) {
        show(el, t);
        const code = el.querySelector("code"), o = { n: 0 }, txt = String(s.cmd);
        const dur = Math.min(1.4, txt.length * 0.03);
        tl.to(o, { n: txt.length, duration: dur, ease: "none", immediateRender: false, onUpdate: () => (code.textContent = txt.slice(0, Math.round(o.n))) }, t);
        t += dur + 0.4;
      } else if (s.out != null) {
        show(el, t, "block");
        t += s.dur || 0.5;
      }
      // pane effects (can ride on any step, or stand alone)
      if (s.show) [].concat(s.show).forEach((k) => byK(k).forEach((e) => show(e, t - 0.2, e.classList.contains("sc-it") ? "" : "")));
      if (s.hi && s.tool == null) hi(s.hi, t - 0.2);
      if (s.tick) [].concat(s.tick).forEach((k) => byK(k).forEach((e) => tl.set(e, { attr: { "data-done": "1" } }, t - 0.2)));
      if (s.decide) { $$(".sc-ap").forEach((m) => { if (+m.dataset.i < i) tl.set(m, { attr: { "data-s": "done" } }, t - 0.2); }); }
      if (s.open) [].concat(s.open).forEach((k) => byK(k).forEach((e) => tl.set(e, { attr: { "data-hi": "1", "data-s": "open" } }, t - 0.2)));
      if (s.press) [].concat(s.press).forEach((k) => byK(k).forEach((e) => { tl.set(e, { attr: { "data-hi": "1" } }, t - 0.2); tl.set(e, { attr: { "data-s": "done" } }, t + 0.35); }));
      if (s.toggleOff) [].concat(s.toggleOff).forEach((k) => byK(k).forEach((e) => tl.set(e, { attr: { "data-on": "0" } }, t + 0.25)));
      if (s.hide) [].concat(s.hide).forEach((k) => byK(k).forEach((e) => { tl.to(e, { opacity: 0, duration: 0.3, immediateRender: false }, t - 0.2); tl.set(e, { display: "none" }, t + 0.1); }));
      if (s.toggleOn) [].concat(s.toggleOn).forEach((k) => byK(k).forEach((e) => tl.set(e, { attr: { "data-on": "1" } }, t + 0.25)));
      if (s.nav) $$("[data-nav]").forEach((e) => tl.set(e, { attr: { "data-on": e.dataset.nav === s.nav ? "1" : "0" } }, t - 0.2));
      if (s.version) {
        $$("[data-ver]").forEach((e) => tl.set(e, { display: +e.dataset.ver === s.version ? "" : "none" }, t - 0.2));
        const v = $(`.sc-ver[data-ver="${s.version}"]`);
        if (v) tl.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, t - 0.2);
      }
      if (s.built) byK("building").forEach((e) => tl.set(e, { display: "none" }, t - 0.2));
      if (s.building) byK("building").forEach((e) => { tl.set(e, { display: "flex", attr: { "data-s": "build" } }, t - 0.4); });
      if (s.pane) { const p = $(".sc-pane"); if (p) show(p, t - 0.3, ""); }
      if (s.type) [].concat(s.type).forEach((k) => byK(k).forEach((e) => {
        const val = e.dataset.val || "", o = { n: 0 };
        tl.set(e, { attr: { "data-on": "1" } }, t);
        tl.to(o, { n: val.length, duration: Math.min(1, val.length * 0.04), ease: "none", immediateRender: false, onUpdate: () => (e.textContent = val.slice(0, Math.round(o.n))) }, t);
        t += Math.min(1, val.length * 0.04) + 0.2;
      }));
      if (s.fill) {
        const fs = $$(`.sc-fill[data-si="${i}"]`);
        tl.to(fs, { opacity: 1, duration: 0.25, stagger: 0.12, immediateRender: false }, t - 0.2);
        t += fs.length * 0.12;
      }
      const paneOnly = s.slash == null && s.user == null && s.tool == null && s.say == null && s.approve == null && s.divider == null && s.cmd == null && s.out == null;
      if (paneOnly && !s.type && !s.fill) t += s.dur != null ? s.dur : 0.9;
      if (s.wait) t += s.wait;
    });
    stageEnds.push(t + 0.2);
    tl.to({}, { duration: 0.01 }, t + 0.2);
    function hi(k, at) {
      const on = new Set([].concat(k));
      $$("[data-k]").forEach((e) => { if (e.closest(".sc-pane")) tl.set(e, { attr: { "data-hi": on.has(e.dataset.k) ? "1" : "0" } }, at); });
    }
    return { tl, stageEnds };
  }

  /* ---------------- demo: loops ---------------- */
  function demo(host, spec) {
    const box = document.createElement("div");
    box.className = "dm dm--screen";
    box.innerHTML = screenHTML(spec);
    host.appendChild(box);
    if (spec.media) return { kill() { box.remove(); } };
    const { tl } = build(box, spec);
    if (RM()) { tl.progress(1); return { kill() { tl.kill(); box.remove(); } }; }
    const loop = g.timeline({ repeat: -1, repeatDelay: spec.hold || 3 });
    tl.paused(false);
    loop.add(tl, 0);
    return { kill() { loop.kill(); tl.kill(); box.remove(); } };
  }
  W.Demos.register("screen", demo);

  /* seq: several screens played one after another, e.g. "1 · Set it up" then "2 · Use it".
   * { type: "seq", items: [ screenSpec, screenSpec ] } — give each a `badge` such as "1 · Set it up". */
  function seq(host, spec) {
    const items = spec.items || [];
    const wrap = document.createElement("div");
    wrap.className = "dm dm--screen dm--seq";
    host.appendChild(wrap);
    const boxes = items.map((it) => {
      const b = document.createElement("div");
      b.className = "dm-seq__item";
      b.innerHTML = screenHTML(Object.assign({ badgeStep: true }, it));
      wrap.appendChild(b);
      return b;
    });
    const tls = items.map((it, i) => (it.media ? null : build(boxes[i], it).tl));
    const master = g.timeline({ repeat: -1, repeatDelay: spec.hold || 2.5 });
    let t = 0;
    boxes.forEach((b, i) => {
      master.set(boxes, { display: "none" }, t);
      master.set(b, { display: "block" }, t);
      master.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, t);
      const tl = tls[i];
      if (tl) { tl.paused(false); master.add(tl, t); t += tl.duration(); } else t += 6;
      t += i < boxes.length - 1 ? 1.8 : 0;
    });
    if (RM()) { master.progress(1).pause(); }
    return { kill() { master.kill(); tls.forEach((x) => x && x.kill()); wrap.remove(); } };
  }
  W.Demos.register("seq", seq);
  W.Screens = { html: screenHTML, build };

  /* ---------------- layout: one stage per → ---------------- */
  W.layouts.screenDemo = {
    render(d) {
      const stages = d.stages || [];
      return `
      <div class="scd">
        <header class="shead">
          ${d.eyebrow ? `<p class="eyebrow rv">${rich(d.eyebrow)}</p>` : ""}
          ${d.heading ? `<h2 class="h2 split">${rich(d.heading)}</h2>` : ""}
          ${d.lede ? `<p class="lede rv">${rich(d.lede)}</p>` : ""}
        </header>
        <div class="scd__body">
          <div class="scd__screen rv">${screenHTML(d.screen || {})}</div>
          ${stages.length ? `<ol class="scd__stages rv">${stages.map((s, i) => `<li data-st="${i + 1}"><span>${i + 1}</span><div><b>${rich(s.label)}</b>${s.caption ? `<p>${rich(s.caption)}</p>` : ""}</div></li>`).join("")}
            ${d.takeaway ? `<li class="scd__take"><p>${rich(d.takeaway)}</p></li>` : ""}</ol>` : ""}
        </div>
      </div>`;
    },
    mount(el, d) {
      const box = el.querySelector(".scd__screen");
      const sts = [...el.querySelectorAll(".scd__stages li[data-st]")];
      const take = el.querySelector(".scd__take");
      let tl = null, ends = [], tween = null;
      const n = (d.stages || []).length || 1;
      const fresh = () => {
        if (tl) tl.kill();
        const r = build(box, d.screen || {});
        tl = r.tl; ends = r.stageEnds;
      };
      fresh();
      const mark = (b) => {
        sts.forEach((li) => { li.classList.toggle("is-on", +li.dataset.st === b); li.classList.toggle("is-done", +li.dataset.st < b); });
        if (take) take.classList.toggle("is-on", b >= n);
      };
      const goTo = (b, animate) => {
        if (tween) { tween.kill(); tween = null; }
        const end = b ? ends[b - 1] || tl.duration() : 0;
        const start = b > 1 ? ends[b - 2] : 0;
        if (!animate || RM()) tl.time(end, false);
        else { tl.time(start, false); tween = tl.tweenFromTo(start, end); }
        mark(b);
      };
      return {
        builds: n,
        onEnter(b) { goTo(b || 0, false); },
        onBuild(b, prev) { goTo(b, b === prev + 1); },
        onLeave() { if (tween) tween.kill(); }
      };
    }
  };
})();
