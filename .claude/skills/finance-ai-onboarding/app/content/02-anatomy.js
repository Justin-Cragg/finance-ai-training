/* M2 · Anatomy of an agent (30 min). Reuses the CFO workshop's anatomy, at finance-team depth. */
WORKSHOP.chapter({
  id: "anatomy",
  title: "Anatomy of an agent",
  short: "Anatomy",
  summary: "One mental model for every agent, whatever the logo: the model plus five parts.",
  duration: "30 min",
  lede: "Every agent you will meet over two days is built from the same six parts.",
  openerNotes: "Everything after this chapter hangs off this model. Keep coming back to it.",
  slides: [
    {
      layout: "statement",
      title: "Same anatomy",
      theme: "dark",
      notes: "Set up the idea: Claude, Copilot, Copilot Studio, Foundry, Duet, Grok Bot. Different packaging, same parts.",
      data: {
        eyebrow: "The big idea",
        text: "Every agent, whatever the logo on the box, is built from the <em>same parts</em>."
      }
    },
    {
      layout: "explorer",
      title: "Anatomy explorer",
      theme: "dark",
      notes: [
        "Press → to move from the overview to the core, then each part. Click any part to jump to it; Esc returns to the overview.",
        "Use the platform switcher (top right) to show what each part is called in Claude, Microsoft 365 Copilot, Copilot Studio and Foundry.",
        "VERIFY the platform terms before each delivery; they change often."
      ],
      data: { model: "agent" }
    },
    {
      layout: "explorerMap",
      title: "Same parts, different packaging",
      theme: "light",
      notes: "Each → reveals one platform column. Point out that the left-hand column never changes; only the names do. VERIFY the terms.",
      data: {
        model: "agent",
        eyebrow: "Across platforms",
        heading: "Same parts. <em>Different packaging.</em>",
        takeaway: "Learn the parts once and you can pick up <strong>any platform</strong> quickly."
      }
    },
    {
      layout: "processMap",
      title: "One task through the loop",
      theme: "dark",
      notes: [
        "Press → to walk the accrual through the loop. The camera follows the current step; press Fit (bottom left) to see the whole map.",
        "Click any step to open its detail: who acts, which system, and the risk to watch. Drag to pan, scroll to zoom.",
        "Point out the two human steps: the request and the approval. The agent prepares; a person decides."
      ],
      data: {
        eyebrow: "Goal → reason → act → observe",
        heading: "Follow one accrual <em>through the loop</em>.",
        lanes: ["You", "Agent", "Systems"],
        steps: [
          { id: "ask", title: "Ask", sub: "Accrue Hollis contractor costs", kind: "human", lane: 0, detail: { actor: "Finance officer", body: "“Accrue the unbilled Hollis contractor costs for March.”", points: ["A clear goal, period and supplier", "No instructions on how: that's the skill's job"] } },
          { id: "plan", title: "Reason", sub: "Plan the steps", kind: "agent", lane: 1, detail: { actor: "Claude", body: "Decides it needs approved hours and the contract rate before it can calculate anything.", points: ["Loads the accruals skill", "Recalls from memory: accrue from timesheets, not POs"] } },
          { id: "hours", title: "Act", sub: "Fetch approved timesheets", kind: "system", lane: 2, icon: "db", detail: { actor: "Claude via connector", system: "Timesheet system", body: "Calls a tool to pull March timesheets for Hollis staff with status Approved.", risk: "Read-only access. The agent cannot change a timesheet." } },
          { id: "calc", title: "Observe", sub: "64 hours × $185", kind: "agent", lane: 1, detail: { actor: "Claude", body: "64 approved hours at the contract rate of $185 gives $11,840. It checks the rate against the contract in Project knowledge.", points: ["Arithmetic done by a tool, not in its head", "Cites the contract clause for the rate"] } },
          { id: "draft", title: "Act", sub: "Draft the journal", kind: "system", lane: 2, icon: "doc", detail: { actor: "Claude via ERP MCP", system: "ERP", input: "$11,840 · Dr Contractors / Cr Accruals", output: "Draft journal JE-3012", risk: "Draft only. Posting needs a person." } },
          { id: "approve", title: "Approve", sub: "Review and post", kind: "control", lane: 0, icon: "shield", detail: { actor: "Financial controller", body: "Reviews the draft with its working and source links, then posts it.", risk: "Segregation of duties: the preparer (agent) never posts its own journal." } },
          { id: "learn", title: "Remember", sub: "Same approach next month", kind: "agent", lane: 1, icon: "memory", detail: { actor: "Claude", body: "Notes the approach and the reviewer's feedback, so April's accrual starts from the same basis." } }
        ]
      }
    },
    {
      layout: "statement",
      title: "Where the value is",
      theme: "light",
      notes: "Close the chapter. Models improve every few months and anyone can rent the best one. What makes an agent yours is what you give it: your knowledge, your process (skills) and your connections.",
      data: {
        eyebrow: "So what",
        text: "The model is becoming a commodity. <em>Your knowledge, skills and connections</em> are the asset.",
        sub: "That is what the rest of these two days teaches you to build."
      }
    }
  ]
});
