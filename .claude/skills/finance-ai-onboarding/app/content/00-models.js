/* Realistic screen recreations (js/screens.js), shared by the explorer, the "Claude family" and
 * "What every chat starts with" slides. Kōwhai sample data throughout. These are recreations, not recordings:
 * add media: "assets/media/<file>.mp4" to any of them to show a real capture instead. VERIFY the UI still looks like this. */
WORKSHOP.demoLib = {
  invoice: { type: "screen", app: "claude", crumb: "Kōwhai · Accounts payable", chatTitle: "Hollis invoice", steps: [
    { user: "Hollis invoice INV-2291 is $12,400. OK to pay?", files: ["INV-2291.pdf"] },
    { tool: "ERP · get_purchase_order", kind: "connector", sub: "PO-10482", result: "Hollis Ltd · $12,400 · 20 units" },
    { tool: "ERP · get_item_receipt", kind: "connector", sub: "PO-10482", result: "18 of 20 units received" },
    { say: "Not in full yet. Only <strong>18 of 20 units</strong> have been received, so the invoice is <strong>$1,240</strong> ahead of what's arrived. I'd hold it and send Hollis a short-shipment query." }
  ] },
  knowledge: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: "Client dinner claim",
    pane: { kind: "project", name: "Kōwhai · FY27", instructions: "Kōwhai Ltd, NZ. Year end 31 March. Report in NZD thousands. Cite the policy clause for any policy answer.",
      files: [{ k: "exp", name: "Expense policy.pdf", meta: "Updated Feb 2027" }, { k: "coa", name: "Chart of accounts.xlsx" }, { k: "tb", name: "TB_Mar.xlsx" }],
      connectors: [{ k: "sp", name: "SharePoint", logo: "sharepoint" }, { k: "erp", name: "ERP", icon: "db" }] },
    steps: [
      { user: "Is a $240 client dinner for 3 people within policy?" },
      { tool: "Searched Project files", kind: "file", sub: "Expense policy.pdf", result: "§4.2: up to $90 a head with client attendees", hi: "exp" },
      { tool: "SharePoint · search", kind: "connector", sub: "Delegations of authority", result: "Manager approval up to $500", hi: "sp" },
      { say: "Yes. $80 a head is under the <strong>$90 limit</strong> (Expense policy §4.2). It needs your <strong>manager's approval</strong> (Delegations, row 12).", hi: [] }
    ] },
  memory: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: "March accruals",
    pane: { kind: "memory", title: "Project memory", badge: "Kōwhai · FY27", lede: "What Claude has learned in this Project. You can view, edit or delete any of it.",
      items: [{ k: "m1", text: "Reports go to the financial controller, in NZD thousands" }, { k: "m2", text: "Board pack is due on the 5th working day" }, { k: "m3", text: "Contractor accruals: use approved timesheets, not POs", hidden: true }] },
    steps: [
      { user: "From now on, accrue contractors from approved timesheets, not POs." },
      { tool: "Updated memory", kind: "memory", sub: "Accrual basis", show: "m3", hi: "m3" },
      { say: "Got it. I'll use approved timesheets for contractor accruals in this Project.", wait: 0.8 },
      { divider: "New chat · April close", hi: [] },
      { user: "Prepare April contractor accruals." },
      { tool: "Recalled from memory", kind: "memory", sub: "Accrual basis: timesheets", hi: "m3" },
      { say: "Using <strong>approved timesheets</strong>, as agreed in March: 64 hours across 3 contractors, <strong>$11,840</strong> to accrue." }
    ] },
  tools: { type: "screen", app: "claude", crumb: "Kōwhai · Accounts payable", chatTitle: "Bill PO-10482",
    pane: { kind: "connectors", title: "Tools and connectors", items: [
      { k: "web", name: "Web search", sub: "Built in", icon: "search" }, { k: "code", name: "Code execution", sub: "Built in · calculations and files", icon: "flow" },
      { k: "erp", name: "ERP", sub: "Connector · MCP", icon: "db" }, { k: "sp", name: "SharePoint", sub: "Connector · MCP", logo: "sharepoint" }, { k: "gm", name: "Gmail", sub: "Connector · MCP", logo: "gmail", on: false }] },
    steps: [
      { user: "Bill PO-10482 for what we actually received." },
      { tool: "ERP · get_purchase_order", kind: "connector", result: "Hollis Ltd · $12,400 · 20 units", hi: "erp" },
      { tool: "ERP · get_item_receipt", kind: "connector", result: "18 of 20 received", hi: "erp" },
      { tool: "Ran code", kind: "code", sub: "12,400 ÷ 20 × 18", result: "$11,160", hi: "code" },
      { approve: "Allow ERP · create_vendor_bill?", sub: "Draft only · $11,160", hi: "erp" },
      { tool: "ERP · create_vendor_bill", kind: "connector", result: "Draft VB-2291 created" },
      { say: "Draft bill <strong>VB-2291</strong> for <strong>$11,160</strong> is in the ERP, waiting for approval.", hi: [] }
    ] },
  skills: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: "March commentary",
    pane: { kind: "folder", title: "flux-commentary/", badge: "Skill", lines: [
      { k: "sk", text: "SKILL.md", note: "steps, style, checks" }, { text: "references/", dir: true }, { k: "ref", text: "materiality.md", depth: 1 }, { text: "coa-mapping.xlsx", depth: 1 },
      { text: "scripts/", dir: true }, { k: "scr", text: "tie_out.py", depth: 1 }, { text: "templates/", dir: true }, { k: "tpl", text: "board-pack.docx", depth: 1 }] },
    steps: [
      { user: "Write the March flux commentary for the board pack." },
      { tool: "Using skill · flux-commentary", kind: "skill", sub: "Read SKILL.md", hi: "sk" },
      { tool: "Read materiality.md", kind: "skill", result: "Explain movements over $50k or 10%", hi: "ref" },
      { tool: "Ran tie_out.py", kind: "code", result: "Ties to TB ✓", hi: "scr" },
      { tool: "Filled board-pack.docx", kind: "skill", hi: "tpl" },
      { say: "March commentary is ready: <strong>6 material movements</strong> explained, tied to the TB, in the board-pack format.", card: { title: "Flux commentary – March.docx", sub: "Word document", icon: "doc" }, hi: [] }
    ] },
  plugins: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: "Close status",
    pane: { kind: "plugin", name: "Month-end close", by: "Kōwhai Finance", version: "1.2", desc: "Everything the team uses for month-end, installed together.", parts: [
      { k: "p-sk", label: "Skills", value: "flux-commentary, contractor-accruals", icon: "skills" }, { k: "p-con", label: "Connectors", value: "ERP, SharePoint", icon: "mcp" },
      { k: "p-cmd", label: "Commands", value: "/close-status, /flux", icon: "arrow" }, { k: "p-sub", label: "Subagents", value: "reviewer", icon: "team" },
      { k: "p-hook", label: "Hooks", value: "Hold journals over $10k for approval", icon: "shield" }] },
    steps: [
      { press: "install", wait: 1 },
      { user: "/close-status" },
      { tool: "/close-status", kind: "command", sub: "Close tracker", hi: "p-cmd" },
      { tool: "ERP · list_open_items", kind: "connector", result: "4 reconciliations open", hi: "p-con" },
      { tool: "Reviewer", kind: "subagent", sub: "Re-checked 6 reconciliations", result: "1 point: bank rec timing", hi: "p-sub" },
      { tool: "Journal JE-3044 held", kind: "hook", sub: "$48,200 · needs an approver", hi: "p-hook" },
      { say: "Day 3 of 5: <strong>4 reconciliations</strong> open, 1 review point on the bank rec, and the $48,200 freight journal is <strong>waiting for approval</strong>.", hi: [] }
    ] }
};

/* Shared model: the anatomy of an agent (from the CFO workshop), with the four platforms participants meet.
 * Used by the explorer (M2), explorerMap (M2, M8) and diagram tag overlays.
 * Five parts around the model: knowledge, memory, tools (MCP is one way tools arrive), skills and plugins.
 * `terms` are product facts that date quickly. VERIFY against vendor docs before every delivery. */
/* "Set it up" screens: how each thing is created, played before the "use it" screen.
 * Menu names follow the Claude apps in December 2026 (Settings → Your Claude; sidebar → Projects and Plugins).
 * VERIFY before each delivery: these menus move. */
(function (L) {
  const SETTINGS_NAV = [
    { k: "acc", label: "Account", icon: "user" }, { k: "bill", label: "Billing", icon: "doc" }, { k: "use", label: "Usage", icon: "clock" },
    { k: "app", label: "Appearance", icon: "spark" }, { k: "yc", label: "Your Claude", icon: "llm" }, { k: "cap", label: "Capabilities", icon: "tools" },
    { k: "priv", label: "Privacy", icon: "shield" }, { k: "plug", label: "Plugins", icon: "app" }, { k: "code", label: "Code", icon: "flow" }
  ];
  const SIDEBAR = [
    { k: "new", label: "New chat", icon: "spark" }, { k: "chats", label: "Chats", icon: "llm" }, { k: "proj", label: "Projects", icon: "knowledge" },
    { k: "plug", label: "Plugins", icon: "app" }, { k: "art", label: "Artifacts", icon: "doc" }
  ];
  const settings = (badge, navOn, sections, steps) => ({ type: "screen", app: "settings", title: "Claude · Settings", badge,
    pane: { kind: "form", navTitle: "Settings", nav: SETTINGS_NAV, navOn: "acc", sections }, steps: [{ nav: navOn, dur: 0.8 }].concat(steps) });
  const page = (badge, title, navOn, crumb, sections, steps) => ({ type: "screen", app: "web", title, badge,
    pane: { kind: "form", nav: SIDEBAR, navOn: "chats", crumb, sections }, steps: [{ nav: navOn, dur: 0.8 }].concat(steps) });
  const use = (x, badge) => Object.assign({}, x, { badge: badge || "2 · Use it" });

  L.prefsUse = { type: "screen", app: "claude", chatTitle: "Freight note",
    pane: { kind: "memory", title: "Your instructions", lede: "Claude keeps these in mind in every chat.", items: [{ k: "p1", text: "NZ English. Amounts in NZD thousands." }, { k: "p2", text: "Tables over long prose." }, { k: "p3", text: "Flag any assumption you make." }] },
    steps: [{ user: "Quick note on the freight variance for my manager." }, { tool: "Applied your instructions", kind: "memory", hi: ["p1", "p2", "p3"] }, { say: "Freight is <strong>$48k over budget</strong> (40%). <i>Assumption: the March fuel surcharge continues.</i>", table: { cols: ["$k", "Mar", "Budget", "Var"], rows: [["Freight", "168", "120", "48"]] }, hi: [] }] };

  L.prefs = { type: "seq", items: [
    settings("1 · Set it up", "yc", [
      { title: "Instructions", sub: "Claude keeps these in mind across your chats.", rows: [{ k: "instr", control: "textarea", value: "NZ English, amounts in NZD thousands. Tables over long prose. Flag any assumption you make." }] },
      { title: "Memory", rows: [{ title: "Search and reference chats", control: "toggle", k: "t1", on: true }, { title: "Generate memory from chats and sessions", control: "toggle", k: "t2", on: true }] }
    ], [{ hi: "instr", dur: 0.6 }, { type: "instr" }, { hi: [], wait: 1 }]),
    use(L.prefsUse)
  ] };

  L.memory = { type: "seq", items: [
    settings("1 · Set it up", "yc", [
      { title: "Memory", rows: [
        { title: "Search and reference chats", sub: "Let Claude find details in past chats", control: "toggle", k: "t1" },
        { title: "Generate memory from chats and sessions", sub: "Each Project keeps its own memory", control: "toggle", k: "t2" },
        { title: "Claude's memory", sub: "View, add to, edit or delete what's in memory", control: "button", k: "open", label: "Open", done: "Opened" }
      ] }
    ], [{ hi: "t1", toggleOn: "t1" }, { hi: "t2", toggleOn: "t2" }, { press: "open", wait: 0.8 }]),
    use(L.memory)
  ] };

  L.knowledge = { type: "seq", items: [
    page("1 · Set it up", "Claude · New project", "proj", "Projects › <b>New project</b>", [
      { rows: [
        { title: "Name", control: "input", k: "pname", value: "Kōwhai · FY27" },
        { title: "Project instructions", sub: "Read at the start of every chat in this Project", control: "textarea", k: "pinstr", value: "Kōwhai Ltd, NZ. Year end 31 March. Report in NZD thousands. Cite the policy clause for any policy answer." }
      ] },
      { title: "Files", rows: [
        { title: "Add files", sub: "Policies, TBs, last year's pack", control: "button", k: "add", label: "+ Add", done: "Added" },
        { control: "file", k: "pf1", title: "Expense policy.pdf", hidden: true }, { control: "file", k: "pf2", title: "Chart of accounts.xlsx", hidden: true }, { control: "file", k: "pf3", title: "TB_Mar.xlsx", hidden: true }
      ] }
    ], [{ type: "pname" }, { type: "pinstr" }, { press: "add", dur: 0.5 }, { show: ["pf1", "pf2", "pf3"], wait: 1 }]),
    use(L.knowledge)
  ] };

  L.tools = { type: "seq", items: [
    page("1 · Set it up", "Claude · Plugins", "plug", "Plugins › <b>Connectors</b> · browse and connect", [
      { rows: [
        { control: "card", icon: "db", title: "ERP", sub: "Connector · MCP · read records, draft bills and journals", k: "c-erp", label: "Connect", done: "Connected" },
        { control: "card", logo: "sharepoint", title: "SharePoint", sub: "Connector · MCP · search and read files", k: "c-sp", label: "Connect", done: "Connected" },
        { control: "card", logo: "gmail", title: "Gmail", sub: "Connector · MCP · read and draft email", k: "c-gm", label: "Connect", done: "Connected" }
      ] },
      { title: "Built in", sub: "Web search and code execution are on in <b>Settings → Capabilities</b>." }
    ], [{ press: "c-erp", wait: 0.6 }, { press: "c-sp", wait: 1 }]),
    use(L.tools)
  ] };

  L.skills = { type: "seq", items: [
    page("1 · Set it up", "Claude · Plugins", "plug", "Plugins › <b>Add</b> › Upload plugin", [
      { rows: [
        { title: "Upload a skill or plugin", sub: "A ZIP of the skill folder, or ask Claude to create one with you", control: "button", k: "up", label: "Upload", done: "Uploaded" },
        { control: "file", k: "zip", icon: "skills", title: "flux-commentary.zip", sub: "SKILL.md · references · scripts · templates", hidden: true }
      ] },
      { title: "Your skills", rows: [
        { title: "flux-commentary", sub: "Explains material movements for the board pack", control: "toggle", k: "on1", rk: "row1", hidden: false },
        { title: "contractor-accruals", sub: "Accrues contractors from approved timesheets", control: "toggle", k: "on2", on: true }
      ] }
    ], [{ press: "up", dur: 0.5 }, { show: "zip", dur: 0.8 }, { hi: "on1", toggleOn: "on1", wait: 1 }]),
    use(L.skills)
  ] };

  L.plugins = use(L.plugins, "Install it, then use it");
})(WORKSHOP.demoLib);

WORKSHOP.model("agent", {
  aria: "A large language model at the centre, surrounded by knowledge, memory, tools, skills and plugins",
  lensLabel: "Platform",
  // Microsoft views only when the Microsoft module is on (config.chapters.microsoft)
  lenses: [
    { id: "claude", label: "Claude", products: "Chat · Projects · Cowork", logos: ["claude"], blurb: "Anthropic's assistant. You configure it with Projects, connectors, skills and plugins rather than code." },
  ].concat(!WORKSHOP.on("microsoft") ? [] : [
    { id: "m365", label: "Microsoft 365 Copilot", products: "Copilot in Teams, Outlook, Excel", logos: ["copilot"], blurb: "Copilot inside the Microsoft 365 apps, grounded in your mail, files and meetings." },
    { id: "studio", label: "Copilot Studio", products: "Low-code agent builder", logos: ["copilot-studio"], blurb: "Build agents visually on the Power Platform, with connectors, flows and Teams publishing." },
    { id: "foundry", label: "Microsoft Foundry", products: "Pro-code agent platform", logos: ["foundry"], blurb: "Engineered agents in code on Azure, for when you need full control." }
  ]),
  labels: {
    eyebrow: "Anatomy of an agent",
    heading: "Dissecting an agent",
    figure: "Fig. 1 · Anatomia dell'agente",
    figureSub: "the parts common to every agent",
    foot: "one agent · many platforms",
    mirror: "ogni agente ha la stessa anatomia",
    demoTag: "In Claude",
    sourcesTag: "In Claude it comes from",
    lensCaption: "Shown as",
    hint: "Press → to dissect each part, or click one."
  },
  overview: {
    eyebrow: "How an agent works",
    heading: "A loop, not a lookup",
    body: [
      "A chatbot answers once. An agent works in a <strong>loop</strong>: it takes a goal, reasons about the next step, acts with a tool, looks at the result, and goes again until the job is done.",
      "The model in the middle does the reasoning. The five parts around it decide what it <em>knows</em>, what it <em>remembers</em>, what it can <em>do</em>, <em>how</em> it does the work, and how it is <em>packaged and controlled</em>."
    ],
    showLoop: true
  },
  loop: ["Goal", "Reason", "Act", "Observe"],
  core: {
    id: "llm", name: "Large Language Model", short: "LLM", numeral: "I", icon: "llm",
    tagline: "The reasoning engine",
    definition: "A model trained on vast amounts of text that can understand a request, reason about it and decide what to do next. On its own it only knows its training data and forgets everything between conversations.",
    demo: WORKSHOP.demoLib.invoice,
    terms: { claude: "Claude models (Opus, Sonnet, Haiku)", m365: "OpenAI GPT models, with Claude available in some experiences", studio: "Choose the model in agent settings", foundry: "Model catalogue: you deploy and pay per use" }
  },
  parts: [
    {
      id: "knowledge", name: "Knowledge", numeral: "II", icon: "knowledge", tagline: "What it can look up",
      definition: "The documents and data the agent searches to ground its answers: policies, the chart of accounts, past reconciliations. Retrieved when needed, so nothing is retrained.",
      sources: ["Project instructions", "Project files", "Chat uploads", "Connectors", "Web search"],
      demo: WORKSHOP.demoLib.knowledge,
      terms: { claude: "Project instructions and files · uploads · connectors · web search", m365: "Microsoft Graph: mail, files, meetings", studio: "Knowledge sources: SharePoint, Dataverse, files", foundry: "Azure AI Search · Foundry IQ" }
    },
    {
      id: "memory", name: "Memory", numeral: "III", icon: "memory", tagline: "What it remembers",
      definition: "What carries over between steps and sessions: the task so far, decisions made, and your preferences. Short-term memory keeps a task coherent; long-term memory saves you repeating yourself.",
      sources: ["This chat", "Account memory", "Project memory", "Chat search"],
      demo: WORKSHOP.demoLib.memory,
      terms: { claude: "The conversation · account memory · Project memory", m365: "Conversation context · saved memories", studio: "Conversation variables and context", foundry: "Agent Service threads and memory" }
    },
    {
      id: "tools", name: "Tools", numeral: "IV", icon: "tools", tagline: "What it can do",
      definition: "Actions the agent can take: search the web, run a calculation, create a file, look up a PO, draft a journal. Some tools are built in; others arrive through connectors. MCP, the Model Context Protocol, is the open standard most connectors use: build one once and any MCP-compatible agent can use it.",
      sources: ["Built-in tools: search, code, files", "Connectors over MCP", "Browser and computer use"],
      demo: WORKSHOP.demoLib.tools,
      terms: { claude: "Built-in tools (search, code, files) and connectors over MCP", m365: "Built-in actions, agents and connectors (including MCP)", studio: "Actions: connectors, agent flows and MCP tools", foundry: "Functions, OpenAPI and MCP tools" }
    },
    {
      id: "skills", name: "Skills", numeral: "V", icon: "skills", tagline: "How it does the job",
      definition: "Packaged know-how for a specific task, loaded only when relevant. A skill is a folder: SKILL.md holds the steps and rules, and it can also carry reference files, scripts and templates. Skills turn “be helpful” into “do it the way our finance team does it”.",
      sources: ["SKILL.md", "Reference files", "Scripts", "Templates", "Built-in skills"],
      demo: WORKSHOP.demoLib.skills,
      terms: { claude: "Skills: SKILL.md plus references, scripts and templates", m365: "Agent instructions", studio: "Instructions, topics and agent flows", foundry: "Instructions, workflows and code" }
    },
    {
      id: "plugins", name: "Plugins", numeral: "VI", icon: "app", tagline: "How it's packaged and controlled",
      definition: "A plugin bundles everything an agent needs for a job into one install: skills, connectors, commands people type, subagents that specialise, and hooks that enforce rules automatically. It's how one person's setup becomes the whole team's.",
      sources: ["Skills", "Connectors", "Commands", "Subagents", "Hooks"],
      demo: WORKSHOP.demoLib.plugins,
      terms: { claude: "Plugins: skills, connectors, commands, subagents and hooks", m365: "Agents published to the agent store", studio: "Solutions: agents, topics, flows and connections packaged together", foundry: "Agent templates and deployments" }
    }
  ]
});
