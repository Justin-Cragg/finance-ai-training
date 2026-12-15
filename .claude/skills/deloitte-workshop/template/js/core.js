/* Core namespace, helpers, logo + icon registry. Loaded before content files. */
(function () {
  const W = (window.WORKSHOP = window.WORKSHOP || {});
  W.config = window.WORKSHOP_CONFIG || {};
  W.chapters = W.chapters || [];
  W.layouts = W.layouts || {};

  /** Content files call WORKSHOP.chapter({...}) to register a chapter. */
  W.chapter = (def) => W.chapters.push(def);
  /** True unless config.chapters switches this id off. Content can use it to drop Microsoft-only lines: WORKSHOP.on("microsoft"). */
  W.on = (id) => (W.config.chapters || {})[id] !== false;

  /** Shared data models (used by the explorer, explorerMap, diagram tags and compare icon rows).
   *  Register once:  WORKSHOP.model("agent", { core, parts, lenses, … })
   *  Reference from a slide:  data: { model: "agent" }   (or put the model object inline as data.model). */
  /** Custom explorer demos can be registered from content files (before js/demos.js loads); they're queued here. */
  W._demoQueue = [];
  W.Demos = { register: (name, fn) => W._demoQueue.push([name, fn]) };

  W.models = W.models || {};
  W.model = (name, def) => (W.models[name] = def);
  W.resolveModel = (d = {}) => {
    const m = d.model;
    if (typeof m === "string") return W.models[m] || null;
    return m || (d.core ? d : null);
  };

  /** HTML-escape plain text. Content strings may contain a small set of inline tags (<em>, <strong>, <br>), so
   *  use W.rich() for those and W.esc() for anything that must be literal. */
  W.esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  W.rich = (s) =>
    W.esc(s).replace(/&lt;(\/?)(em|strong|b|i|br|sup|small)\s*\/?&gt;/g, "<$1$2>");

  W.reducedMotion = () => {
    const opt = (W.config.options || {}).reducedMotion;
    if (opt === true) return true;
    if (opt === false) return false;
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  /* ---------------- Logos ----------------
   * mono: single-colour marks that are recoloured to the slide's foreground colour. */
  const L = "assets/logos/";
  W.LOGOS = {
    deloitte:        { src: L + "deloitte.svg", name: "Deloitte" },
    anthropic:       { src: L + "anthropic.svg", name: "Anthropic", mono: true },
    claude:          { src: L + "claude.svg", name: "Claude" },
    openai:          { src: L + "openai.svg", name: "OpenAI", mono: true },
    microsoft:       { src: L + "microsoft.svg", name: "Microsoft" },
    copilot:         { src: L + "copilot.svg", name: "Microsoft 365 Copilot" },
    "copilot-studio":{ src: L + "copilot-studio.svg", name: "Copilot Studio" },
    "power-automate":{ src: L + "power-automate.svg", name: "Power Automate" },
    dataverse:       { src: L + "dataverse.svg", name: "Dataverse" },
    agent365:        { src: L + "agent365.svg", name: "Microsoft Agent 365" },
    foundry:         { src: L + "foundry.svg", name: "Microsoft Foundry" },
    azure:           { src: L + "azure.svg", name: "Microsoft Azure" },
    teams:           { src: L + "teams.svg", name: "Microsoft Teams" },
    outlook:         { src: L + "outlook.svg", name: "Outlook" },
    gmail:           { src: L + "gmail.svg", name: "Gmail" },
    "google-drive":  { src: L + "google-drive.svg", name: "Google Drive" },
    notion:          { src: L + "notion.svg", name: "Notion" },
    sharepoint:      { src: L + "sharepoint.svg", name: "SharePoint" },
    onedrive:        { src: L + "onedrive.svg", name: "OneDrive" },
    aws:             { src: L + "aws.svg", name: "AWS", mono: true },
    bedrock:         { src: L + "bedrock.svg", name: "Amazon Bedrock", mono: true },
    grok:            { src: L + "grok.svg", name: "Grok", mono: true },
    xai:             { src: L + "xai.svg", name: "xAI", mono: true },
    meta:            { src: L + "meta.svg", name: "Meta" },
    mcp:             { src: L + "mcp.svg", name: "Model Context Protocol", mono: true },
    slack:           { src: L + "slack.svg", name: "Slack" },
    "google-calendar": { src: L + "google-calendar.svg", name: "Google Calendar" },
    confluence:      { src: L + "confluence.svg", name: "Confluence" },
    jira:            { src: L + "jira.svg", name: "Jira" },
    asana:           { src: L + "asana.svg", name: "Asana" },
    salesforce:      { src: L + "salesforce.svg", name: "Salesforce" },
    hubspot:         { src: L + "hubspot.svg", name: "HubSpot" },
    oracle:          { src: L + "oracle.svg", name: "Oracle NetSuite" },
    xero:            { src: L + "xero.svg", name: "Xero" },
    quickbooks:      { src: L + "quickbooks.svg", name: "QuickBooks" },
    snowflake:       { src: L + "snowflake.svg", name: "Snowflake" },
    databricks:      { src: L + "databricks.svg", name: "Databricks" },
    box:             { src: L + "box.svg", name: "Box" }
  };

  /** Returns an <img> for a logo key; falls back to a text wordmark if the key/file is missing. */
  W.logo = (key, cls = "") => {
    const l = W.LOGOS[key];
    if (!l) return `<span class="logo logo--text ${cls}">${W.esc(key)}</span>`;
    return `<img class="logo ${l.mono ? "logo--mono" : ""} ${cls}" src="${l.src}" alt="${W.esc(l.name)}" title="${W.esc(l.name)}" draggable="false" onerror="this.outerHTML='<span class=&quot;logo logo--text ${cls}&quot;>${W.esc(l.name)}</span>'">`;
  };
  W.logos = (keys = [], cls = "") => (keys || []).map((k) => W.logo(k, cls)).join("");

  /* ---------------- Line icons (24px grid, stroke = currentColor) ---------------- */
  const P = {
    llm: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    knowledge: '<path d="M4 4.5h6.5a2 2 0 0 1 2 2V20a1.6 1.6 0 0 0-1.6-1.6H4z"/><path d="M20 4.5h-6.5a2 2 0 0 0-2 2V20a1.6 1.6 0 0 1 1.6-1.6H20z"/><path d="M6.5 8.5h3.5M6.5 11.5h3.5M14 8.5h3.5M14 11.5h3.5"/>',
    memory: '<path d="M12 3.5a8.5 8.5 0 1 1-8.3 6.6"/><path d="M3.2 4.8v5.4h5.4"/><path d="M12 8v4.4l3 1.8"/>',
    skills: '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M8 8.5l1.3 1.3L11.8 7.3M8 13.5l1.3 1.3 2.5-2.5M13.8 8.6h2.6M13.8 13.6h2.6M8 17.6h8.4"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3z" transform="translate(-1.5 -0.5)"/><path d="M5.5 5.5l3.2 3.2M4 7l3-3"/>',
    mcp: '<path d="M9 3.5v4M15 3.5v4"/><path d="M6.5 7.5h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 16.5v4"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="2.6"/><path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6"/>',
    doc: '<path d="M6 3.5h8l4 4V20.5H6z"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6"/>',
    app: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 8.5h18M6 6.5h.01M8.5 6.5h.01"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    flow: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a4 4 0 0 1 4 4v5.5"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M12 8.5l1.2 2.3 2.3 1.2-2.3 1.2L12 15.5l-1.2-2.3L8.5 12l2.3-1.2z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.6A3.8 3.8 0 0 1 17.5 18.5z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    team: '<circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.5"/><path d="M3 19.5a6 6 0 0 1 12 0M14.5 15.2a5 5 0 0 1 6.5 4.3"/>'
  };
  W.ICONS = P;
  W.icon = (name, cls = "") =>
    `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.spark}</svg>`;

  /** Wrap each word of an element's text in masked spans for line-by-line reveal (keeps inline <em> etc.). */
  W.splitWords = (el) => {
    if (!el || el.dataset.split === "done") return;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
            else {
              const o = document.createElement("span");
              o.className = "w";
              const i = document.createElement("span");
              i.className = "wi";
              i.textContent = part;
              o.appendChild(i);
              frag.appendChild(o);
            }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    };
    walk(el);
    el.dataset.split = "done";
  };

  W.qs = (sel, root = document) => root.querySelector(sel);
  W.qsa = (sel, root = document) => [...root.querySelectorAll(sel)];
  W.wait = (ms) => new Promise((r) => setTimeout(r, ms));
})();
