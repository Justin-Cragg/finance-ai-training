/* M5 · Skills (105 min, includes W4 Write your own skill). Ends day 1. */
/* Skill finder helper: one candidate skill, with a recreated screen of it running. */
function SK(title, folder, body, saves, trap, prompt, ref, script, template, answer) {
  return {
    title: title, icon: "skills", body: body,
    facts: [
      { label: "In the folder", value: "SKILL.md · references/" + ref[0] + " · scripts/" + script[0] + " · templates/" + template },
      { label: "Saves", value: saves },
      { label: "Watch for", value: trap }
    ],
    demo: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: title,
      pane: { kind: "folder", title: folder + "/", badge: "Skill", lines: [
        { k: "sk", text: "SKILL.md", note: "steps, rules, checks" }, { text: "references/", dir: true }, { k: "ref", text: ref[0], depth: 1 },
        { text: "scripts/", dir: true }, { k: "scr", text: script[0], depth: 1 }, { text: "templates/", dir: true }, { k: "tpl", text: template, depth: 1 }] },
      steps: [
        { user: prompt },
        { tool: "Using skill · " + folder, kind: "skill", sub: "Read SKILL.md", hi: "sk" },
        { tool: "Read " + ref[0], kind: "skill", result: ref[1], hi: "ref" },
        { tool: "Ran " + script[0], kind: "code", result: script[1], hi: "scr" },
        { tool: "Filled " + template, kind: "skill", hi: "tpl" },
        { say: answer, hi: [] }
      ] }
  };
}
WORKSHOP.chapter({
  id: "skills",
  title: "Skills",
  short: "Skills",
  summary: "Packaged know-how Claude loads when it's relevant. <b>W4</b> Write your own skill.",
  duration: "115 min",
  lede: "How to teach Claude to do a task your way, every time.",
  openerNotes: "For an audit audience: a skill is a work programme. That analogy carries the whole chapter.",
  slides: [
    {
      layout: "statement",
      title: "A skill is a work programme",
      theme: "dark",
      notes: "Finance and operations teams already write procedures precise enough for a new starter to follow. A skill is the same thing, written for Claude.",
      data: {
        eyebrow: "The idea",
        text: "A skill is a <em>work programme</em> that Claude reads and follows.",
        sub: "Written once. Used every time the task comes up, by everyone who has it."
      }
    },
    {
      layout: "split",
      title: "Projects and skills together",
      theme: "light",
      notes: [
        "Link back to module 3. Participants already have a Kōwhai Project. A skill doesn't replace it: the Project holds what's true about the client, the skill holds how the task is done.",
        "Together, the prompt shrinks to the task itself. And the same skill works in every client's Project, picking up each client's facts from that Project."
      ],
      data: {
        eyebrow: "Where skills fit",
        heading: "A Project knows the business. <em>A skill knows the job.</em>",
        left: { title: "Kōwhai Project knows", tone: "keep", items: ["The entity, year end and sites", "Materiality: $50k or 10%", "Compare with last year by default", "The TBs and last year's board pack"] },
        right: { title: "flux-commentary skill knows", tone: "keep", items: ["Load both periods and apply materiality", "Find the driver in the GL before writing", "One sentence per line, favourable first", "Tie totals to the TB, flag what's unexplained"] },
        takeaway: "Together, “<strong>draft March commentary</strong>” is all you type. The same skill works in every Project."
      }
    },
    {
      layout: "filePeek",
      title: "Inside SKILL.md",
      theme: "dark",
      notes: [
        "Press → to light up each part of the file. Click a callout to jump to it.",
        "The description is the most important line: it's how Claude decides whether to use the skill. Spend time on it.",
        "This skill is the worked example participants receive as a starting point for W4."
      ],
      data: {
        eyebrow: "Anatomy of a skill",
        heading: "One folder. One file. <em>Plain English.</em>",
        file: "SKILL.md",
        path: "flux-commentary/",
        lines: [
          "---",
          "name: flux-commentary",
          "description: Draft month-end variance commentary for the",
          "  board pack. Use when asked for flux, variance or",
          "  movement commentary on a trial balance or P&L.",
          "---",
          "",
          "# Flux commentary",
          "",
          "## Steps",
          "1. Load the current and prior-period trial balances.",
          "2. Apply materiality from `references/materiality.md`.",
          "3. For each material line, find the driver in the",
          "   GL detail before writing anything.",
          "4. Write one sentence per line: what moved, by how",
          "   much, and why. No speculation.",
          "5. Run `scripts/tie_out.py` and fix any difference.",
          "",
          "## House style",
          "- NZ English. Amounts in $000s, one decimal.",
          "- Favourable movements first.",
          "",
          "## Checks",
          "- Totals tie to the TB.",
          "- Flag anything you could not explain."
        ],
        callouts: [
          { lines: [1, 6], title: "Name and description", body: "Claude reads only this until the skill is needed. The description says what it does and when to use it." },
          { lines: [8, 17], title: "The steps", body: "The procedure, in order, as you'd brief a new team member." },
          { lines: [12, 12], title: "Reference files", body: "Detail Claude opens only when a step needs it, such as materiality thresholds." },
          { lines: [17, 17], title: "Scripts", body: "Optional code for exact work, like a tie-out. Claude runs it rather than doing the maths itself." },
          { lines: [19, 25], title: "Style and checks", body: "How the output should look, and what must be true before it's handed over." }
        ]
      }
    },
    {
      layout: "filePeek",
      title: "A skill is a folder",
      theme: "dark",
      notes: [
        "Press → to light up each part of the folder. SKILL.md is the only required file; everything else is optional and only opened when a step needs it.",
        "Point: the extra files are what make a skill reliable. A threshold in a reference file is applied the same way every time; a script does the arithmetic exactly; a template makes every output look the same.",
        "VERIFY current skill packaging rules before each delivery."
      ],
      data: {
        eyebrow: "More than SKILL.md",
        heading: "One folder. <em>Everything the task needs.</em>",
        file: "flux-commentary/",
        path: "skills/",
        lines: [
          "flux-commentary/",
          "├── SKILL.md",
          "│     name, description, steps, style, checks",
          "│",
          "├── references/",
          "│   ├── materiality.md",
          "│   ├── coa-mapping.xlsx",
          "│   └── board-pack-tone.md",
          "│",
          "├── scripts/",
          "│   ├── tie_out.py",
          "│   └── variance_table.py",
          "│",
          "└── templates/",
          "    ├── board-pack-commentary.docx",
          "    └── example-output.md"
        ],
        callouts: [
          { lines: [2, 3], title: "SKILL.md: required", body: "The procedure. Only its name and description are read until the task comes up." },
          { lines: [5, 8], title: "References: rules and lookups", body: "Thresholds, mappings and tone guides. Opened only when a step points to them, so they cost nothing until needed." },
          { lines: [10, 12], title: "Scripts: exact work", body: "Small programs Claude runs for calculations and checks, instead of doing the maths in its head." },
          { lines: [14, 16], title: "Templates: the output's shape", body: "The Word template and a worked example, so every month's commentary looks the same." }
        ]
      }
    },
    {
      layout: "processMap",
      title: "How Claude finds a skill",
      theme: "light",
      notes: [
        "Press → to walk it. The key idea is progressive disclosure: Claude reads only descriptions until a skill matches, then the full file, then reference files only as needed.",
        "This is why you can install dozens of skills without filling the context window."
      ],
      data: {
        eyebrow: "Progressive disclosure",
        heading: "Claude reads <em>only what it needs</em>, when it needs it.",
        steps: [
          { title: "You ask", sub: "“Draft March variance commentary”", kind: "human", detail: { body: "A normal request. You don't have to name the skill." } },
          { title: "Scan descriptions", sub: "A line or two per skill", kind: "agent", icon: "search", detail: { body: "Claude sees just the name and description of every installed skill. That costs a few tokens each.", points: ["Dozens of skills cost almost nothing", "A vague description means the skill is never picked"] } },
          { title: "Match", sub: "flux-commentary", kind: "decision", detail: { body: "The description mentions variance commentary on a trial balance. That's a match." } },
          { title: "Load SKILL.md", sub: "Full instructions", kind: "agent", icon: "skills", detail: { body: "Now Claude reads the whole file: steps, style and checks." } },
          { title: "Open references", sub: "materiality.md", kind: "doc", detail: { body: "Only when step 2 needs it does Claude open the materiality file." } },
          { title: "Do the work", sub: "Steps, script, checks", kind: "agent", icon: "check", detail: { body: "Follows the steps, runs the tie-out script, and applies the checks before answering." } }
        ]
      }
    },
    {
      layout: "processMap",
      title: "Where should it live?",
      theme: "dark",
      notes: [
        "Press → to walk the questions, or click any box. Ask the room for an example at each stop: something about them, something about one client, a procedure, something the team needs.",
        "This is the decision participants make most often after today. The table on the next slide is the reference version."
      ],
      data: {
        eyebrow: "Deciding where context goes",
        heading: "Four questions. <em>One right home.</em>",
        lanes: ["Ask", "Lives in", "Or"],
        zoom: 1.2,
        steps: [
          { id: "q1", title: "Is it about you?", sub: "Your role, your style", kind: "decision", lane: 0, col: 0, next: ["mem", "q2"], labels: { mem: "yes", q2: "no" }, detail: { body: "Things that are true whichever client or task you're on: how you like output laid out, your role, your team." } },
          { id: "mem", title: "Preferences and memory", sub: "Settings · automatic", kind: "human", icon: "user", lane: 1, col: 0.6, next: [], detail: { body: "Put stable preferences in your settings. Memory picks up the rest as you work.", points: ["Example: “tables first, NZ English”", "Review memory every quarter"] } },
          { id: "q2", title: "About one entity or workstream?", sub: "Facts, files, style", kind: "decision", lane: 0, col: 1.2, next: ["proj", "q3"], labels: { proj: "yes", q3: "no" }, detail: { body: "Facts and files that only matter for one entity, team or workstream." } },
          { id: "proj", title: "Project", sub: "Instructions and files", kind: "doc", icon: "knowledge", lane: 1, col: 1.8, next: [], detail: { body: "Project instructions for the facts and style; Project files for the TBs, policies and prior packs.", points: ["Example: Kōwhai's year end and materiality", "One Project per client keeps memory separate too"] } },
          { id: "q3", title: "A procedure you'll repeat?", sub: "Same steps, many times", kind: "decision", lane: 0, col: 2.4, next: ["skill", "prompt"], labels: { skill: "yes", prompt: "no" }, detail: { body: "Steps you'd follow the same way every time, whichever client it's for." } },
          { id: "prompt", title: "Just the prompt", sub: "One-off", kind: "human", icon: "llm", lane: 2, col: 3, next: [], detail: { body: "A one-off request doesn't need setting up. Brief it well and move on.", points: ["If you type it three times, it's a skill"] } },
          { id: "skill", title: "Skill", sub: "How the work is done", kind: "agent", icon: "skills", lane: 1, col: 3, next: ["q4"], detail: { body: "Write the procedure once as a skill. It works in every Project and reads that Project's facts.", points: ["Example: flux commentary, accrual journals"] } },
          { id: "q4", title: "Does the team need it too?", sub: "Shared and controlled", kind: "decision", lane: 0, col: 3.6, next: ["plugin"], labels: { plugin: "yes" }, detail: { body: "When others should use the same skill, with the same connectors and controls." } },
          { id: "plugin", title: "Plugin", sub: "The team's toolkit", kind: "control", icon: "shield", lane: 1, col: 4.2, next: [], detail: { body: "Package skills, connectors, commands and hooks so everyone installs the same version. Module 6.", points: ["Owned, versioned, reviewed"] } }
        ]
      }
    },
    {
      layout: "compare",
      title: "Prompt, memory, Project, skill or plugin",
      theme: "light",
      notes: "The reference version of the decision flow on the previous slide. Rule of thumb: if you've typed it three times, make it a skill. VERIFY memory behaviour before each delivery.",
      data: {
        eyebrow: "Where should it live?",
        heading: "Five places to put context. <em>Pick the right one.</em>",
        columns: [
          { tier: "Once", title: "Prompt" },
          { tier: "About you", title: "Preferences and memory" },
          { tier: "One workstream", title: "Project instructions" },
          { tier: "One task, anywhere", title: "Skill" },
          { tier: "A team's toolkit", title: "Plugin" }
        ],
        groups: [
          { label: "Scope", rows: [
            { label: "Applies to", cells: [{ t: "This message" }, { t: "Your chats" }, { t: "Chats in this Project" }, { t: "Any chat where the task comes up" }, { t: "Everyone who installs it" }] },
            { label: "Best for", cells: [{ t: "One-off requests" }, { t: "Your style and role" }, { t: "Business context and style" }, { t: "A repeatable procedure" }, { t: "Skills, connectors and commands together" }] }
          ] },
          { label: "Effort", rows: [
            { label: "Set-up", cells: [{ t: "None", m: 1 }, { t: "Minutes", m: 1 }, { t: "Minutes", m: 2 }, { t: "An hour", m: 3 }, { t: "Half a day", m: 4 }] },
            { label: "Reuse", cells: [{ t: "None", m: 1 }, { t: "Every chat", m: 3 }, { t: "Within the Project", m: 2 }, { t: "High", m: 4 }, { t: "Highest", m: 5 }] }
          ] }
        ],
        takeaway: "Typed it three times? <strong>Make it a skill.</strong>"
      }
    },
    {
      layout: "layerZoom",
      title: "Skill finder",
      theme: "dark",
      notes: [
        "Ask the room which team they sit in, open that card, and walk one candidate: what goes in the folder, what it saves, and the trap. Then ask what they've done by hand in the last month that fits the three questions. Those are their W4 candidates.",
        "Each screen is a recreation with Kōwhai sample data showing the skill running: which file in the folder Claude reads at each step.",
        "Hours saved are indicative for a mid-sized finance team, not a promise. Leave-liability rules under the Holidays Act are complex: VERIFY and always keep a person reviewing."
      ],
      data: {
        eyebrow: "Skill finder",
        heading: "Find the skill <em>in your week</em>.",
        hint: "Pick your team, then a candidate",
        openFirst: true,
        takeaway: "A good skill: it <strong>repeats</strong>, it <strong>follows rules</strong>, and the output has a <strong>fixed shape</strong>.",
        root: {
          title: "Pick your team",
          columns: 5,
          children: [
            { title: "Close and reporting", sub: "Month-end, board pack", icon: "doc", body: "Work that comes round every month with the same steps and the same output.", children: [
              SK("Flux commentary", "flux-commentary", "Explains material movements in board-pack style, tied to the TB.", "about 6 hours a month", "Commentary that restates the numbers without the why. Make the skill ask for drivers it can't find.",
                "Write the March flux commentary for the board pack.", ["materiality.md", "Explain movements over $50k or 10%"], ["tie_out.py", "Ties to TB ✓"], "board-pack.docx", "March commentary is ready: <strong>6 material movements</strong>, tied to the TB, in board-pack format."),
              SK("Balance sheet rec review", "rec-review", "Reviews each balance sheet reconciliation against the standard and lists what needs fixing before sign-off.", "about 5 hours a month", "Clearing old items without evidence. The skill should flag them, never clear them.",
                "Review the March balance sheet reconciliations.", ["rec-standards.md", "Items over 60 days need evidence"], ["age_items.py", "11 items over 60 days"], "rec-signoff.xlsx", "<strong>14 of 18</strong> are ready to sign off. 4 have unexplained items over 60 days, listed in the sign-off sheet.")
            ] },
            { title: "AP and AR", sub: "Payables, receivables", icon: "mail", body: "High-volume matching and follow-up, where the rules are clear and the exceptions matter.", children: [
              SK("Supplier statement reconciliation", "supplier-statements", "Matches a supplier's statement to the ledger and drafts a query for anything that doesn't agree.", "about 8 hours a month", "Timing differences reported as errors. The rules file must define cut-off.",
                "Reconcile Hollis Ltd's March statement.", ["matching-rules.md", "Invoices after the 28th are timing"], ["match_statement.py", "41 of 44 matched"], "supplier-query.md", "<strong>41 of 44</strong> lines agree. 2 are timing differences, and 1 credit note is missing: I've drafted the query to Hollis."),
              SK("Debtor follow-up", "debtor-follow-up", "Works through the aged debtors and drafts the right reminder for each overdue customer.", "about 4 hours a month", "Tone and relationships. It drafts reminders for a person to send; it never sends them.",
                "Draft reminders for debtors over 30 days.", ["credit-policy.md", "Second reminder at 45 days"], ["ageing.py", "23 customers overdue"], "reminder-2.md", "Drafted <strong>23 reminders</strong>: 15 first reminders, 8 second reminders. 2 key accounts are flagged for a phone call instead.")
            ] },
            { title: "FP&A", sub: "Planning, forecasting", icon: "flow", body: "Regular packs and reforecasts where the analysis follows a set pattern.", children: [
              SK("Weekly cash position", "cash-position", "Builds the Monday cash position and 13-week bridge from the bank feeds and the AP and AR ledgers.", "about 3 hours a month", "A stale bank feed. Make the first step check every account's last transaction date.",
                "Prepare this week's cash position.", ["bank-accounts.md", "4 accounts, 2 currencies"], ["cash_bridge.py", "Closing $3.12m"], "cash-pack.xlsx", "Cash is <strong>$3.12m</strong>, down $410k on last week, mainly the GST payment. The 13-week low is $1.9m in week 9."),
              SK("Budget holder packs", "budget-holder-packs", "Splits the monthly results by cost centre and drafts a short note for each budget holder.", "about 5 hours a month", "Sending a cost centre to the wrong owner. Keep the owner list in a reference file and check it each month.",
                "Prepare March packs for the budget holders.", ["cost-centre-owners.xlsx", "17 owners"], ["split_by_owner.py", "17 packs"], "budget-holder-note.md", "<strong>17 packs</strong> are ready. 3 owners are over budget by more than 10%, and their notes ask for an explanation.")
            ] },
            { title: "Payroll", sub: "Pay runs, leave", icon: "team", body: "Checks that must be done the same careful way every pay run.", children: [
              SK("Pay run variance check", "pay-run-check", "Compares this pay run to the last one and explains every change over the thresholds.", "about 3 hours a month", "Privacy. Run it in a restricted Project, and keep payslips out of shared chats.",
                "Check this fortnight's pay run against the last one.", ["thresholds.md", "Flag changes over 10% or $500"], ["compare_runs.py", "6 changes flagged"], "variance-report.docx", "<strong>6 changes</strong> flagged: 4 explained by approved overtime, 1 new starter, and 1 allowance with no approval on file."),
              SK("Leave liability", "leave-liability", "Calculates the month-end leave liability and drafts the journal.", "about 2 hours a month", "The Holidays Act is complex. Use the skill for the working, and always have a person review it.",
                "Calculate the March leave liability.", ["leave-rules.md", "Annual leave at the greater rate"], ["leave_liability.py", "$412k liability"], "leave-journal.xlsx", "The liability is <strong>$412k</strong>, up $18k. The journal is drafted for review, with the working by employee.")
            ] },
            { title: "Operations and procurement", sub: "Stock, purchasing", icon: "db", body: "Operational checks that feed the numbers, with clear tolerances.", children: [
              SK("Stock count variance", "stock-count-variance", "Compares the count to the system, applies tolerances and lists what to recount.", "about 4 hours a month", "Unit-of-measure mismatches, such as boxes against units. Put the conversions in the reference file.",
                "Review Saturday's stock count for the Hamilton site.", ["count-tolerances.md", "Recount over 2% or $1,000"], ["variance_by_sku.py", "1,240 SKUs compared"], "recount-list.xlsx", "Net variance is <strong>-$6,800</strong>. 12 SKUs need a recount, and 3 look like unit-of-measure errors."),
              SK("PO and invoice mismatch triage", "po-invoice-triage", "Sorts invoices that fail the three-way match by likely cause and drafts the next step.", "about 6 hours a month", "Approving everything inside tolerance unseen. Keep a person checking a sample.",
                "Triage this week's match exceptions.", ["tolerances.md", "Price within 2%, quantity exact"], ["three_way_match.py", "37 exceptions"], "supplier-query.md", "<strong>37 exceptions</strong>: 21 short receipts, 9 price changes and 7 missing POs. I've drafted 9 supplier queries.")
            ] }
          ]
        }
      }
    },
    {
      layout: "screenDemo",
      title: "Skills in Claude",
      theme: "dark",
      notes: [
        "Press → four times. This is the screen people will see when they go looking for their skills, so walk it slowly.",
        "Point out the four kinds: your own, ones a colleague shared (off until you turn them on), ones the organisation provides (installed from the directory), and Anthropic's built-in skills for Excel, Word, PowerPoint and PDF.",
        "If the Skills screen is missing or greyed out, Create and edit files is off under Settings → Capabilities, or an Owner has turned skills off under Organization settings → Plugins & skills.",
        "Recreation, not a recording. VERIFY before each delivery: the path (Customize › Skills, or Plugins in the newer layout), section names, the + menu labels and the Anthropic skills list. Shared with you and Organization skills are Team and Enterprise only."
      ],
      data: {
        eyebrow: "Where skills live",
        heading: "What you'll see <em>in Claude</em>.",
        lede: "Every skill you can use is listed in one place, with a switch to turn each one on or off.",
        stages: [
          { label: "Find it", caption: "<b>Customize › Skills</b>, or <b>Plugins</b> in the newer layout." },
          { label: "Your skills", caption: "Ones you created or uploaded. Switch a skill off and Claude stops using it; it stays in the list." },
          { label: "Shared and organisation", caption: "Colleagues can share skills with you; they start switched off. Your organisation's are installed from its directory." },
          { label: "Add your own", caption: "<b>+ Create skill</b>: build one with Claude, or upload a skill folder as a ZIP." }
        ],
        takeaway: "If you can't see it here, <strong>Claude can't use it</strong>.",
        screen: { type: "screen", app: "web", title: "Claude · Customize",
          pane: { kind: "form", navTitle: "Customize", nav: [{ k: "sk", label: "Skills", icon: "skills" }, { k: "conn", label: "Connectors", icon: "db" }, { k: "pl", label: "Plugins", icon: "app" }], navOn: "conn",
            crumb: "Customize › <b>Skills</b>",
            sections: [
              { rows: [
                { title: "Skills", sub: "Folders of instructions, scripts and templates Claude loads when a task needs them", control: "select", k: "add", value: "+ Create skill", pick: "Upload a skill", done: "+ Create skill", options: ["Create with Claude", "Write skill instructions", "Upload a skill"] }
              ] },
              { title: "Personal skills", rows: [
                { title: "intercompany-recs", sub: "Uploaded just now · Matches intercompany balances and lists differences", control: "toggle", k: "s6", on: true, rk: "upl", hidden: true },
                { title: "flux-commentary", sub: "Uploaded 3 Dec · Variance commentary in house style", control: "toggle", k: "s1", on: true },
                { title: "bank-rec-exceptions", sub: "Uploaded 10 Dec · Explains unmatched bank lines", control: "toggle", k: "s2" }
              ] },
              { title: "Shared with you", rows: [
                { title: "board-pack-style", sub: "From James Liu · Formats board papers to the template", control: "toggle", k: "s3" }
              ] },
              { title: "Organization skills", rows: [
                { title: "AP coding rules", sub: "From Kōwhai finance · Codes supplier bills to the chart of accounts", control: "button", k: "s4", label: "Install", done: "Installed" }
              ] },
              { title: "Anthropic", rows: [
                { title: "Excel · Word · PowerPoint · PDF", sub: "Built in: create and edit these files", control: "toggle", k: "s5", on: true }
              ] }
            ] },
          steps: [
            { stage: 1, nav: "sk", dur: 0.9 },
            { stage: 2, hi: "s2", toggleOn: "s2", wait: 0.6 },
            { stage: 3, hi: "s3", toggleOn: "s3", dur: 0.7 },
            { stage: 3, hi: [], press: "s4", wait: 0.6 },
            { stage: 4, open: "add", dur: 1.1 },
            { stage: 4, press: "add", dur: 0.5 },
            { stage: 4, show: "upl", wait: 0.8 }
          ] }
      }
    },
    {
      layout: "steps",
      title: "Writing a skill",
      theme: "light",
      notes: "Demo the skill-creator: describe the task in plain language and let Claude draft the SKILL.md, then edit it. Testing is not optional: run it on real inputs and check the description triggers.",
      data: {
        eyebrow: "How to write one",
        heading: "Five steps to a skill <em>that works</em>.",
        steps: [
          { title: "Pick the task", body: "Repeatable, rule-based, worth an hour a month.", icon: "spark" },
          { title: "Describe the trigger", body: "What it does and when to use it, in two lines.", icon: "search" },
          { title: "Write the steps", body: "Use the skill-creator to draft, then edit.", icon: "skills" },
          { title: "Add checks", body: "What must be true before it's handed over.", icon: "check" },
          { title: "Test it", body: "Two real inputs. Does it trigger? Is it right?", icon: "shield" }
        ],
        takeaway: "If a new graduate couldn't follow it, <strong>neither will Claude</strong>."
      }
    },
    {
      layout: "exercise",
      title: "W4 Write your own skill",
      theme: "dark",
      notes: [
        "Individual for 40 minutes, then pairs for 20 to swap and test.",
        "The partner test is the important part: a skill that only triggers for its author has a weak description.",
        "Keep these skills: W5 packages them into plugins tomorrow."
      ],
      data: {
        eyebrow: "Workshop 4",
        heading: "Write your own skill.",
        format: "Individual, then pairs",
        minutes: 60,
        output: "a saved, tested skill",
        steps: [
          "Pick a repeatable task from your own work.",
          "Draft the skill with the skill-creator, starting from the blank template.",
          "Test it on two sample inputs and fix what goes wrong.",
          "Swap with a partner: ask for the task without naming the skill. Did it trigger?"
        ],
        success: ["The skill triggers for your partner", "Output passes your own checks", "One-line test record written"],
        materials: ["Worked example: flux-commentary", "Blank skill template", "Kōwhai sample data"]
      }
    },
    {
      layout: "check",
      title: "Day 1 check",
      theme: "light",
      notes: [
        "Day 1 close. One scenario at a time: let the room vote, press → for the answer, → again for the next. Then ask each person for one thing they'll try before tomorrow.",
        "Questions map to: 1 skill descriptions, 2 connector permissions, 3 and 4 where context lives, 5 memory and client separation.",
        "VERIFY the Project memory setting referred to in question 5 before each delivery."
      ],
      data: {
        eyebrow: "End of day 1",
        heading: "Five situations from <em>today's material</em>.",
        oneAtATime: true,
        questions: [
          {
            q: "You wrote a skill for bank reconciliation exceptions. You ask “can you sort out the bank rec issues for March?” and Claude does the task without using the skill. What's the most likely fix?",
            options: ["Rename the skill's folder", "Rewrite the description to say what it does and when to use it, in the words people actually use", "Paste the skill into the prompt each time", "Add more steps to the skill"],
            answer: 1,
            why: "Claude only sees the name and description until it decides to use a skill. If the description doesn't match how people ask, the skill never loads."
          },
          {
            q: "Your accounts payable agent connects to the ERP through an MCP server. A colleague suggests signing in with the system administrator account “so it never hits a permissions error”. What do you say?",
            options: ["Fine, as long as it's only for testing", "Use your own login so it sees what you see", "Use a dedicated role that can only read AP and draft bills", "Use admin, but add a hook to block deletes"],
            answer: 2,
            why: "The server acts as whichever role signs in. Give each agent the least access its job needs, and test with that role from the start."
          },
          {
            q: "You look after month-end for two companies. Each has its own year end, materiality and board-pack style. Where should that information live?",
            options: ["In your personal preferences", "In memory, so Claude picks it up", "In one skill that covers both companies", "In a separate Project for each company"],
            answer: 3,
            why: "Facts about one company are Project context. Separate Projects keep each one's instructions, files and memory apart."
          },
          {
            q: "Every month you follow the same nine steps to prepare accrual journals, for every entity you look after. You keep pasting the steps into chats. What should you do?",
            options: ["Turn the steps into a skill", "Copy the steps into each entity's Project instructions", "Ask Claude to remember the steps", "Keep pasting them: it works"],
            answer: 0,
            why: "A procedure you repeat across entities is a skill. Each Project supplies the entity's facts; the skill supplies the method. Memory isn't a reliable place for a procedure."
          },
          {
            q: "Drafting in your Hamilton site's Project, Claude mentions a supplier pricing detail that you only ever discussed in the Auckland entity's work. What's the most likely cause, and the fix?",
            options: ["It made it up: retry the answer", "Memory carried across: keep each Project's memory separate from your account memory, and review what's saved", "The connector is leaking data between Projects", "Nothing to fix: that's how memory is meant to work"],
            answer: 1,
            why: "Memory can carry between chats unless a Project is set to keep its memory separate. For sensitive work, separate the Projects, follow your organisation's AI policy, and review memory regularly."
          }
        ]
      }
    }

  ]
});
