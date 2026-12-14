/* M7 · Scheduled tasks and automation (20 min, then W5 Package, schedule and guard)
 * Feature availability differs by surface (Cowork, Claude Code, apps). VERIFY before each delivery. */
WORKSHOP.chapter({
  id: "automation",
  title: "Scheduled tasks and automation",
  short: "Automation",
  summary: "Put the plugin to work: tasks that run on a schedule, with hooks and subagents guarding them. <b>W5</b> Package, schedule and guard.",
  duration: "80 min",
  lede: "From an assistant you ask, to work that runs on time, inside your controls.",
  openerNotes: "M6 covered what commands, subagents and hooks are. This module puts them to work: when work runs on its own, what it saves, and W5, where each person builds a plugin, schedules it and guards it with a hook.",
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
