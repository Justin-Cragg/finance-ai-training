/* M3 · Claude in depth: Projects and artifacts (90 min, includes W2 Build an artifact)
 * Product names and availability date quickly. VERIFY before each delivery. */
WORKSHOP.chapter({
  id: "claude",
  title: "Claude in depth",
  short: "Claude",
  summary: "Where Claude lives, Code versus Cowork, setting up Projects and memory so every chat starts informed, and artifacts. <b>W2</b> Build an artifact.",
  duration: "110 min",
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
      layout: "statement",
      title: "Set it up once",
      theme: "dark",
      notes: [
        "Callback to the context slide in module 1: every chat that starts from nothing means re-explaining the business, the period and the style, and paying for it in time and tokens.",
        "The next four slides show the places Claude keeps context for you, so a new chat starts informed."
      ],
      data: {
        eyebrow: "Remember the context window?",
        text: "Stop re-explaining. <em>Set it up once.</em>",
        sub: "Preferences, memory, Projects and skills mean a new chat can start already knowing the business, the period and how you like it done."
      }
    },
    {
      layout: "layerZoom",
      title: "What every chat starts with",
      theme: "dark",
      notes: [
        "Click each layer to open it. Walk them in order: these are what Claude can bring to a chat before you type a word.",
        "Key distinction: some layers are loaded every time (preferences, Project instructions); others are pulled in only when relevant (memory, large Project files, the full text of a skill). Everything that is loaded still uses the context window from module 1, so keep instructions tight.",
        "Rule of thumb for the room: chats for tasks, Projects for context, skills for procedures.",
        "VERIFY settings names and plan availability: memory and chat search are controlled by owners on Team and Enterprise plans, and a new version of Projects is in beta."
      ],
      data: {
        eyebrow: "Before you type a word",
        heading: "What every chat <em>starts with</em>.",
        hint: "Click a layer to see what it holds",
        root: {
          title: "A new chat",
          columns: 5,
          children: [
            { title: "Your preferences", sub: "Always loaded", icon: "user", body: "How you like to work: NZ English, tables over prose, flag assumptions.", points: ["Set once in Settings", "Applies to every chat", "About you, not a client"] },
            { title: "Memory", sub: "Pulled in when relevant", icon: "memory", body: "What Claude has picked up from past chats: your role, your team, recurring work.", points: ["Saved as you chat, or when you say “remember this”", "You can view, edit and delete it", "Each Project has its own"] },
            { title: "Project", sub: "Instructions always; files as needed", icon: "knowledge", body: "Standing context for one client or workstream: instructions plus files such as the TB, prior packs and policies.", points: ["Instructions load in every chat in the Project", "Large file sets are searched, not loaded whole", "One per client or workstream"] },
            { title: "Skills", sub: "Descriptions only, until needed", icon: "skills", body: "How specific tasks are done. Claude sees each skill's name and description, and opens the full skill only when the task comes up.", points: ["Work anywhere, not tied to a Project", "Covered in depth in module 5"] },
            { title: "Your message", sub: "The task", icon: "llm", body: "Now the prompt only needs the task itself. “Draft March commentary” is enough when everything else is already set up.", points: ["Shorter prompts", "More consistent answers"] }
          ]
        }
      }
    },
    {
      layout: "filePeek",
      title: "Good Project instructions",
      theme: "dark",
      notes: [
        "Press → to light up each block, or click a callout.",
        "These are the Project instructions for the Kōwhai close Project participants will build in the next exercise. Short, factual, and written like a briefing note for a new team member.",
        "What doesn't belong here: the step-by-step procedure for a task (that's a skill, module 5) and anything about you personally (that's your preferences)."
      ],
      data: {
        eyebrow: "Inside a Project",
        heading: "Write it like a <em>briefing note</em>.",
        file: "Project instructions",
        path: "Kōwhai · FY27 month-end/",
        lines: [
          "You're supporting the Kōwhai finance team with",
          "month-end reporting and the monthly board pack.",
          "",
          "## The business",
          "- Kōwhai Manufacturing Ltd, NZ, GST registered.",
          "- Year end 31 March. Reporting currency NZD.",
          "- Two sites: Hamilton (production), Auckland (sales).",
          "",
          "## Numbers",
          "- Materiality for commentary: $50k or 10%.",
          "- Compare with the same month last year unless",
          "  asked otherwise.",
          "",
          "## House style",
          "- NZ English. Amounts in $000s, one decimal.",
          "- Tables first, then one sentence per line.",
          "",
          "## Don't",
          "- Don't guess a driver. Flag it instead.",
          "- Don't post or change anything in the ERP.",
          "",
          "## Files in this Project",
          "- TB_<month>.xlsx: trial balance for each month.",
          "- BoardPack_FY26.pdf: last year's pack, for tone."
        ],
        callouts: [
          { lines: [1, 2], title: "Role and purpose", body: "Who Claude is working for and what this Project is for, in two lines." },
          { lines: [4, 7], title: "The business", body: "The facts you'd otherwise retype in every chat: entity, year end, currency, sites." },
          { lines: [9, 12], title: "Numbers and thresholds", body: "Materiality and the default comparison, so “draft March commentary” is never ambiguous." },
          { lines: [14, 16], title: "House style", body: "How the output should look, so every chat produces the same format." },
          { lines: [18, 20], title: "Don'ts", body: "The guardrails. Short and specific works better than long and general." },
          { lines: [22, 24], title: "Where things are", body: "Tells Claude which file to use for what. Clear file names help it find the right one." }
        ]
      }
    },
    {
      layout: "cards",
      title: "How memory works",
      theme: "light",
      notes: [
        "Memory is what Claude learns about you over time from your chats. It's useful, and it needs managing like any record.",
        "Show where to find it: Settings, then the memory section. Open your own memory and show the room what it holds.",
        "VERIFY before each delivery: memory behaviour, settings names and plan availability change often. On Team and Enterprise plans, owners decide whether memory is available."
      ],
      data: {
        eyebrow: "Memory",
        heading: "It remembers. <em>You stay in charge.</em>",
        columns: 4,
        build: true,
        cards: [
          { icon: "memory", title: "Saves as you chat", meta: "Automatic", body: "Claude notes useful facts as you work. Say “remember this” to save something on purpose." },
          { icon: "knowledge", title: "Separate per Project", meta: "Scoped", body: "Each Project has its own memory. It can be kept fully separate from your other chats." },
          { icon: "search", title: "You can see it", meta: "Reviewable", body: "View, edit or delete what it remembers in Settings. Pause or reset it at any time." },
          { icon: "shield", title: "Off when you need it", meta: "Per chat", body: "Turn memory off for one chat, or use an incognito chat that isn't saved to your history." }
        ],
        takeaway: "Memory is about <strong>you and your work</strong>. Client facts belong in the Project."
      }
    },
    {
      layout: "split",
      title: "Memory: use it well",
      theme: "dark",
      notes: [
        "The governance slide. The point to land: a Project's memory can be referenced outside that Project unless you turn off its use of account memory. For client work, keep each client's Project separate.",
        "Check your firm's policy on memory for client work before switching it on.",
        "VERIFY the Project memory isolation setting name before each delivery."
      ],
      data: {
        eyebrow: "Memory in practice",
        heading: "Useful for you. <em>Careful with clients.</em>",
        left: { title: "Let it remember", tone: "keep", items: ["Your role, team and the reports you own", "How you like output laid out", "Recurring work: the close timetable, the board cycle", "Corrections you've made, so you don't make them twice"] },
        right: { title: "Watch for", tone: "fade", items: ["One client's details turning up in another's work: keep each client Project separate", "Treating memory as a source of truth: facts and figures belong in Project files", "Out-of-date memories: review them each quarter", "Confidential work: turn memory off, or use an incognito chat"] },
        takeaway: "Review your memory like a <strong>working paper</strong>: it should be accurate, current and appropriate."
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
      layout: "exercise",
      title: "Set up your Project",
      theme: "light",
      notes: [
        "Individual. Everyone builds their own Kōwhai Project, which they then use in W2.",
        "Coaches: check the instructions are short and factual, and that nobody has pasted a procedure in (that's a skill, module 5).",
        "The test in step 4 is the point: a one-line prompt should produce on-style output without any background."
      ],
      data: {
        eyebrow: "Hands-on",
        heading: "Set up your Project.",
        format: "Individual",
        minutes: 15,
        output: "a working Kōwhai Project",
        steps: [
          "Create a Project called “Kōwhai · FY27 month-end”.",
          "Write the instructions using the briefing-note template: purpose, business, numbers, style, don'ts, files.",
          "Add the March TB and last year's board pack as Project files.",
          "Start a new chat and type only “Draft March variance commentary.” Check it uses the right comparison and style."
        ],
        success: ["Instructions fit on one screen", "A one-line prompt gives on-style output", "You've checked your memory settings"],
        materials: ["Briefing-note template", "Kōwhai March TB and FY26 board pack"]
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
          "In your Kōwhai Project, ask Claude for a flux dashboard from the current and prior-year TBs.",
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
