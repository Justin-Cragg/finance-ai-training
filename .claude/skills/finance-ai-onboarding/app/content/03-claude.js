/* M3 · Claude in depth: Projects and artifacts (90 min, includes W2 Build an artifact)
 * Product names and availability date quickly. VERIFY before each delivery. */
WORKSHOP.chapter({
  id: "claude",
  title: "Claude in depth",
  short: "Claude",
  summary: "Where Claude lives, Projects and memory, Code versus Cowork, and artifacts. <b>W2</b> Build an artifact.",
  duration: "90 min",
  lede: "One assistant, several places to use it, and a way to turn answers into working tools.",
  openerNotes: "This chapter moves from understanding to using. Participants should have Claude open from here on.",
  slides: [
    {
      layout: "layerZoom",
      title: "Where Claude lives",
      theme: "dark",
      notes: [
        "Click a surface to zoom into it; Esc or the breadcrumb zooms back out.",
        "Spend most time on the apps and Cowork. Claude Code gets its own comparison on the next slide.",
        "VERIFY product names and plan availability before each delivery; they change often."
      ],
      data: {
        eyebrow: "The Claude family",
        heading: "One assistant. <em>Several places</em> to use it.",
        root: {
          title: "Claude",
          children: [
            { title: "Claude apps", sub: "Web, desktop and mobile", icon: "app", body: "The everyday way in: chat, Projects, artifacts, connectors and research, the same on every device.", points: ["Chats for one-off questions", "Projects for standing context", "Artifacts for documents, pages and tools", "Connectors to your other systems"], children: [
              { title: "Chat", sub: "Ask, draft, analyse", icon: "llm", body: "A single conversation. Upload files, ask questions, iterate on a draft." },
              { title: "Projects", sub: "Standing context", icon: "knowledge", body: "Shared instructions and files that every chat in the Project starts with. One per engagement or workstream." },
              { title: "Artifacts", sub: "Things you can keep", icon: "doc", body: "Documents, dashboards, decks and small apps that Claude builds beside the chat and you can share." }
            ] },
            { title: "Cowork", sub: "Claude working on your computer", icon: "team", body: "An agent in the desktop app that works through multi-step tasks on your files and apps, checking in before anything important.", points: ["Works in folders you choose", "Runs longer tasks in the background", "Uses skills, plugins and connectors", "Can run on a schedule"] },
            { title: "Claude in your apps", sub: "Excel, PowerPoint, Chrome", icon: "tools", body: "Claude inside the tools finance already uses: analysing a workbook in Excel, building slides in PowerPoint, or acting in the browser.", points: ["Excel: explain, build and check models", "PowerPoint: draft and restyle decks", "Chrome: read pages and fill forms"] },
            { title: "Claude Code", sub: "For building software", icon: "flow", body: "A coding agent for developers, in the terminal, IDE and web. Powerful, but built for people who read and change code.", points: ["Reads and edits whole code bases", "Runs commands and tests", "The engine behind many agent builds"] }
          ]
        }
      }
    },
    {
      layout: "compare",
      title: "Claude Code versus Cowork",
      theme: "light",
      notes: [
        "Awareness only: nobody uses Claude Code in the workshops.",
        "The point is the nuance. Same model and same building blocks (skills, plugins, MCP, hooks). Different audience and working surface.",
        "Rule of thumb for this team: Cowork for finance work on files and apps; Claude Code when the deliverable is software, or when a developer is building an agent for a client. VERIFY feature details."
      ],
      data: {
        eyebrow: "Know the difference",
        heading: "Same engine. <em>Different job.</em>",
        columns: [
          { tier: "For finance work", title: "Cowork", logos: ["claude"] },
          { tier: "For building software", title: "Claude Code", logos: ["claude"] }
        ],
        groups: [
          { label: "Who and where", rows: [
            { label: "Built for", cells: [{ t: "Knowledge workers" }, { t: "Developers" }] },
            { label: "Works in", cells: [{ t: "Desktop app, on your files and apps" }, { t: "Terminal, IDE, web and desktop" }] },
            { label: "You give it", cells: [{ t: "A task in plain language" }, { t: "A task plus a code base" }] }
          ] },
          { label: "What it does well", rows: [
            { label: "Typical output", cells: [{ t: "Reconciliations, reports, decks, filed documents" }, { t: "Working code, tests, deployed tools" }] },
            { label: "Finance example", cells: [{ t: "Build the month-end pack from these folders" }, { t: "Build an MCP server for our ERP" }] }
          ] },
          { label: "Shared building blocks", rows: [
            { label: "Skills, plugins, MCP, hooks", cells: [{ t: "Yes" }, { t: "Yes" }] },
            { label: "Learning curve", cells: [{ t: "Low", m: 2 }, { t: "Higher: you need to read code", m: 4 }] }
          ] }
        ],
        takeaway: "If the deliverable is <strong>software</strong>, use Code. If it's <strong>finance work</strong>, use Cowork."
      }
    },
    {
      layout: "cards",
      title: "Chats, Projects and memory",
      theme: "dark",
      notes: "Most people over-use one long chat. Push them towards one Project per engagement, with instructions and key files, and fresh chats for each task.",
      data: {
        eyebrow: "Organise your work",
        heading: "Chats for tasks. <em>Projects</em> for context.",
        columns: 3,
        build: true,
        cards: [
          { icon: "llm", title: "Chat", meta: "One task", body: "A single conversation. Start fresh for each new task to keep the context clean." },
          { icon: "knowledge", title: "Project", meta: "One engagement", body: "Instructions and files every chat starts with: the client, the year end, the house style." },
          { icon: "memory", title: "Memory", meta: "Across chats", body: "Preferences Claude carries between chats. Review what it remembers; delete what it shouldn't." }
        ],
        takeaway: "Set up the Project once and <strong>every chat starts informed</strong>."
      }
    },
    {
      layout: "video",
      title: "Demo: a client Project",
      theme: "dark",
      notes: [
        "Recorded demo (set videos.projectSetup in config.js). Show creating a Project for Kōwhai: instructions, the TB and prior board pack as knowledge, then a chat that uses both.",
        "If the recording isn't ready, demo live in the cohort Project."
      ],
      data: {
        video: "projectSetup",
        kicker: "Demo",
        title: "Setting up a client Project",
        body: "Instructions, knowledge files and a first chat that already knows the client.",
        logos: ["claude"],
        watchFor: ["The instructions: role, client, year end, house style", "Knowledge: what to upload and what to leave out", "A new chat that needs no background"]
      }
    },
    {
      layout: "cards",
      title: "What an artifact is",
      theme: "light",
      notes: "An artifact is output you can keep, share and keep improving, rather than text in a chat. Show one of each type from the gallery if time allows.",
      data: {
        eyebrow: "Artifacts",
        heading: "Answers you can <em>keep and share</em>.",
        columns: 4,
        cards: [
          { icon: "doc", title: "Documents", body: "Memos, policies, working papers and notes that people keep editing." },
          { icon: "app", title: "Pages and dashboards", body: "Interactive reports with filters and drill-downs, from your data." },
          { icon: "spark", title: "Decks", body: "Presentations built and restyled from a brief." },
          { icon: "check", title: "Trackers and tools", body: "Close checklists, calculators and small apps your team can use." }
        ],
        takeaway: "If you'd copy the answer into Word or Excel, <strong>ask for an artifact instead</strong>."
      }
    },
    {
      layout: "chatReplay",
      title: "From prompt to dashboard",
      theme: "dark",
      notes: [
        "Press → to replay. The dashboard on the right builds as the conversation goes.",
        "Point out the iteration: the first version is good; the second, after one sentence of feedback, is what you'd share. Figures are illustrative (Kōwhai sample data)."
      ],
      data: {
        eyebrow: "Prompt to artifact",
        heading: "Describe it. <em>Refine it.</em> Share it.",
        window: "Claude · Kōwhai flux analysis",
        messages: [
          { role: "user", text: "Using the March and prior-year TBs in this Project, build me a flux dashboard I can share with the controller." },
          { role: "tool", tool: "Analyse data", text: "TB_Mar.xlsx, TB_Mar_PY.xlsx", result: "1,240 accounts matched" },
          { role: "artifact", title: "Kōwhai flux dashboard", text: "Interactive page · v1" },
          { role: "assistant", text: "Here's v1: headline movements, then the largest variances. Revenue and freight stand out." },
          { role: "user", text: "Add a materiality filter at $50k and let me click a line to see its accounts." },
          { role: "artifact", title: "Kōwhai flux dashboard", text: "v2 · materiality filter and drill-down" }
        ],
        side: {
          type: "artifact",
          title: "Kōwhai flux dashboard",
          blocks: [
            { at: 3, kpis: [{ label: "Revenue", value: "$4.82m", delta: "+12.1%" }, { label: "Gross margin", value: "38.4%", delta: "-1.2 pts" }, { label: "Opex", value: "$1.96m", delta: "+6.3%" }] },
            { at: 3, bars: [{ label: "Revenue", value: "+$520k", pct: 100 }, { label: "Freight", value: "+$148k", pct: 28 }, { label: "Wages", value: "+$96k", pct: 18 }, { label: "Rent", value: "-$12k", pct: 3 }], title: "Largest movements" },
            { at: 6, text: "<strong>v2:</strong> lines under $50k hidden · click any line to drill to account level" }
          ]
        }
      }
    },
    {
      layout: "split",
      title: "Artifacts: use and don't use",
      theme: "light",
      notes: "Be explicit about client data: follow the engagement's data handling rules and the firm's AI policy before putting client data into any tool or sharing an artifact.",
      data: {
        eyebrow: "Good judgement",
        heading: "Great for working tools. <em>Not a system of record.</em>",
        left: { title: "Use artifacts for", tone: "keep", items: ["Prototypes and proofs of concept", "Internal reports and dashboards", "Close trackers and checklists", "Training material and explainers"] },
        right: { title: "Don't use them for", tone: "fade", items: ["The official record of a balance or journal", "Client-confidential data without approval", "Anything that must be retained under policy", "Replacing a reviewed workpaper"] },
        takeaway: "Build fast, but <strong>keep the record where it belongs</strong>."
      }
    },
    {
      layout: "exercise",
      title: "W2 Build an artifact",
      theme: "dark",
      notes: [
        "Individual. The two TBs are in the cohort Project.",
        "Coaches: insist the totals tie to the TB before anyone shares. That's the audit habit we want to keep.",
        "Stretch for fast finishers: a month-end close tracker artifact."
      ],
      data: {
        eyebrow: "Workshop 2",
        heading: "Build an artifact.",
        format: "Individual",
        minutes: 45,
        output: "a shared artifact link",
        steps: [
          "Ask Claude for a flux dashboard from the current and prior-year Kōwhai TBs.",
          "Add a materiality filter and a drill-down from line to account.",
          "Check the totals tie to the TB. Fix anything that doesn't.",
          "Share the link in the cohort Project, with one sentence on what you'd use it for."
        ],
        success: ["Totals tie to the trial balance", "A reviewer can drill from line to account", "You changed it at least twice"],
        materials: ["Kōwhai TBs (current and prior year)", "Stretch brief: month-end close tracker"]
      }
    }
  ]
});
