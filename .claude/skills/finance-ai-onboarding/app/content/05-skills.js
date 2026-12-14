/* M5 · Skills (105 min, includes W4 Write your own skill). Ends day 1. */
WORKSHOP.chapter({
  id: "skills",
  title: "Skills",
  short: "Skills",
  summary: "Packaged know-how Claude loads when it's relevant. <b>W4</b> Write your own skill.",
  duration: "105 min",
  lede: "How to teach Claude to do a task your way, every time.",
  openerNotes: "For an audit audience: a skill is a work programme. That analogy carries the whole chapter.",
  slides: [
    {
      layout: "statement",
      title: "A skill is a work programme",
      theme: "dark",
      notes: "Audit teams already write instructions precise enough for a first-year to follow. A skill is the same thing, written for Claude.",
      data: {
        eyebrow: "The idea",
        text: "A skill is a <em>work programme</em> that Claude reads and follows.",
        sub: "Written once. Used every time the task comes up, by everyone who has it."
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
      layout: "compare",
      title: "Prompt, Project, skill or plugin",
      theme: "light",
      notes: "The question participants ask most: where should this instruction live? Use this grid. Rule of thumb: if you've typed it three times, make it a skill.",
      data: {
        eyebrow: "Where should it live?",
        heading: "Four places to put instructions. <em>Pick the right one.</em>",
        columns: [
          { tier: "Once", title: "Prompt" },
          { tier: "One engagement", title: "Project instructions" },
          { tier: "One task, anywhere", title: "Skill" },
          { tier: "A team's toolkit", title: "Plugin" }
        ],
        groups: [
          { label: "Scope", rows: [
            { label: "Applies to", cells: [{ t: "This message" }, { t: "Chats in this Project" }, { t: "Any chat where the task comes up" }, { t: "Everyone who installs it" }] },
            { label: "Best for", cells: [{ t: "One-off requests" }, { t: "Client context and style" }, { t: "A repeatable procedure" }, { t: "Skills, connectors and commands together" }] }
          ] },
          { label: "Effort", rows: [
            { label: "Set-up", cells: [{ t: "None", m: 1 }, { t: "Minutes", m: 2 }, { t: "An hour", m: 3 }, { t: "Half a day", m: 4 }] },
            { label: "Reuse", cells: [{ t: "None", m: 1 }, { t: "Within the Project", m: 2 }, { t: "High", m: 4 }, { t: "Highest", m: 5 }] }
          ] }
        ],
        takeaway: "Typed it three times? <strong>Make it a skill.</strong>"
      }
    },
    {
      layout: "cards",
      title: "Finance skills worth building",
      theme: "dark",
      notes: "Ask the room which of these they've done by hand in the last month. Those are their W4 candidates.",
      data: {
        eyebrow: "Ideas",
        heading: "Skills that <em>pay back</em> in a finance team.",
        columns: 3,
        cards: [
          { icon: "doc", title: "Flux commentary", body: "Variance explanations in board-pack style, tied to the TB." },
          { icon: "clock", title: "Accrual calculation", body: "From timesheets, contracts or POs, with working attached." },
          { icon: "search", title: "Reconciliation triage", body: "Sort unreconciled items by likely cause and next step." },
          { icon: "spark", title: "Board-pack formatting", body: "House style, numbering and tables, every month." },
          { icon: "check", title: "Audit sampling", body: "Select and document a sample to the methodology." },
          { icon: "shield", title: "Policy Q&A", body: "Answer from the policy, cite the clause, flag exceptions." }
        ]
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
          "Pick a repeatable task from your own audit or BA work.",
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
      notes: "Day 1 close. Reveal answers with →, then ask for one thing each person will try before tomorrow.",
      data: {
        eyebrow: "End of day 1",
        heading: "What stuck today?",
        questions: [
          { q: "What does Claude read first to decide whether to use a skill?", options: ["The whole SKILL.md", "The name and description", "The scripts folder"], answer: 1, why: "Only the description is always loaded. Make it specific." },
          { q: "An MCP server connects to NetSuite. Whose permissions does it use?", options: ["The administrator's", "The role you signed in with", "Claude's own"], answer: 1, why: "It acts as the role you connected with. Make that role least-privilege." },
          { q: "Where should a client's year end and house style live?", options: ["In every prompt", "In Project instructions", "In a plugin"], answer: 1, why: "Standing context for one engagement belongs in the Project." }
        ]
      }
    }
  ]
});
