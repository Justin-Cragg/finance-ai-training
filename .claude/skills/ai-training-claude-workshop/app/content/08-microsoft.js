/* M8 · Microsoft 365 Copilot and Copilot Studio (60 min, includes a recorded build-along)
 * No Copilot Studio environment is assumed, so the build is shown from a recording (videos.copilotStudio).
 * Microsoft product facts date quickly: VERIFY before each delivery. */
WORKSHOP.chapter({
  id: "microsoft",
  title: "Microsoft 365 Copilot and Copilot Studio",
  short: "Microsoft",
  summary: "The same anatomy in the Microsoft estate, and when to choose it. Recorded build-along.",
  duration: "60 min",
  lede: "Most clients live in Microsoft 365. Here's the same anatomy with a different logo.",
  openerNotes: "Keep returning to the anatomy. Nothing here is new in concept; only the names and the packaging change.",
  slides: [
    {
      layout: "explorerMap",
      title: "The anatomy, in Microsoft",
      theme: "light",
      notes: "Same grid as M2. Each → reveals a platform. Focus on the Microsoft 365 Copilot and Copilot Studio columns. VERIFY terms.",
      data: {
        model: "agent",
        eyebrow: "Same parts",
        heading: "The anatomy, <em>Microsoft edition</em>.",
        takeaway: "If you can build it in Claude, you can <strong>describe it in Copilot Studio</strong>."
      }
    },
    {
      layout: "layerZoom",
      title: "Copilot in the apps",
      theme: "dark",
      notes: "Click each app to zoom in. Give one concrete finance example per app. VERIFY current capabilities and licensing.",
      data: {
        eyebrow: "Microsoft 365 Copilot",
        heading: "Copilot <em>where finance already works</em>.",
        root: {
          title: "Microsoft 365 Copilot",
          children: [
            { title: "Excel", sub: "Analyse and model", logos: ["copilot"], body: "Explain a workbook, build formulas, spot trends and outliers in a table.", points: ["“Why did freight jump in March?”", "“Add a rolling 12-month column”"] },
            { title: "Teams", sub: "Meetings and chat", logos: ["teams"], body: "Summarise the close meeting, capture actions and owners, answer from the chat history.", points: ["Recap with decisions and owners", "Ask what you missed"] },
            { title: "Outlook", sub: "Mail and calendar", logos: ["outlook"], body: "Triage supplier queries, draft replies, and summarise long threads.", points: ["Draft a remittance query reply", "Summarise a 30-email thread"] },
            { title: "Copilot Chat", sub: "Across your data", logos: ["copilot"], body: "Ask questions grounded in your mail, files and meetings through Microsoft Graph.", points: ["Find last quarter's board paper", "Compare two policy versions"] }
          ]
        }
      }
    },
    {
      layout: "diagram",
      title: "Inside a Copilot Studio agent",
      theme: "dark",
      notes: [
        "Walk the flow with →; press T to colour by anatomy part.",
        "This is the agent from the recorded build-along: a policy Q&A and expense-check agent published to Teams. VERIFY current Copilot Studio feature names."
      ],
      data: {
        eyebrow: "Copilot Studio",
        level: 2,
        levelLabel: "Complexity",
        title: "A policy and expense-check agent in Teams",
        lede: "Built visually: knowledge from SharePoint, a topic for expense checks, and a Power Automate flow for approvals.",
        logos: ["copilot-studio", "power-automate", "teams"],
        tags: "agent",
        tagButton: "Show anatomy",
        lanes: [
          { label: "Channel", nodes: [
            { id: "staff", title: "Staff member", sub: "Asks in Teams", icon: "user" },
            { id: "teams", title: "Teams", sub: "Where it's published", logo: "teams" }
          ] },
          { label: "Agent", nodes: [
            { id: "agent", title: "Copilot Studio agent", sub: "Instructions and model", logo: "copilot-studio", tags: ["llm", "skills"] },
            { id: "topic", title: "Expense topic", sub: "Guided conversation", icon: "flow", tags: ["skills"] }
          ] },
          { label: "Knowledge & actions", nodes: [
            { id: "sp", title: "Policies", sub: "SharePoint knowledge", logo: "sharepoint", tags: ["knowledge"] },
            { id: "flow", title: "Approval flow", sub: "Power Automate", logo: "power-automate", tags: ["tools"] },
            { id: "mcp", title: "MCP tools", sub: "Optional: ERP lookups", icon: "mcp", tags: ["tools"] }
          ] }
        ],
        controls: { label: "Controls", icon: "shield", items: ["Data stays in the tenant", "Admin-approved connectors", "Approvals in Power Automate", "Usage analytics"] },
        walkLabel: "Walk-through · press →",
        flow: [
          { path: ["staff", "teams", "agent"], label: "A staff member asks if a $240 client dinner is claimable." },
          { path: ["agent", "sp"], label: "The agent searches the expense policy in SharePoint." },
          { path: ["agent", "topic"], label: "The expense topic collects the details it needs." },
          { path: ["topic", "flow"], label: "Over the limit, so a Power Automate flow requests manager approval." },
          { path: ["flow", "agent", "teams", "staff"], label: "The answer and the approval status come back in Teams." }
        ]
      }
    },
    {
      layout: "compare",
      title: "Claude or Copilot Studio",
      theme: "light",
      notes: "Not a contest: many clients will use both. Help participants recommend based on where the data lives, governance needs and build effort. VERIFY licensing points.",
      data: {
        eyebrow: "Choosing",
        heading: "Same anatomy. <em>Different trade-offs.</em>",
        columns: [
          { tier: "Configure", title: "Claude", logos: ["claude"] },
          { tier: "Low-code", title: "Copilot Studio", logos: ["copilot-studio"] }
        ],
        groups: [
          { label: "Fit", rows: [
            { label: "Best when", cells: [{ t: "Deep analysis, documents and multi-step work" }, { t: "Data and people live in Microsoft 365" }] },
            { label: "Where users meet it", cells: [{ t: "Claude apps, Cowork, Excel" }, { t: "Teams, Microsoft 365 apps, websites" }] }
          ] },
          { label: "Building", rows: [
            { label: "How you build", cells: [{ t: "Projects, skills, plugins, connectors" }, { t: "Visual designer, topics, flows" }] },
            { label: "Build effort", cells: [{ t: "Low", m: 2 }, { t: "Low to medium", m: 3 }] },
            { label: "Connect systems", cells: [{ t: "MCP connectors" }, { t: "Power Platform connectors and MCP" }] }
          ] },
          { label: "Governance", rows: [
            { label: "Admin controls", cells: [{ t: "Organisation settings and approved plugins", m: 3 }, { t: "Power Platform admin and tenant policies", m: 4 }] }
          ] }
        ],
        takeaway: "Recommend by <strong>where the data and the users are</strong>, not by brand."
      }
    },
    {
      layout: "video",
      title: "Recorded build-along",
      theme: "dark",
      notes: [
        "Play the recording (videos.copilotStudio) and pause at each watch-for point to explain it.",
        "Then 10 minutes in pairs: map this agent onto the anatomy and note how you'd build the same thing in Claude."
      ],
      data: {
        video: "copilotStudio",
        kicker: "Recorded build-along · 30 min",
        title: "Building the agent in Copilot Studio",
        body: "Watch the build, pausing at each step. Then, in pairs, map it to the anatomy and sketch the Claude equivalent.",
        logos: ["copilot-studio", "power-automate"],
        watchFor: ["Instructions: the agent's role and limits", "Knowledge: adding the SharePoint policy site", "A topic that collects expense details", "An action that calls an approval flow", "Testing in the test pane, then publishing to Teams"]
      }
    }
  ]
});
