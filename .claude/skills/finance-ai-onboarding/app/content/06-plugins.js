/* M6 · Plugins (60 min). Opens day 2. The full plugin toolkit: skills, connectors, commands, subagents and hooks.
 * Plugin structure, hook events and distribution options date quickly: VERIFY before each delivery. */
WORKSHOP.chapter({
  id: "plugins",
  title: "Plugins",
  short: "Plugins",
  summary: "Bundle skills, connectors, commands, subagents and hooks into one installable toolkit, and know when to use each part.",
  duration: "60 min",
  lede: "Day 2. From one skill to a toolkit a whole team installs in one click.",
  openerNotes: "Welcome back. Recap day 1 in one breath: anatomy, Claude, tools, skills. Today we package, automate, compare and build. This module goes part by part through a plugin: commands, subagents and hooks are new; skills and connectors they already know.",
  slides: [

    {
      layout: "layerZoom",
      title: "What's inside a plugin",
      theme: "dark",
      notes: [
        "Click a layer to zoom into it; Esc zooms out. Walk them left to right.",
        "Skills and connectors they already know from day 1. Commands, subagents and hooks are new: the next slides take each in turn.",
        "VERIFY current plugin capabilities before each delivery."
      ],
      data: {
        eyebrow: "Anatomy of a plugin",
        heading: "One install. <em>A whole toolkit.</em>",
        root: {
          title: "Plugin · month-end close",
          columns: 5,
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
      layout: "filePeek",
      title: "A plugin is a folder",
      theme: "light",
      notes: [
        "Press → to light up each part. Same idea as the skill folder in M5, one level up: a plugin is a folder of folders with a small manifest.",
        "Nobody needs to memorise the file names. The point is that every part is a plain file someone can read, review and version.",
        "VERIFY the current plugin folder structure and file names before each delivery."
      ],
      data: {
        eyebrow: "Under the bonnet",
        heading: "Five parts, <em>one folder</em>.",
        file: "month-end-close/",
        path: "plugins/",
        lines: [
          "month-end-close/",
          "├── .claude-plugin/plugin.json",
          "│     name, version, owner, description",
          "│",
          "├── skills/",
          "│   ├── flux-commentary/   (a whole skill folder)",
          "│   └── contractor-accruals/",
          "│",
          "├── .mcp.json",
          "│     ERP and SharePoint connectors",
          "│",
          "├── commands/",
          "│   ├── close-status.md",
          "│   └── flux.md",
          "│",
          "├── agents/",
          "│   └── reviewer.md",
          "│",
          "└── hooks/hooks.json",
          "      block journals over $10k; log ERP writes"
        ],
        callouts: [
          { lines: [2, 3], title: "The manifest", body: "Name, version and owner. This is what makes it a controlled template rather than a loose collection of files." },
          { lines: [5, 7], title: "Skills", body: "Whole skill folders from M5, with their references, scripts and templates." },
          { lines: [9, 10], title: "Connectors", body: "The tools the skills need. Each person still signs in as themselves, with their own access." },
          { lines: [12, 14], title: "Commands", body: "One small file per shortcut: what to do when someone types it." },
          { lines: [16, 17], title: "Subagents", body: "One file per specialist: its brief, and which tools it may use." },
          { lines: [19, 20], title: "Hooks", body: "The rules that always run, whatever the model decides." }
        ]
      }
    },
    {
      layout: "cards",
      title: "Commands",
      theme: "dark",
      notes: [
        "A command is a saved prompt with a name. Typing /flux is the same as pasting a good brief, every time, for everyone.",
        "Contrast with skills: a skill is picked up automatically when the task matches; a command runs only when someone types it. Use a command when the person should decide when it starts.",
        "Ask the room: what do you type into a chat every week that could be a command? Typical answers: weekly cash position, AP ageing summary, roster cover check, variance commentary.",
        "VERIFY current command syntax (arguments) and which surfaces support slash commands."
      ],
      data: {
        eyebrow: "Commands",
        heading: "A good brief, <em>one word away</em>.",
        columns: 3,
        build: true,
        cards: [
          { icon: "arrow", title: "What it is", meta: "A named prompt", body: "A shortcut people type, such as /flux March, that starts a task with the right brief, files and steps." },
          { icon: "doc", title: "In finance and ops", meta: "Examples", body: "/close-status for the tracker; /flux for variance commentary; /cash-position every Monday; /stock-count for a variance check." },
          { icon: "check", title: "Use it when", meta: "You choose the moment", body: "A task repeats and a person should decide when it runs. If Claude should notice the need itself, make it a skill instead." }
        ],
        takeaway: "Skills start <strong>when the task matches</strong>. Commands start <strong>when you say so</strong>."
      }
    },
    {
      layout: "cards",
      title: "Subagents",
      theme: "light",
      notes: "Subagents map neatly onto segregation of duties. The reviewer has different instructions and sees only the output, not the preparer's reasoning, so it checks with fresh eyes.",
      data: {
        eyebrow: "Subagents · what they are",
        heading: "Specialists with <em>their own brief</em>.",
        columns: 3,
        build: true,
        cards: [
          { icon: "llm", title: "Lead agent", meta: "Coordinates", body: "Takes the request, splits the work and assembles the result." },
          { icon: "doc", title: "Preparer", meta: "Does the work", body: "Drafts the reconciliation with its own focused instructions." },
          { icon: "shield", title: "Reviewer", meta: "Checks the work", body: "Re-performs key checks with fresh context and raises points." }
        ],
        takeaway: "Separate instructions, separate context: <strong>segregation of duties for agents</strong>."
      }
    },
    {
      layout: "split",
      title: "When to use a subagent",
      theme: "dark",
      notes: [
        "Subagents cost more (each one runs its own model calls) and take longer. They earn it when independence or focus matters.",
        "Finance examples: an independent reviewer of a reconciliation; a researcher that reads 40 supplier contracts and returns only the five clauses that matter; a checker that re-performs the tie-out.",
        "Operations examples: one subagent per site for a stock variance review, with a lead that combines them."
      ],
      data: {
        eyebrow: "Subagents · when to use them",
        heading: "Worth it for <em>independence and focus</em>.",
        left: { title: "Use a subagent when", tone: "keep", items: ["The work needs a fresh, independent check", "A big side task would clutter the main chat", "Parts can run side by side, such as one per site or entity", "A specialist needs narrower tools or rules"] },
        right: { title: "Keep it in one chat when", tone: "fade", items: ["The task is small and quick", "Each step needs the full back-story", "Cost and speed matter more than independence", "You'd review everything yourself anyway"] },
        takeaway: "A reviewer that <strong>never saw the preparer's reasoning</strong> is a real second pair of eyes."
      }
    },
    {
      layout: "cards",
      title: "Hooks",
      theme: "light",
      notes: [
        "A hook is a small rule attached to a moment: before a tool is used, after it's used, when a task finishes. It runs as code every time.",
        "The finance framing: instructions are policy, hooks are controls. A Project instruction says 'don't post journals over $10k without approval'; a hook makes it impossible.",
        "Next slide shows one in action. VERIFY the hook events available on each surface."
      ],
      data: {
        eyebrow: "Hooks · what they are",
        heading: "Instructions are policy. <em>Hooks are controls.</em>",
        columns: 3,
        build: true,
        cards: [
          { icon: "shield", title: "What it is", meta: "A rule on a moment", body: "A small check that runs automatically before or after an action, or when a task ends. The model can't skip it." },
          { icon: "db", title: "In finance and ops", meta: "Examples", body: "Block journals over $10k without an approver; log every ERP write; stop any email leaving to an outside address; check a file is saved to the right client folder." },
          { icon: "check", title: "Use it when", meta: "It must always happen", body: "Getting it wrong once is a real problem: approvals, audit trail, data leaving the business. Otherwise an instruction is simpler." }
        ],
        takeaway: "If you'd put it in your <strong>control matrix</strong>, it's a hook."
      }
    },
    {
      layout: "sequence",
      title: "Hooks in action",
      theme: "dark",
      notes: [
        "Press → to play the sequence. Click any message for detail.",
        "Hooks are rules that run outside the model. The model can't talk its way past them, which is what makes them a control rather than a suggestion.",
        "Participants won't write hook code: W5 uses fill-in templates.",
        "VERIFY hook event names and which surfaces run hooks before each delivery."
      ],
      data: {
        eyebrow: "Hooks",
        heading: "Rules the agent <em>can't talk its way past</em>.",
        actors: [
          { id: "you", label: "You", sub: "Preparer", icon: "user" },
          { id: "claude", label: "Claude", sub: "The agent", logo: "claude" },
          { id: "hook", label: "Hook", sub: "Your control", icon: "shield" },
          { id: "erp", label: "ERP", sub: "Ledger", icon: "db" }
        ],
        messages: [
          { from: "you", to: "claude", label: "Post the freight accrual", detail: { title: "The request", body: "Post a $48,200 freight accrual for March." } },
          { from: "claude", to: "hook", label: "About to call create_journal($48,200)", detail: { title: "Before the action", body: "Every time Claude is about to use a tool, the before-action hook runs first and sees exactly what it's about to do.", raw: "event: PreToolUse\ntool: erp.create_journal\namount: 48200" } },
          { from: "hook", to: "claude", label: "Blocked: over $10k needs approval", detail: { title: "The hook decides", body: "The rule is simple and fixed: journals over $10,000 need a named approver. The hook blocks the call and says why.", risk: "This runs as code, not as an instruction the model might ignore." } },
          { from: "claude", to: "you", label: "Needs approval. Request it?", detail: { title: "Back to a person", body: "Claude explains the block and offers to route the journal for approval." } },
          { from: "you", to: "claude", label: "Approved by F. Ngata", detail: { title: "Approval recorded", body: "The approver is named; the hook now lets the call through." } },
          { from: "claude", to: "erp", label: "create_journal($48,200)", detail: { title: "The action", body: "The journal is created with the approval reference attached." } },
          { from: "claude", to: "hook", label: "Done: log it", detail: { title: "After the action", body: "The after-action hook writes the call, the amount, the approver and the result to the audit log.", raw: "event: PostToolUse\ntool: erp.create_journal\nresult: JE-3044\napprover: F. Ngata" } }
        ]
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
        columns: 5,
        build: true,
        cards: [
          { num: "3", icon: "skills", title: "Skills", body: "Flux commentary, contractor accruals, bank reconciliation triage." },
          { num: "2", icon: "mcp", title: "Connectors", body: "ERP (read, draft journals) and SharePoint (close folder)." },
          { num: "2", icon: "arrow", title: "Commands", body: "/close-status for the tracker; /flux for commentary." },
          { num: "1", icon: "team", title: "Subagents", body: "A reviewer that re-checks the flux and tie-outs with fresh eyes." },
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
        takeaway: "Plugins are how <strong>good practice scales</strong> across a team or an organisation."
      }
    }
  ]
});
