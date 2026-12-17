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
        "Click a surface to open it: the cards move up and a recreation of that surface plays below. Claude Code plays in the terminal, then VS Code, then the Code tab of the Claude desktop app (VERIFY the desktop Code layout and the IDE extensions offered). Click it again to close. Under Claude apps the same chat plays in a browser, the desktop app and on a phone, to show it follows you between devices. Under Claude in your apps, pick Excel, PowerPoint or Chrome.",
        "The screens are recreations with Kōwhai sample data, not recordings. Set media on a card to use a real capture.",
        "Spend most time on the apps and Cowork. Claude Code gets its own comparison on the next slide.",
        "VERIFY product names and plan availability before each delivery; they change often."
      ],
      data: {
        eyebrow: "The Claude family",
        heading: "One assistant. <em>Several places</em> to use it.",
        root: {
          title: "Claude",
          children: [
            { title: "Claude apps", sub: "Web, desktop and mobile", icon: "app", body: "The everyday way in: chat, Projects, artifacts and connectors, the same on every device.", points: ["Chats for one-off questions", "Projects for standing context", "Artifacts for documents, pages and tools", "Connectors to your other systems"],
              demo: { type: "seq", hold: 1.5, items: [
                { type: "screen", app: "claude", frame: "browser", url: "claude.ai/project/kowhai-fy27", title: "Claude", badge: "Web · any browser", crumb: "Kōwhai · FY27", chatTitle: "March AP ageing", steps: [
                  { user: "Summarise March AP ageing for the controller.", files: ["AP_ageing_Mar.xlsx"] },
                  { tool: "Analysed AP_ageing_Mar.xlsx", kind: "code", result: "312 open bills" },
                  { say: "Overdue past 60 days is <strong>$154k across 48 bills</strong>. Two suppliers make up 40% of it.", table: { cols: ["Bucket", "$k", "Bills"], rows: [["Current", "842", "201"], ["31–60 days", "214", "63"], ["61–90 days", "96", "31"], ["90+ days", "58", "17"]] } }
                ] },
                { type: "screen", app: "claude", title: "Claude · desktop app", badge: "Desktop app · Mac and Windows", crumb: "Kōwhai · FY27", chatTitle: "March AP ageing", steps: [
                  { user: "Turn that into a one-page note for the controller." },
                  { tool: "Created artifact", kind: "file", sub: "Document" },
                  { say: "Here's the note. It's the same chat you started in the browser: everything syncs.", card: { title: "AP ageing – March", sub: "Document", icon: "doc" } }
                ] },
                { type: "screen", app: "claude", frame: "phone", badge: "Mobile · iOS and Android", crumb: "Kōwhai · FY27", chatTitle: "March AP ageing", steps: [
                  { user: "Which two suppliers?" },
                  { say: "<strong>Tūī Freight</strong> ($38k) and <strong>Harbour Packaging</strong> ($24k). Both have disputed invoices." }
                ] }
              ] },
              children: [
                { title: "Chat", icon: "llm", body: "A single conversation. Upload files, ask questions, iterate on a draft." },
                { title: "Projects", icon: "knowledge", body: "Shared instructions and files that every chat in the Project starts with. One per entity, team or workstream." },
                { title: "Artifacts", icon: "doc", body: "Documents, dashboards, decks and small apps that Claude builds beside the chat and you can share." }
              ] },
            { title: "Cowork", sub: "Claude working on your computer", icon: "team", body: "An agent in the desktop app that works through multi-step tasks on your files and apps, and checks in before anything important.", points: ["Works in folders you choose", "Runs longer tasks while you do something else", "Uses skills, plugins and connectors", "Can run on a schedule"],
              demo: { type: "seq", items: [
                { type: "screen", app: "web", title: "Claude desktop · Cowork", badge: "1 · Set it up",
                  pane: { kind: "form", nav: [{ k: "chat", label: "Chat", icon: "llm" }, { k: "cw", label: "Cowork", icon: "team" }, { k: "code", label: "Code", icon: "flow" }], navOn: "chat", crumb: "Cowork › <b>New task</b>",
                    sections: [{ rows: [
                      { title: "Work in a folder", sub: "Cowork can only read and change files in folders you choose", control: "button", k: "pick", label: "Choose folder", done: "Chosen" },
                      { control: "file", k: "fold", icon: "knowledge", title: "Documents/Finance/Supplier invoices/March", sub: "23 files", hidden: true },
                      { title: "Connectors and plugins", sub: "ERP connector · Month-end close plugin", control: "toggle", k: "cn", on: true }
                    ] }] },
                  steps: [{ nav: "cw", dur: 0.8 }, { press: "pick", dur: 0.5 }, { show: "fold", wait: 1 }] },
                { type: "screen", app: "cowork", badge: "2 · Use it", title: "Claude · Cowork", crumb: "Cowork", chatTitle: "March supplier invoices",
                pane: { kind: "progress", title: "Progress", items: [{ k: "c1", text: "Read the invoices in Supplier invoices/March" }, { k: "c2", text: "Match each one to its PO in the ERP" }, { k: "c3", text: "File them by supplier" }, { k: "c4", text: "Build the summary with exceptions" }],
                  filesTitle: "Output", files: [{ k: "f1", name: "Invoice summary – March.xlsx", meta: "23 invoices", hidden: true }, { k: "f2", name: "Exceptions.md", meta: "3 to review", hidden: true }] },
                steps: [
                  { user: "Go through my March supplier invoices, match them to POs, file them by supplier and give me a summary with exceptions." },
                  { tool: "Read 23 PDFs", kind: "file", sub: "Supplier invoices/March", tick: "c1" },
                  { tool: "ERP · get_purchase_order × 23", kind: "connector", result: "20 matched · 3 exceptions", tick: "c2" },
                  { approve: "Move 23 files into supplier folders?", sub: "Supplier invoices/March → by supplier" },
                  { tool: "Moved 23 files", kind: "file", tick: "c3" },
                  { tool: "Created Invoice summary – March.xlsx", kind: "code", tick: "c4", show: ["f1", "f2"] },
                  { say: "Done. <strong>20 invoices</strong> match their POs. <strong>3 need a look</strong>: two price differences and one with no PO." }
                ] } ] } },
            { title: "Claude in your apps", sub: "Excel, PowerPoint, Chrome", icon: "tools", body: "Claude inside the tools finance already uses. Pick an app below to see it.", points: ["Works on the file or page you have open", "You see every change it makes"],
              children: [
                { title: "Excel", icon: "doc", body: "Explain a workbook, build formulas and check models, in a side panel next to your sheet.", points: ["Changes are real formulas you can audit"],
                  demo: { type: "screen", app: "excel", title: "Kōwhai_opex_Mar.xlsx · Excel",
                    pane: { kind: "sheet", file: "Kōwhai_opex_Mar.xlsx", formula: "=D3/C3", cols: ["Account ($k)", "Mar", "Budget", "Var", "Var %"], rows: [["Wages", "412", "398"], ["Freight", "168", "120"], ["Rent", "84", "86"], ["IT", "61", "48"], ["Travel", "22", "30"]] },
                    steps: [
                      { user: "Add a variance and variance % column, and flag anything over 10%." },
                      { tool: "Edited D2:E6", kind: "code", sub: "=B2-C2 · =D2/C2" },
                      { fill: [[0, 3, "14"], [0, 4, "3.5%"], [1, 3, "48"], [1, 4, "40.0%", "flag"], [2, 3, "-2"], [2, 4, "-2.3%"], [3, 3, "13"], [3, 4, "27.1%", "flag"], [4, 3, "-8"], [4, 4, "-26.7%", "flag"]] },
                      { say: "Added Var and Var % as formulas. <strong>Freight, IT and Travel</strong> are over 10%, highlighted." }
                    ] } },
                { title: "PowerPoint", icon: "app", body: "Draft slides from your notes, or restyle a deck into the house template.", points: ["Builds on your slide master"],
                  demo: { type: "screen", app: "powerpoint", title: "Board pack – March.pptx · PowerPoint",
                    pane: { kind: "slide", thumbs: 5, current: 3, items: [{ k: "t", kind: "title", text: "March: revenue up 12%, margin down 1.2 pts", hidden: true }, { k: "b", kind: "bars", bars: [{ label: "Revenue", value: "+$520k", n: 520 }, { label: "Freight", value: "+$148k", n: 148 }, { label: "Wages", value: "+$96k", n: 96 }], hidden: true }, { k: "n", text: "Freight is the one to watch: volume and fuel both up.", hidden: true }] },
                    steps: [
                      { user: "Turn the flux summary into one board slide." },
                      { tool: "Read Flux commentary – March.docx", kind: "file" },
                      { show: "t", wait: 0.6 }, { show: "b", wait: 0.6 }, { show: "n", wait: 0.4 },
                      { say: "Added as slide 3, in your template." }
                    ] } },
                { title: "Chrome", icon: "search", body: "Read pages and fill in forms in the browser, for systems with no connector.", points: ["It asks before submitting anything"],
                  demo: { type: "screen", app: "browser", title: "Expenses · Chrome",
                    pane: { kind: "page", url: "expenses.kowhai.example/new-claim", title: "New expense claim", button: "Submit", fields: [{ k: "m", label: "Merchant", value: "Harbourside Bistro" }, { k: "d", label: "Date", value: "12 March" }, { k: "a", label: "Amount", value: "$240.00" }, { k: "c", label: "Category", value: "Client entertainment" }, { k: "cc", label: "Cost centre", value: "4410" }] },
                    steps: [
                      { user: "Fill in this expense claim from the receipt.", files: ["receipt.jpg"] },
                      { tool: "Read receipt.jpg", kind: "file" },
                      { type: ["m", "d", "a", "c", "cc"] },
                      { say: "Filled in. I haven't submitted it: check the cost centre, then press Submit." }
                    ] } }
              ] },
            { title: "Claude Code", sub: "For building software", icon: "flow", body: "A coding agent for developers. The same agent in three places: the terminal, inside an editor such as VS Code, and the Claude desktop app. Powerful, but built for people who read and change code.", points: ["Reads and edits whole code bases", "Runs commands and tests", "The engine behind many agent builds"],
              demo: { type: "seq", hold: 1.5, items: [
                { type: "screen", app: "terminal", title: "Terminal · claude · bank-recs", badge: "Terminal (CLI)", steps: [
                  { cmd: "Build a script that matches the bank CSV to the ledger export and lists exceptions" },
                  { tool: "Write match_bank.py", kind: "code" },
                  { tool: "Run pytest", kind: "code", result: "6 passed" },
                  { out: "Matched 1,184 of 1,201 lines · 17 exceptions → exceptions.csv" }
                ] },
                { type: "screen", app: "ide", title: "match_bank.py — bank-recs — Visual Studio Code", badge: "IDE · VS Code extension",
                  pane: { kind: "code", files: ["match_bank.py", "test_match_bank.py", "exceptions.csv", "README.md"], tab: "match_bank.py", lines: [
                    { text: "def match(bank, ledger):" },
                    { text: "    matched, exceptions = [], []" },
                    { text: "    for line in bank:" },
                    { text: "        hit = ledger.find(line.amount, line.date)" },
                    { k: "a1", add: true, hidden: true, text: "        if not hit:" },
                    { k: "a2", add: true, hidden: true, text: "            hit = ledger.find(line.amount, line.date, days=3)" },
                    { text: "        (matched if hit else exceptions).append(line)" },
                    { text: "    return matched, exceptions" }
                  ] },
                  steps: [
                    { user: "Allow a 3-day window for timing differences." },
                    { tool: "Edit match_bank.py", kind: "code", sub: "+2 lines", show: ["a1", "a2"] },
                    { say: "Done: unmatched lines now get a second try within 3 days. Exceptions fell from 17 to 6." }
                  ] },
                { type: "screen", app: "claude", title: "Claude · desktop app · Code", badge: "Desktop app · Code tab", crumb: "Code · bank-recs", chatTitle: "Bank matching",
                  pane: { kind: "progress", title: "Changes", items: [{ k: "p1", text: "match_bank.py: 3-day window" }, { k: "p2", text: "test_match_bank.py: 2 new tests" }, { k: "p3", text: "README.md: how to run it" }] },
                  steps: [
                    { user: "Add tests for the 3-day window and update the README." },
                    { tool: "Write test_match_bank.py", kind: "code", tick: "p1" },
                    { tool: "Run pytest", kind: "code", result: "8 passed", tick: "p2" },
                    { say: "Tests pass and the README explains how to run it. Ready for review.", tick: "p3" }
                  ] }
              ] } }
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
        "Click each card to open it: a recreation shows that layer at work. Walk them in order: these are what Claude can bring to a chat before you type a word.",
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
            { title: "Your preferences", sub: "Always loaded", icon: "user", teaser: "How you like to work: NZ English, tables over prose, flag assumptions.", body: "How you like to work: NZ English, tables over prose, flag assumptions. Set them once under <b>Settings → Your Claude → Instructions</b>.", points: ["Set once, applies to every chat", "About you, not the business"],
              demo: WORKSHOP.demoLib.prefs },
            { title: "Memory", sub: "Pulled in when relevant", icon: "memory", body: "What Claude has picked up from past chats: your role, your team, recurring work.", points: ["Saved as you chat, or when you say “remember this”", "You can view, edit and delete it", "Each Project has its own"], demo: WORKSHOP.demoLib.memory },
            { title: "Project", sub: "Instructions always; files as needed", icon: "knowledge", body: "Standing context for one entity, team or workstream: instructions plus files such as the TB, prior packs and policies.", points: ["Instructions load in every chat in the Project", "Large file sets are searched, not loaded whole", "One per entity, team or workstream"], demo: WORKSHOP.demoLib.knowledge },
            { title: "Skills", sub: "Descriptions only, until needed", icon: "skills", body: "How specific tasks are done. Claude sees each skill's name and description, and opens the full skill only when the task comes up.", points: ["Work anywhere, not tied to a Project", "Covered in depth in module 5"], demo: WORKSHOP.demoLib.skills },
            { title: "Your message", sub: "The task", icon: "llm", body: "Now the prompt only needs the task itself. “Draft March commentary” is enough when everything else is already set up.", points: ["Shorter prompts", "More consistent answers"],
              demo: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: "March commentary", pane: { kind: "project", name: "Kōwhai · FY27", instructions: "Kōwhai Ltd, NZ. Year end 31 March. Compare to budget and prior year. Board-pack style: short, numbers first.", files: [{ k: "tb", name: "TB_Mar.xlsx" }, { k: "bp", name: "Board pack FY26.pdf" }], memory: "Materiality $50k or 10%." },
                steps: [{ user: "Draft March commentary." }, { tool: "Read Project instructions", kind: "project", hi: "instructions" }, { tool: "Read TB_Mar.xlsx", kind: "file", hi: "tb" }, { tool: "Using skill · flux-commentary", kind: "skill", hi: "memory" }, { say: "Here's March against budget and last year, in board-pack style: <strong>6 movements</strong> over $50k.", card: { title: "March commentary.docx", sub: "Word document", icon: "doc" }, hi: [] }] } }
          ]
        }
      }
    },
    {
      layout: "filePeek",
      title: "Good Project instructions",
      theme: "dark",
      notes: [
        "Start by naming what this is: Project instructions, the Project-level version of custom instructions. They live inside one Project, apply to every chat in it, and sit alongside the Project's files. The previous slide's Project card showed how to create a Project and add them.",
        "Press → to light up each block, or click a callout.",
        "These are the Project instructions for the Kōwhai close Project participants will build in the next exercise. Short, factual, and written like a briefing note for a new team member.",
        "What doesn't belong here: the step-by-step procedure for a task (that's a skill, module 5) and anything about you personally (that's your preferences)."
      ],
      data: {
        eyebrow: "Project instructions",
        heading: "Project instructions: <em>a briefing note</em>.",
        lede: "The standing brief Claude reads at the start of every chat in a Project. Set them in <b>Projects → your Project → Instructions</b>. Here's a good one for Kōwhai.",
        file: "Project instructions",
        path: "Projects › Kōwhai · FY27 month-end › Instructions",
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
        takeaway: "Memory is about <strong>you and your work</strong>. Facts about the business belong in the Project."
      }
    },
    {
      layout: "split",
      title: "Memory: use it well",
      theme: "dark",
      notes: [
        "The governance slide. The point to land: memory is useful for how you work, but it isn't the place for confidential or third-party information, and a Project's memory can be referenced outside that Project unless you turn off its use of account memory.",
        "Ask the room what their organisation's AI policy says about memory. If there isn't one yet, this slide is a good starting point for it.",
        "VERIFY the Project memory isolation setting name before each delivery."
      ],
      data: {
        eyebrow: "Memory in practice",
        heading: "Useful for you. <em>Careful with sensitive work.</em>",
        left: { title: "Let it remember", tone: "keep", items: ["Your role, team and the reports you own", "How you like output laid out", "Recurring work: the close timetable, the board cycle", "Corrections you've made, so you don't make them twice"] },
        right: { title: "Watch for", tone: "fade", items: ["Details from one entity, customer or supplier turning up in another's work: keep a separate Project for each", "Treating memory as a source of truth: facts and figures belong in Project files", "Out-of-date memories: review them each quarter", "Confidential or personal information: turn memory off, or use an incognito chat, and follow your organisation's AI policy"] },
        takeaway: "Review your memory like a <strong>working paper</strong>: it should be accurate, current and appropriate."
      }
    },
    {
      layout: "video",
      title: "Demo: setting up a Project",
      theme: "dark",
      notes: [
        "Recorded demo (set videos.projectSetup in config.js). Show creating a Project for Kōwhai: instructions, the TB and prior board pack as knowledge, then a chat that uses both.",
        "If the recording isn't ready, demo live in the cohort Project."
      ],
      data: {
        video: "projectSetup",
        kicker: "Demo",
        title: "Setting up a Project",
        body: "Instructions, knowledge files and a first chat that already knows the business.",
        logos: ["claude"],
        watchFor: ["The instructions: role, business, year end, house style", "Knowledge: what to upload and what to leave out", "A new chat that needs no background"]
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
      layout: "screenDemo",
      title: "What an artifact is",
      theme: "dark",
      notes: [
        "Press → four times. Each prompt produces a different kind of artifact, so the room sees what the word means before the next slide shows how you build one.",
        "Point at the panel each time: it sits beside the chat, it has a title and a version, and it has its own Share button. That's what makes it an artifact rather than an answer.",
        "Recreation with Kōwhai sample data, not a recording. VERIFY the artifact panel and share options still look like this."
      ],
      data: {
        eyebrow: "Artifacts",
        heading: "Answers you can <em>keep and share</em>.",
        lede: "An artifact is a piece of work Claude builds in a panel beside the chat: a document, dashboard, deck or small tool. You can keep improving it, it keeps every version, and you can share it as a link.",
        stages: [
          { label: "Documents", caption: "Memos, policies and notes people keep editing." },
          { label: "Dashboards", caption: "Interactive reports with filters and drill-downs, from your data." },
          { label: "Decks", caption: "Slides built from a brief, ready to restyle." },
          { label: "Trackers and tools", caption: "Close checklists, calculators and small apps your team can use." }
        ],
        takeaway: "If you'd copy the answer into Word or Excel, <strong>ask for an artifact instead</strong>.",
        screen: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: "Month-end",
          pane: { kind: "artifact", wide: true, versions: [
            { title: "Freight variance memo", label: "Document", blocks: [{ text: "<b>To:</b> Financial controller · <b>Re:</b> March freight" }, { text: "Freight was <strong>$168k against a $120k budget</strong>, 40% over. Two causes: inbound volume up 18% for the winter range, and the fuel surcharge rising from 9% to 14% in February." }, { text: "<b>Recommendation:</b> reforecast Q1 freight at $150k a month and revisit the carrier contract in May." }] },
            { title: "Kōwhai flux dashboard", label: "Dashboard", blocks: [{ kpis: [{ label: "Revenue", value: "$4.82m", delta: "+12.1%" }, { label: "Gross margin", value: "38.4%", delta: "-1.2 pts" }, { label: "Opex", value: "$1.96m", delta: "+6.3%" }] }, { title: "Largest movements", bars: [{ label: "Revenue", value: "+$520k", n: 520 }, { label: "Freight", value: "+$148k", n: 148 }, { label: "Wages", value: "+$96k", n: 96 }, { label: "Rent", value: "-$12k", n: -12 }] }] },
            { title: "March board summary", label: "Deck", blocks: [{ chips: [{ label: "Slide 1 of 3", on: true }, { label: "Slide 2" }, { label: "Slide 3" }] }, { text: "<strong>March: revenue up 12%, margin down 1.2 pts</strong>" }, { bars: [{ label: "Revenue", value: "+$520k", n: 520 }, { label: "Freight", value: "+$148k", n: 148 }] }, { text: "Freight is the one to watch: volume and fuel both up." }] },
            { title: "March close tracker", label: "Tracker", blocks: [{ chips: [{ label: "Day 3 of 5", on: true }, { label: "9 of 14 done" }] }, { table: { cols: ["Task", "Owner", "Status"], rows: [["Bank reconciliations", "AP", "✓ Done"], ["Contractor accruals", "FA", "✓ Done"], ["Freight accrual", "FA", "Awaiting approval"], ["Flux commentary", "FC", "In progress"], ["Board pack", "FC", "Not started"]] } }] }
          ] },
          steps: [
            { stage: 1, user: "Draft a short memo to the controller on the March freight variance." },
            { stage: 1, building: true, tool: "Created artifact", kind: "file", sub: "Document" },
            { stage: 1, built: true, version: 1, say: "Here's the memo. It's in the panel, so you can edit it or ask me to change it.", card: { title: "Freight variance memo", sub: "Document", icon: "doc" } },
            { stage: 2, user: "Now turn the March and prior-year TBs into a flux dashboard." },
            { stage: 2, building: true, tool: "Analysed TB_Mar.xlsx, TB_Mar_PY.xlsx", kind: "code", result: "1,240 accounts" },
            { stage: 2, built: true, version: 2, say: "Dashboard ready: headline movements, then the largest variances.", card: { title: "Kōwhai flux dashboard", sub: "Interactive page", icon: "app" } },
            { stage: 3, user: "Make it a three-slide board summary." },
            { stage: 3, building: true, tool: "Created artifact", kind: "file", sub: "Slides" },
            { stage: 3, built: true, version: 3, say: "Three slides, numbers first.", card: { title: "March board summary", sub: "Slides", icon: "app" } },
            { stage: 4, user: "Build a close checklist the team can tick off." },
            { stage: 4, building: true, tool: "Created artifact", kind: "file", sub: "Interactive tool" },
            { stage: 4, built: true, version: 4, say: "Here's a tracker for the 14 close tasks. Share it and the team can use it.", card: { title: "March close tracker", sub: "Interactive tool", icon: "check" } }
          ] }
      }
    },
    {
      layout: "screenDemo",
      title: "From prompt to dashboard",
      theme: "dark",
      notes: [
        "Press → for each stage. Describe: one prompt with the TBs builds v1. Refine: one sentence of feedback turns v1 into v2 in front of them; v1 stays in the version history. Share: the Share button gives a link.",
        "Land the data point on the Share stage: the people you share with see the figures as they were when it was built. It doesn't refresh from the ledger, so next month you re-run it.",
        "Figures are illustrative (Kōwhai sample data). Recreation, not a recording. VERIFY current sharing options (private, organisation, public link) and plan controls before each delivery."
      ],
      data: {
        eyebrow: "Prompt to artifact",
        heading: "Describe it. <em>Refine it.</em> Share it.",
        stages: [
          { label: "Describe", caption: "Say what you want and point at the data. Claude builds v1 beside the chat." },
          { label: "Refine", caption: "Give feedback in a sentence. Claude changes the artifact and keeps v1 in its history." },
          { label: "Share", caption: "Share it with your team or as a link. People see this version's figures, not live data." }
        ],
        takeaway: "Iterate in the chat, <strong>share the artifact</strong>.",
        screen: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: "Flux analysis",
          pane: { kind: "artifact", wide: true,
            versions: [
              { title: "Kōwhai flux dashboard", label: "v1", blocks: [{ kpis: [{ label: "Revenue", value: "$4.82m", delta: "+12.1%" }, { label: "Gross margin", value: "38.4%", delta: "-1.2 pts" }, { label: "Opex", value: "$1.96m", delta: "+6.3%" }] }, { title: "Largest movements vs prior year", bars: [{ label: "Revenue", value: "+$520k", n: 520 }, { label: "Freight", value: "+$148k", n: 148 }, { label: "Wages", value: "+$96k", n: 96 }, { label: "Consulting", value: "+$31k", n: 31 }, { label: "Rent", value: "-$12k", n: -12 }] }] },
              { title: "Kōwhai flux dashboard", label: "v2", blocks: [{ chips: [{ label: "Materiality ≥ $50k", on: true }, { label: "All movements" }] }, { title: "Material movements · click a line to drill in", bars: [{ label: "Revenue", value: "+$520k", n: 520 }, { k: "fr", label: "Freight ▸", value: "+$148k", n: 148 }, { label: "Wages", value: "+$96k", n: 96 }] }, { title: "Freight · by account", table: { cols: ["Account", "Mar", "PY", "Move"], rows: [["6110 Freight inbound", "$412k", "$291k", "+$121k"], ["6120 Freight outbound", "$186k", "$159k", "+$27k"]] } }] }
            ],
            share: { title: "Share “Kōwhai flux dashboard”", rows: [{ icon: "user", text: "Private to you until you share it" }, { icon: "team", text: "<b>Kōwhai finance team</b> · can view" }], link: "claude.ai/…/artifacts/kowhai-flux", note: "Viewers see the figures as they were when it was built. It won't refresh from the TB." } },
          steps: [
            { stage: 1, user: "Using the March and prior-year TBs, build me a flux dashboard I can share with the controller.", files: ["TB_Mar.xlsx", "TB_Mar_PY.xlsx"] },
            { stage: 1, building: true, tool: "Analysed data", kind: "code", sub: "TB_Mar.xlsx · TB_Mar_PY.xlsx", result: "1,240 accounts matched" },
            { stage: 1, built: true, version: 1, say: "Here's v1: headline movements, then the largest variances. Revenue and freight stand out.", card: { title: "Kōwhai flux dashboard", sub: "Interactive page · v1", icon: "app" } },
            { stage: 2, user: "Hide anything under $50k, and let me click a line to see its accounts." },
            { stage: 2, building: true, tool: "Edited artifact", kind: "code", sub: "Materiality filter · drill-down" },
            { stage: 2, built: true, version: 2, hi: "fr", say: "v2 is ready. Lines under $50k are hidden, and clicking Freight shows its accounts. v1 is still in the version history.", card: { title: "Kōwhai flux dashboard", sub: "Interactive page · v2", icon: "app" } },
            { stage: 3, hi: "sharebtn", wait: 0.8 },
            { stage: 3, show: "share", wait: 1.5 }
          ] }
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
        right: { title: "Don't use them for", tone: "fade", items: ["The official record of a balance or journal", "Confidential or personal data without approval", "Anything that must be retained under policy", "Replacing a reviewed workpaper"] },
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
