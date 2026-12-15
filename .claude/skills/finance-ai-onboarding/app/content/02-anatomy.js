/* M2 · Anatomy of an agent (30 min). Reuses the CFO workshop's anatomy, at finance-team depth. */
WORKSHOP.chapter({
  id: "anatomy",
  title: "Anatomy of an agent",
  short: "Anatomy",
  summary: "One mental model for every agent, whatever the logo: the model plus five parts, and where each comes from in Claude.",
  duration: "45 min",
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
        "Each part shows where it comes from in Claude (the chips) and a recreation of what it looks like in the app, looping on the right. Talk over the screen: point at the highlighted file, connector or memory as Claude uses it.",
        "The screens are recreations with Kōwhai sample data, not recordings. To use a real capture, set media on the part in content/00-models.js.",
        "With the Microsoft module on, a platform switcher (top right) shows what each part is called in Microsoft 365 Copilot, Copilot Studio and Foundry. In the Claude-only version it is hidden.",
        "VERIFY the platform terms before each delivery; they change often."
      ],
      data: { model: "agent" }
    },
    {
      layout: "explorerMap",
      requires: "microsoft",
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
      layout: "diagram",
      title: "One accrual through the agent",
      theme: "dark",
      notes: [
        "Press → to send the request through the agent, one step at a time. The wire shows what is being used at each step. Click any box to see what it is. Press T to colour each box by anatomy part.",
        "Point out the two people: the officer who asks and the controller who posts. The agent prepares; a person decides.",
        "Point out the control points: the timesheet connector is read-only, the reviewer subagent re-checks with fresh context, and the hook enforces the approval limit whatever the model decides.",
        "Figures are illustrative."
      ],
      data: {
        eyebrow: "Putting the parts together",
        title: "One accrual, through every part of the agent",
        lede: "Contractor costs for March, accrued from approved timesheets and drafted in the ERP for a person to post.",
        logos: ["claude", "mcp"],
        tags: "agent",
        tagButton: "Show anatomy",
        lanes: [
          { label: "People", nodes: [
            { id: "officer", title: "Finance officer", sub: "Asks", icon: "user", detail: { body: "Asks in one line: “Accrue the unbilled Hollis contractor costs for March.” No instructions on how: the Project, memory and skill supply that." } },
            { id: "controller", title: "Financial controller", sub: "Reviews and posts", icon: "shield", detail: { body: "Reviews the draft journal with its working and source links, then posts it.", risk: "Segregation of duties: the agent prepares, a person posts." } }
          ] },
          { label: "Claude", nodes: [
            { id: "claude", title: "Claude", sub: "Reasons and plans", logo: "claude", tags: ["llm"], detail: { body: "The model works the loop: decides what it needs, uses a tool, looks at the result, and goes again until the draft is ready." } },
            { id: "reviewer", title: "Reviewer subagent", sub: "Checks the working", icon: "team", tags: ["plugins"], detail: { kicker: "Subagent, from the month-end plugin", body: "A specialist with its own instructions and a fresh context. It re-checks the hours and the rate without seeing the preparer's reasoning.", points: ["Maker and checker, built in"] } }
          ] },
          { label: "Context", nodes: [
            { id: "project", title: "Kōwhai Project", sub: "Instructions and contract", icon: "knowledge", tags: ["knowledge"], detail: { kicker: "Knowledge", body: "Project instructions set the entity, year end and materiality. The contractor agreement in the Project files sets Hollis's rate: $185 an hour." } },
            { id: "memory", title: "Memory", sub: "Accrual basis", icon: "memory", tags: ["memory"], detail: { kicker: "Project memory", body: "Remembers what was agreed in February: accrue contractors from approved timesheets, not POs." } },
            { id: "skill", title: "Accruals skill", sub: "Steps, script, template", icon: "skills", tags: ["skills"], detail: { kicker: "Skill folder", body: "SKILL.md sets the steps and checks; a script does the calculation; a template formats the journal and working." } }
          ] },
          { label: "Connections", nodes: [
            { id: "tsconn", title: "Timesheet connector", sub: "MCP · read-only", icon: "mcp", tags: ["tools"], detail: { kicker: "Tool over MCP", body: "Offers a get_timesheets tool. Signed in with a read-only role, so the agent cannot change a timesheet." } },
            { id: "hook", title: "Approval hook", sub: "Runs before every ERP write", icon: "shield", tags: ["plugins"], detail: { kicker: "Hook, from the month-end plugin", body: "Checks every journal before it reaches the ERP: anything over $10k is blocked until a person approves. Every call is logged.", risk: "The model can't talk its way past a hook." } },
            { id: "erpconn", title: "ERP connector", sub: "MCP · draft only", icon: "mcp", tags: ["tools"], detail: { kicker: "Tool over MCP", body: "Offers tools to read records and create draft journals, as a role that cannot post." } }
          ] },
          { label: "Systems", nodes: [
            { id: "ts", title: "Timesheet system", sub: "Approved hours", icon: "clock" },
            { id: "erp", title: "ERP", sub: "General ledger", icon: "db" }
          ] }
        ],
        walkLabel: "Walk-through · press →",
        flow: [
          { path: ["officer", "claude"], label: "The officer asks: accrue the unbilled Hollis contractor costs for March." },
          { path: ["claude", "project", "memory"], label: "Claude reads the Project instructions and contract rate, and recalls the agreed basis: approved timesheets." },
          { path: ["claude", "skill"], label: "It loads the accruals skill: the steps, the calculation script and the journal template." },
          { path: ["claude", "tsconn", "ts"], label: "Through the timesheet connector it pulls 64 approved hours, read-only." },
          { path: ["claude", "reviewer", "claude"], label: "The script gives $11,840. A reviewer subagent re-checks the hours and the rate with fresh context." },
          { path: ["claude", "hook", "erpconn", "erp"], label: "It drafts the journal. The hook checks it's under the $10k-without-approval limit… it isn't, so it's held for approval." },
          { path: ["erp", "controller"], label: "The controller reviews the draft and working, approves and posts. Memory notes the approach for April." }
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
        text: "The model is becoming a commodity. <em>Your knowledge, skills and tools</em> are the asset.",
        sub: "That is what the rest of these two days teaches you to build."
      }
    }
  ]
});
