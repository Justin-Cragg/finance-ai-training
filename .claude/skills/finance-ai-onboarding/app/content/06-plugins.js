/* M6 · Plugins (40 min). Opens day 2. Plugin features and distribution options date quickly: VERIFY. */
WORKSHOP.chapter({
  id: "plugins",
  title: "Plugins",
  short: "Plugins",
  summary: "Bundle skills, connectors, commands, subagents and hooks into one installable toolkit.",
  duration: "40 min",
  lede: "Day 2. From one skill to a toolkit a whole team installs in one click.",
  openerNotes: "Welcome back. Recap day 1 in one breath: anatomy, Claude, MCP, skills. Today we package, automate, compare and build.",
  slides: [
    {
      layout: "layerZoom",
      title: "What's inside a plugin",
      theme: "dark",
      notes: [
        "Click a layer to zoom into it; Esc zooms out. Walk them left to right.",
        "Everything inside is something they already know from day 1, except subagents and hooks, which M7 covers in depth.",
        "VERIFY current plugin capabilities before each delivery."
      ],
      data: {
        eyebrow: "Anatomy of a plugin",
        heading: "One install. <em>A whole toolkit.</em>",
        root: {
          title: "Plugin · month-end close",
          children: [
            { title: "Skills", sub: "How the work is done", icon: "skills", body: "The procedures: flux commentary, accruals, reconciliation triage.", points: ["Loaded only when relevant", "Same SKILL.md format as day 1", "Client facts still come from each Project"] },
            { title: "Connectors", sub: "What it can reach", icon: "mcp", body: "MCP servers the skills need: the ERP, the document store, the close tracker.", points: ["Configured once in the plugin", "Each still signs in as its own role"] },
            { title: "Commands", sub: "Shortcuts people type", icon: "arrow", body: "Slash commands such as /close-pack or /flux that start a task with the right context.", points: ["Easy to remember", "Consistent across the team"] },
            { title: "Subagents", sub: "Specialists it can call", icon: "team", body: "Focused helpers with their own instructions, such as a reviewer that checks the preparer's work.", points: ["Maker and checker", "Keeps the main task's context clean"] },
            { title: "Hooks", sub: "Rules that always run", icon: "shield", body: "Automatic checks before or after an action, such as blocking a large journal or logging every ERP call.", points: ["Not left to the model's judgement", "Your control framework, enforced"] }
          ]
        }
      }
    },
    {
      layout: "cards",
      title: "A worked example",
      theme: "light",
      notes: "A real shape of plugin we would build for a client's finance team. The participants' W5 plugins are smaller versions of this.",
      data: {
        eyebrow: "Worked example",
        heading: "The month-end close plugin.",
        columns: 4,
        build: true,
        cards: [
          { num: "3", icon: "skills", title: "Skills", body: "Flux commentary, contractor accruals, bank reconciliation triage." },
          { num: "2", icon: "mcp", title: "Connectors", body: "ERP (read, draft journals) and SharePoint (close folder)." },
          { num: "2", icon: "arrow", title: "Commands", body: "/close-status for the tracker; /flux for commentary." },
          { num: "2", icon: "shield", title: "Hooks", body: "Block journals over $10k without approval; log every ERP write." }
        ],
        takeaway: "Install once, and <strong>the whole team works the same way</strong>."
      }
    },
    {
      layout: "steps",
      title: "How plugins are shared",
      theme: "dark",
      notes: "Organisations can provide approved plugins centrally; individuals can add them from a marketplace. VERIFY current admin controls and marketplace options.",
      data: {
        eyebrow: "Sharing",
        heading: "From your laptop to <em>the whole team</em>.",
        steps: [
          { title: "Build", body: "Start from skills that already work.", icon: "skills" },
          { title: "Package", body: "Add connectors, commands and hooks.", icon: "app" },
          { title: "Publish", body: "To a marketplace or your organisation.", icon: "cloud" },
          { title: "Install", body: "People add it in one click.", icon: "team" },
          { title: "Update", body: "New versions reach everyone.", icon: "clock" }
        ],
        takeaway: "Treat a plugin like a <strong>controlled template</strong>: owned, versioned, reviewed."
      }
    },
    {
      layout: "split",
      title: "Skill or plugin",
      theme: "light",
      notes: "Don't over-engineer. Most individual needs are a skill. Plugins earn their keep when a team needs the same toolkit and controls.",
      data: {
        eyebrow: "When to package",
        heading: "Start with a skill. <em>Package when a team needs it.</em>",
        left: { title: "A skill is enough when", tone: "keep", items: ["It's one task, for you", "It needs no special connector", "No controls need enforcing", "You're still iterating on it"] },
        right: { title: "Build a plugin when", tone: "fade", items: ["A team needs the same toolkit", "Skills depend on specific connectors", "Hooks must enforce a control", "It needs an owner and versions"] },
        takeaway: "Plugins are how <strong>good practice scales</strong> across a team or a client."
      }
    }
  ]
});
