/* Shared model: the anatomy of an agent (from the CFO workshop), with the four platforms participants meet.
 * Used by the explorer (M2), explorerMap (M2, M8) and diagram tag overlays.
 * Five parts around the model: knowledge, memory, tools (MCP is one way tools arrive), skills and plugins.
 * `terms` are product facts that date quickly. VERIFY against vendor docs before every delivery. */
WORKSHOP.model("agent", {
  aria: "A large language model at the centre, surrounded by knowledge, memory, tools, skills and plugins",
  lensLabel: "Platform",
  lenses: [
    { id: "claude", label: "Claude", products: "Chat · Projects · Cowork", logos: ["claude"], blurb: "Anthropic's assistant. You configure it with Projects, connectors, skills and plugins rather than code." },
    { id: "m365", label: "Microsoft 365 Copilot", products: "Copilot in Teams, Outlook, Excel", logos: ["copilot"], blurb: "Copilot inside the Microsoft 365 apps, grounded in your mail, files and meetings." },
    { id: "studio", label: "Copilot Studio", products: "Low-code agent builder", logos: ["copilot-studio"], blurb: "Build agents visually on the Power Platform, with connectors, flows and Teams publishing." },
    { id: "foundry", label: "Microsoft Foundry", products: "Pro-code agent platform", logos: ["foundry"], blurb: "Engineered agents in code on Azure, for when you need full control." }
  ],
  labels: {
    eyebrow: "Anatomy of an agent",
    heading: "Dissecting an agent",
    figure: "Fig. 1 · Anatomia dell'agente",
    figureSub: "the parts common to every agent",
    foot: "one agent · many platforms",
    mirror: "ogni agente ha la stessa anatomia",
    demoTag: "In practice",
    exampleTag: "In finance",
    lensCaption: "Shown as",
    hint: "Press → to dissect each part, or click one. Switch platform above."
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
    analogy: "A brilliant graduate on their first day: highly capable, but they don't know your organisation yet.",
    example: "Reads a supplier invoice, notices it's 3.1% over the PO, and decides to check the goods receipt before raising an exception.",
    demo: { type: "loop", center: "Goal", ring: ["Reason", "Act", "Observe"], steps: [["Reason", "Invoice is 3.1% over the PO. Check receipt first."], ["Act", "get_goods_receipt(\"PO-10482\")"], ["Observe", "Only 18 of 20 units received."], ["Reason", "Short-shipped. Raise an exception, don't pay."]] },
    terms: { claude: "Claude models (Opus, Sonnet, Haiku)", m365: "OpenAI GPT models, with Claude available in some experiences", studio: "Choose the model in agent settings", foundry: "Model catalogue: you deploy and pay per use" }
  },
  parts: [
    {
      id: "knowledge", name: "Knowledge", numeral: "II", icon: "knowledge", tagline: "What it can look up",
      definition: "The documents and data the agent searches to ground its answers: policies, the chart of accounts, past reconciliations. Retrieved when needed, so nothing is retrained.",
      analogy: "The filing cabinet and procedures binder on the graduate's desk.",
      example: "Checks the travel policy before approving a claim, and cites the clause it used.",
      demo: { type: "search", scenes: [{ label: "Expense policy", q: "Is a $240 client dinner for 3 within policy?", docs: ["Expense policy", "Delegations", "FAQ"], hit: [0, 1], ans: "Yes. The limit is $90 a head with client attendees; it needs a manager's approval.", cite: "Expense policy §4.2 · Delegations" }] },
      terms: { claude: "Project instructions and files · uploads · connectors · web search", m365: "Microsoft Graph: mail, files, meetings", studio: "Knowledge sources: SharePoint, Dataverse, files", foundry: "Azure AI Search · Foundry IQ" }
    },
    {
      id: "memory", name: "Memory", numeral: "III", icon: "memory", tagline: "What it remembers",
      definition: "What carries over between steps and sessions: the task so far, decisions made, and your preferences. Short-term memory keeps a task coherent; long-term memory saves you repeating yourself.",
      analogy: "The colleague who remembers you always code IT spend to cost centre 4410.",
      example: "Remembers last month's accrual approach and applies it this month without being told.",
      demo: { type: "remember", before: { when: "March close", text: "Accrue contractors from approved timesheets, not POs." }, store: { label: "Memory", chip: "Accrual basis: timesheets" }, after: { when: "April close", q: "Prepare contractor accruals", a: "Using approved <strong>timesheets</strong>, as agreed in March ✓" } },
      terms: { claude: "The conversation · account memory · Project memory", m365: "Conversation context · saved memories", studio: "Conversation variables and context", foundry: "Agent Service threads and memory" }
    },
    {
      id: "tools", name: "Tools", numeral: "IV", icon: "tools", tagline: "What it can do",
      definition: "Actions the agent can take: search the web, run a calculation, create a file, look up a PO, draft a journal. Some tools are built in; others arrive through connectors. MCP, the Model Context Protocol, is the open standard most connectors use: build one once and any MCP-compatible agent can use it.",
      analogy: "The graduate's system logins, with sensible access limits. MCP is the universal adapter that lets one login work in every office.",
      example: "Runs a calculation with the built-in code tool, then calls get_purchase_order through the ERP's MCP connector and drafts the bill for a person to approve.",
      demo: { type: "calls", scenes: [{ label: "AP", lines: [{ dir: "out", text: "erp.get_purchase_order(\"PO-10482\")  · via MCP", k: "tool" }, { dir: "in", text: "Hollis Ltd · $12,400 · 20 units", ok: true }, { dir: "out", text: "code.run(\"12400 / 20 * 18\")  · built in", k: "tool" }, { dir: "in", text: "$11,160 for 18 units received", ok: true }, { dir: "out", text: "erp.draft_vendor_bill(po=\"PO-10482\")  · via MCP", k: "tool" }, { dir: "in", text: "Draft bill VB-2291 · awaiting approval", badge: "draft" }] }] },
      terms: { claude: "Built-in tools (search, code, files) and connectors over MCP", m365: "Built-in actions, agents and connectors (including MCP)", studio: "Actions: connectors, agent flows and MCP tools", foundry: "Functions, OpenAPI and MCP tools" }
    },
    {
      id: "skills", name: "Skills", numeral: "V", icon: "skills", tagline: "How it does the job",
      definition: "Packaged know-how for a specific task, loaded only when relevant. A skill is a folder: SKILL.md holds the steps and rules, and it can also carry reference files, scripts and templates. Skills turn “be helpful” into “do it the way our finance team does it”.",
      analogy: "The desk procedures manual for accounts payable.",
      example: "A flux-commentary skill: pull the TB, apply materiality, explain each variance, format for the board pack.",
      demo: { type: "checklist", file: "flux-commentary/", badge: "skill", meta: "SKILL.md · references/materiality.md<br>scripts/tie_out.py · templates/board-pack.docx", steps: ["Pull current and prior TB", "Apply materiality from the reference file", "Explain each material movement", "Tie out with the script, format with the template"] },
      terms: { claude: "Skills: SKILL.md plus references, scripts and templates", m365: "Agent instructions", studio: "Instructions, topics and agent flows", foundry: "Instructions, workflows and code" }
    },
    {
      id: "plugins", name: "Plugins", numeral: "VI", icon: "app", tagline: "How it's packaged and controlled",
      definition: "A plugin bundles everything an agent needs for a job into one install: skills, connectors, commands people type, subagents that specialise, and hooks that enforce rules automatically. It's how one person's setup becomes the whole team's.",
      analogy: "The month-end pack a new starter is handed: procedures, system access, checklists and the controls they must follow, all in one.",
      example: "A month-end close plugin: the flux and accruals skills, ERP and document connectors, a /close-pack command, a reviewer subagent, and a hook that blocks journals over $10k without approval.",
      demo: { type: "hub", center: "Plugin", centerSub: "one install", systems: ["Skills", "Connectors", "Commands", "Subagents", "Hooks"], icon: "app", caption: "Everything for the job, installed together" },
      terms: { claude: "Plugins: skills, connectors, commands, subagents and hooks", m365: "Agents published to the agent store", studio: "Solutions: agents, topics, flows and connections packaged together", foundry: "Agent templates and deployments" }
    }
  ]
});
