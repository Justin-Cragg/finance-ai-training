/* M7 · Scheduled tasks, hooks and subagents (35 min, then W5 Package, schedule and guard)
 * Feature availability differs by surface (Cowork, Claude Code, apps). VERIFY before each delivery. */
WORKSHOP.chapter({
  id: "automation",
  title: "Scheduled tasks, hooks and subagents",
  short: "Automation",
  summary: "Work that runs on its own, rules that always apply, and specialists that check each other. <b>W5</b> Package, schedule and guard.",
  duration: "95 min",
  lede: "From an assistant you ask, to work that runs on time, inside your controls.",
  openerNotes: "Three ideas: when work runs (schedules), what must always happen (hooks), and who does what (subagents).",
  slides: [
    {
      layout: "timeline",
      title: "A week of an automated close",
      theme: "dark",
      notes: "Press → to step through the week. Every item is a scheduled task that a person reviews, not a black box. Illustrative.",
      data: {
        eyebrow: "Scheduled tasks",
        heading: "Work that's <em>ready when you arrive</em>.",
        eras: [
          { year: "Mon 7:00", title: "AP ageing", body: "Overdue bills over 60 days, with suggested actions, in the AP channel." },
          { year: "Daily 6:30", title: "Bank reconciliation", body: "Yesterday's lines matched; exceptions listed with likely causes." },
          { year: "Wed 9:00", title: "Accruals draft", body: "Contractor accruals from approved timesheets, as draft journals." },
          { year: "Fri 16:00", title: "Flash report", body: "Week-to-date revenue and margin, emailed to the CFO for review.", now: true }
        ]
      }
    },
    {
      layout: "steps",
      title: "Setting up a scheduled task",
      theme: "light",
      notes: "Demo in Cowork: describe the task, choose the time, choose where the output goes, then run it once now to test. VERIFY scheduling options on the participants' plan.",
      data: {
        eyebrow: "How to schedule",
        heading: "Four decisions, <em>then test it once</em>.",
        steps: [
          { title: "The task", body: "Ideally a skill or command that already works.", icon: "skills" },
          { title: "The timing", body: "Daily, weekly, or at month end.", icon: "clock" },
          { title: "The output", body: "A file, a message, or a draft for review.", icon: "doc" },
          { title: "The check", body: "Who reviews it, and how you know it ran.", icon: "check" }
        ],
        takeaway: "A schedule makes a skill <strong>dependable</strong>. Test it before you trust it."
      }
    },
    {
      layout: "sequence",
      title: "Hooks in action",
      theme: "dark",
      notes: [
        "Press → to play the sequence. Click any message for detail.",
        "Hooks are rules that run outside the model. The model can't talk its way past them, which is what makes them a control rather than a suggestion.",
        "Participants won't write hook code: W5 uses fill-in templates."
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
      title: "Subagents",
      theme: "light",
      notes: "Subagents map neatly onto segregation of duties. The reviewer has different instructions and sees only the output, not the preparer's reasoning, so it checks with fresh eyes.",
      data: {
        eyebrow: "Subagents",
        heading: "Maker and checker, <em>built in</em>.",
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
      layout: "drillChart",
      title: "Where automation pays",
      theme: "dark",
      notes: [
        "Click a bar to drill into it; click a task for which feature removes the effort. Esc or the breadcrumb goes back up.",
        "All hours are illustrative for a mid-sized finance team. Replace with the client's own baseline when reusing."
      ],
      data: {
        eyebrow: "Illustrative",
        heading: "Hours per month-end, and <em>what takes them away</em>.",
        suffix: " h",
        valueLabel: "Hours per close",
        totalLabel: "Total",
        rootLabel: "Month-end close",
        data: [
          { label: "Reconciliations", value: 46, highlight: true, children: [
            { label: "Bank", value: 18, detail: { body: "Daily scheduled matching leaves only exceptions.", points: ["Feature: scheduled task", "Remaining effort: reviewing exceptions"] } },
            { label: "Intercompany", value: 14, detail: { body: "A skill pairs balances and drafts eliminations.", points: ["Feature: skill + ERP connector"] } },
            { label: "Balance sheet", value: 14, detail: { body: "Preparer and reviewer subagents draft and check each rec.", points: ["Feature: subagents"] } }
          ] },
          { label: "Accruals and journals", value: 32, highlight: true, children: [
            { label: "Contractor accruals", value: 12, detail: { body: "From approved timesheets, as draft journals.", points: ["Feature: skill + schedule", "Control: approval hook"] } },
            { label: "Recurring journals", value: 10, detail: { body: "Prepared on schedule and posted after approval.", points: ["Feature: scheduled task + hook"] } },
            { label: "Adjustments", value: 10, detail: { body: "Still judgement-heavy; the agent drafts support only." } }
          ] },
          { label: "Variance commentary", value: 24, children: [
            { label: "Draft commentary", value: 16, detail: { body: "The flux-commentary skill drafts it in board-pack style.", points: ["Feature: skill"] } },
            { label: "Review and edit", value: 8, detail: { body: "Stays with people. Faster because the draft is consistent." } }
          ] },
          { label: "Reporting pack", value: 18, children: [
            { label: "Build the pack", value: 12, detail: { body: "Assembled from approved numbers by a command.", points: ["Feature: plugin command"] } },
            { label: "Sign-off", value: 6, detail: { body: "Stays with people." } }
          ] }
        ],
        source: "Illustrative figures for training. Not a benchmark."
      }
    },
    {
      layout: "exercise",
      title: "W5 Package, schedule and guard",
      theme: "light",
      notes: [
        "Individual. Starts from the W4 skill.",
        "Hooks use the two fill-in templates (log an action; block over a threshold). Nobody writes code from scratch.",
        "Final step: install a partner's plugin. If it doesn't work for them, it isn't finished."
      ],
      data: {
        eyebrow: "Workshop 5",
        heading: "Package, schedule and guard.",
        format: "Individual",
        minutes: 60,
        output: "a plugin, a schedule and one test run",
        steps: [
          "Bundle your W4 skill and one connector into a plugin with the starter.",
          "Add one slash command that starts the task.",
          "Schedule it to run weekly, then run it once now.",
          "Add a hook from a template: log the action, or block over a threshold.",
          "Install a partner's plugin and run it."
        ],
        success: ["Your plugin installs and runs for a partner", "The scheduled task ran once", "The hook fired at least once"],
        materials: ["Plugin starter", "Two hook templates", "Your W4 skill"]
      }
    }
  ]
});
