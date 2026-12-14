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
        "Use the platform switcher (top right) to show what each part is called in Claude, Microsoft 365 Copilot, Copilot Studio and Foundry.",
        "VERIFY the platform terms before each delivery; they change often."
      ],
      data: { model: "agent" }
    },
    {
      layout: "layerZoom",
      title: "How the parts work in Claude",
      theme: "dark",
      notes: [
        "The explorer gave the parts in the abstract. This slide shows where each one actually comes from in Claude. Click a part to zoom in, then click any source for a finance example. Esc zooms out.",
        "Land three points. Knowledge comes from several places, not one: the Project, uploads, connectors and the web. MCP is simply how most connectors deliver tools, so it sits inside Tools. A skill is a folder, not just a file.",
        "Each source is covered in depth later: Projects and memory in module 3, connectors in 4, skills in 5, plugins in 6.",
        "VERIFY product names and availability before each delivery."
      ],
      data: {
        eyebrow: "In Claude",
        heading: "Where each part <em>comes from</em>.",
        hint: "Click a part, then a source, for a finance example",
        crumbHint: "Esc to zoom out",
        root: {
          title: "An agent in Claude",
          columns: 5,
          children: [
            { title: "Knowledge", sub: "What it can look up", icon: "knowledge", body: "Five places, from standing context to live data.", children: [
              { title: "Project instructions", sub: "Read in every chat", icon: "doc", body: "The standing brief for every chat in the Project, like a system prompt you write in plain English.", points: ["Example: “Kōwhai, NZ, year end 31 March, materiality $50k”"] },
              { title: "Project files", sub: "Searched when needed", icon: "knowledge", body: "Documents you add once: TBs, policies, contracts, last year's pack. Large sets are searched rather than read in full.", points: ["Example: the contractor agreement that sets Hollis's rate"] },
              { title: "Uploads in the chat", sub: "This task only", icon: "doc", body: "A file you attach to one conversation. It's in the window for that chat, and gone in the next.", points: ["Example: this month's bank statement"] },
              { title: "Connectors", sub: "Live data, your access", icon: "mcp", body: "Read straight from SharePoint, Google Drive or the ERP, as you, with your permissions.", points: ["Example: the latest AP ageing from the ERP"] },
              { title: "Web search", sub: "Public information", icon: "search", body: "Current public facts, with sources you can check.", points: ["Example: this year's IRD mileage rate"] }
            ] },
            { title: "Memory", sub: "What it remembers", icon: "memory", body: "From this chat, to your account, to one Project.", children: [
              { title: "The conversation", sub: "This chat", icon: "llm", body: "Everything said and shared in this chat, until the context window fills.", points: ["Short-term: keeps one task coherent"] },
              { title: "Account memory", sub: "Across your chats", icon: "user", body: "What Claude has learned about you: your role, your reports, how you like output.", points: ["Example: “prefers tables, NZ English”"] },
              { title: "Project memory", sub: "Inside one Project", icon: "knowledge", body: "What Claude has learned while working in one Project. It can be kept separate from everything else.", points: ["Example: “accrue contractors from timesheets, not POs”"] },
              { title: "Chat search", sub: "On request", icon: "search", body: "Ask Claude to find what you discussed before, and it searches your past chats.", points: ["Example: “what did we agree on the Hollis rate?”"] }
            ] },
            { title: "Tools", sub: "What it can do, including MCP", icon: "tools", body: "Built-in tools, plus connectors that arrive over MCP.", children: [
              { title: "Built-in tools", sub: "Always there", icon: "tools", body: "Web search, running code for calculations and analysis, and creating files such as Excel, Word and PowerPoint.", points: ["Example: recalculating an accrual exactly, rather than in its head"] },
              { title: "Artifacts", sub: "Things it builds", icon: "app", body: "Dashboards, trackers and small apps built beside the chat, which you can share.", points: ["Example: a flux dashboard with drill-down"] },
              { title: "Connectors over MCP", sub: "Your systems", icon: "mcp", body: "Each connector is an MCP server that offers tools: run a report, read a record, draft a journal. MCP is the standard plug, so one connector works with any MCP-compatible agent.", points: ["Example: NetSuite's AI Connector", "It acts as the role you sign in with"] },
              { title: "Browser and computer use", sub: "When there's no connector", icon: "cloud", body: "Claude can work in a web page or an app the way a person does, where no connector exists.", points: ["Example: downloading a statement from a supplier portal", "Slower and riskier: prefer a connector"] }
            ] },
            { title: "Skills", sub: "How it does the job", icon: "skills", body: "A folder, not just one file.", children: [
              { title: "SKILL.md", sub: "The procedure", icon: "doc", body: "Name, description, steps, house style and checks, in plain English. Only the name and description are read until the skill is needed.", points: ["Example: flux-commentary/SKILL.md"] },
              { title: "Reference files", sub: "Opened when a step needs them", icon: "knowledge", body: "Policies, thresholds and mappings the procedure points to.", points: ["Example: materiality.md, chart-of-accounts mapping"] },
              { title: "Scripts", sub: "Exact, repeatable work", icon: "tools", body: "Small programs Claude runs rather than doing the maths itself.", points: ["Example: tie_out.py checks totals agree to the TB"] },
              { title: "Templates and assets", sub: "The output's shape", icon: "app", body: "Files the output is built from, so it looks the same every time.", points: ["Example: the board-pack Word template"] },
              { title: "Built-in skills", sub: "Ready to use", icon: "spark", body: "Anthropic's own skills for creating and editing Excel, Word, PowerPoint and PDF files.", points: ["Example: a formatted Excel schedule with live formulas"] }
            ] },
            { title: "Plugins", sub: "Packaged and controlled", icon: "app", body: "Everything for a job, installed together.", children: [
              { title: "Skills", sub: "How the work is done", icon: "skills", body: "The procedures the plugin brings.", points: ["Example: flux commentary, accruals"] },
              { title: "Connectors", sub: "What it can reach", icon: "mcp", body: "The MCP servers its skills need, configured once.", points: ["Example: ERP and document store"] },
              { title: "Commands", sub: "Shortcuts people type", icon: "arrow", body: "A slash command starts a task with the right context.", points: ["Example: /close-pack"] },
              { title: "Subagents", sub: "Specialists it can call", icon: "team", body: "Helpers with their own instructions and a fresh context.", points: ["Example: a reviewer that re-checks the preparer's work"] },
              { title: "Hooks", sub: "Rules that always run", icon: "shield", body: "Automatic checks before or after an action. Not left to the model's judgement.", points: ["Example: block journals over $10k without approval"] }
            ] }
          ]
        }
      }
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
