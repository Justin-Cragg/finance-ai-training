/* M7 · Scheduled tasks and automation (80 min: about 30 min of content, then W5 Package, schedule and guard)
 * How to set up, test and look after a scheduled task in Claude. Based on Claude's help pages "Schedule recurring
 * tasks in Claude Cowork" and the Cowork scheduled tasks docs (December 2026). Labels, plan availability and
 * where tasks run change often: VERIFY before each delivery. */
(function () {
  const SIDE = [{ k: "new", label: "New task", icon: "spark" }, { k: "chats", label: "Chats", icon: "llm" }, { k: "proj", label: "Projects", icon: "knowledge" },
    { k: "sch", label: "Scheduled", icon: "clock" }, { k: "plug", label: "Plugins", icon: "app" }];
  const FREQ = ["Hourly", "Daily", "Weekly", "On weekdays", "Manually"];

WORKSHOP.chapter({
  id: "automation",
  title: "Scheduled tasks and automation",
  short: "Automation",
  summary: "Set up, test and look after tasks that run on a schedule: where they run, who approves what when nobody's there, and how to write a prompt for a fresh start. <b>W5</b> Package, schedule and guard.",
  duration: "80 min",
  lede: "From an assistant you ask, to work that's ready when you arrive.",
  openerNotes: [
    "By the end of this module everyone should be able to set up a scheduled task in Claude, test it, and know why a run might stall or do nothing.",
    "Three ideas carry the module: where a task runs (cloud or your computer), who approves actions when nobody is there, and that every run starts fresh, so the prompt has to carry everything.",
    "VERIFY before each delivery against Claude's help page “Schedule recurring tasks in Claude Cowork”: labels, frequencies, approval modes and plan availability change often. Scheduled tasks need a paid plan; on Team and Enterprise an owner must turn them on."
  ],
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
      layout: "screenDemo",
      title: "Where scheduled tasks live",
      theme: "dark",
      notes: [
        "Press → three times. Stage 1 is the Scheduled page: every task with its frequency, next run and last result. Stage 2 opens one task's past runs. Stage 3 shows the controls.",
        "Point out the run that is waiting: that's the approvals slide coming up.",
        "Get there from Scheduled in the left sidebar (or under Explore), or claude.ai/scheduled-task. Recreation with Kōwhai sample data. VERIFY the page layout and labels."
      ],
      data: {
        eyebrow: "The Scheduled page",
        heading: "Every task, <em>and every run</em>, in one place.",
        lede: "Each run is its own session, so you can open it and see exactly what Claude did, like any other task.",
        stages: [
          { label: "Your tasks", caption: "<b>Scheduled</b> in the left sidebar lists each task, how often it runs, and how the last run went." },
          { label: "Past runs", caption: "Open a task to see its runs. Click one to read the session: what it used, what it produced, what it's waiting for." },
          { label: "Controls", caption: "<b>Run now</b> to test it, <b>Pause</b> when you don't need it, <b>Edit</b> to change the prompt, frequency or approval mode." }
        ],
        takeaway: "If you never open the runs, <strong>you don't know what it did</strong>.",
        screen: { type: "screen", app: "web", title: "Claude · Scheduled",
          pane: { kind: "form", nav: SIDE, navOn: "chats", crumb: "<b>Scheduled</b>",
            sections: [
              { title: "Scheduled tasks", sub: "4 tasks · runs in the cloud unless a task needs this computer", rows: [
                { title: "AP ageing check", sub: "On weekdays · next run tomorrow 7:00 am · last run ✓ done", control: "button", k: "run", label: "Run now", done: "Running", rk: "t1" },
                { title: "Bank reconciliation exceptions", sub: "Daily · next run 6:30 am · last run ✓ done", control: "tag", value: "Cloud" },
                { title: "Flash report for the CFO", sub: "Weekly · Friday 4:00 pm · last run waiting for you", control: "select", k: "fl", value: "Active", done: "Paused", rk: "t3" },
                { title: "Contractor accruals draft", sub: "Manually · uses the Accruals folder", control: "tag", value: "This computer" }
              ] },
              { title: "AP ageing check · past runs", k: "runs", hidden: true, rows: [
                { title: "Today 7:00 am", sub: "48 bills over 60 days, $154k · saved AP ageing – 16 Dec.xlsx", control: "tag", value: "Done" },
                { title: "Yesterday 7:00 am", sub: "Waited 2 hours for approval to draft supplier emails", control: "tag", value: "Waited", rk: "r2" },
                { title: "Monday 7:00 am", sub: "ERP unavailable · stopped and said so", control: "tag", value: "Stopped" }
              ] }
            ] },
          steps: [
            { stage: 1, nav: "sch", dur: 0.6 },
            { stage: 1, hi: "t1", wait: 0.6 },
            { stage: 2, hi: [], show: "runs", dur: 0.8 },
            { stage: 2, hi: "r2", wait: 0.8 },
            { stage: 3, hi: [], press: "run", dur: 0.6 },
            { stage: 3, open: "fl", dur: 0.2 },
            { stage: 3, press: "fl", wait: 0.8 }
          ] }
      }
    },
    {
      layout: "screenDemo",
      title: "Set one up by asking Claude",
      theme: "dark",
      notes: [
        "Press → three times. The quickest way: say what you want and how often, in any conversation. Claude asks what it needs, then shows the task for you to check before you press Schedule.",
        "Stress stage 3: read the instructions Claude wrote. They're what every future run will follow, word for word.",
        "Tasks Claude creates for you start in Auto approval mode if your organisation allows it, so their runs use tools without asking. Edit the task to switch it to Manual.",
        "In Cowork's older layout: Scheduled › New task › Create with Claude. Recreation with Kōwhai sample data. VERIFY the flow and labels."
      ],
      data: {
        eyebrow: "Two ways to set one up · 1",
        heading: "Say what, and <em>how often</em>.",
        lede: "Describe the task and its timing in a conversation. Claude asks what it needs, then shows you the task before anything is scheduled.",
        stages: [
          { label: "Describe it", caption: "What to do, where the data is, and a specific time: “every weekday at 7am”." },
          { label: "Answer its questions", caption: "Claude asks about anything that's unclear, such as where the output should go." },
          { label: "Check, then Schedule", caption: "Read the name, schedule and instructions. Every run follows those instructions, so fix them now." }
        ],
        takeaway: "The instructions it writes <strong>are the task</strong>. Read them.",
        screen: { type: "screen", app: "cowork", title: "Claude · Cowork", crumb: "Cowork", chatTitle: "AP ageing schedule",
          steps: [
            { stage: 1, user: "Every weekday at 7am, check AP ageing in the ERP and list bills more than 60 days overdue, with a suggested action for each." },
            { stage: 2, say: "Happy to set that up. Two questions:", list: ["Where should the list go? <b>A file in the AP folder</b> · this chat · an email to you", "Include bills on hold? <b>No</b> · Yes"] },
            { stage: 2, user: "Save a file in the AP folder, and leave out bills on hold." },
            { stage: 3, say: "Here's the task. Check the instructions: every run will follow them.", list: ["<b>Name:</b> AP ageing check", "<b>Schedule:</b> On weekdays at 7:00 am", "<b>Instructions:</b> Run the AP ageing saved search in the ERP. List bills over 60 days past due, excluding bills on hold, with supplier, amount, days overdue and a suggested action. Save as AP ageing – [date].xlsx in the AP folder."] },
            { stage: 3, approve: "Schedule this task?", sub: "On weekdays at 7:00 am · Auto approval mode", buttons: ["Edit", "Schedule"], pick: 1, done: "Scheduled", dur: 1.4 }
          ] }
      }
    },
    {
      layout: "screenDemo",
      title: "Set one up manually",
      theme: "dark",
      notes: [
        "Press → five times, one field at a time. This is the form people will use most once they're confident, and the one to use in W5.",
        "Approval mode: Manual asks before Claude acts, which suits a task you'll watch; Auto lets runs use tools without asking. The next slides cover what that means when nobody is there.",
        "Frequency options are hourly, daily, weekly, on weekdays, or manually (run only when you press Run now). Put the exact time in the prompt or set it on the task. VERIFY how the time is set on the group's version.",
        "Choosing a folder turns on Require this computer: the task then runs only while the computer is awake and Claude Desktop is open. If the option isn't there, an admin needs to turn on Computer access.",
        "Path: Scheduled › New task › Set up manually (or claude.ai/scheduled-task). Recreation. VERIFY labels before each delivery."
      ],
      data: {
        eyebrow: "Two ways to set one up · 2",
        heading: "Six fields. <em>Then Save.</em>",
        lede: "<b>Scheduled › New task › Set up manually</b>.",
        stages: [
          { label: "Name and prompt", caption: "The prompt is the whole brief: each run knows only this." },
          { label: "Approval mode", caption: "<b>Manual</b> asks first. <b>Auto</b> uses tools without asking." },
          { label: "Frequency and model", caption: "Hourly, daily, weekly, weekdays or manually." },
          { label: "Folder (optional)", caption: "Turns on <b>Require this computer</b>: awake and Claude open." },
          { label: "Save", caption: "Then press <b>Run now</b> before you trust it." }
        ],
        takeaway: "Set it up once. <strong>Test it with Run now.</strong>",
        screen: { type: "screen", app: "web", title: "Claude · Scheduled",
          pane: { kind: "form", nav: SIDE, navOn: "sch", crumb: "Scheduled › New task › <b>Set up manually</b>",
            sections: [
              { title: "Create scheduled task", rows: [
                { title: "Task name", control: "input", k: "nm", value: "Bank reconciliation exceptions" },
                { title: "Prompt", control: "textarea", k: "pr", value: "Use the bank-rec-triage skill on yesterday's bank lines for the Kōwhai main account. Save the exceptions to Bank/Exceptions – [date].xlsx. If the bank file is missing, say so and stop." },
                { title: "Approval mode", control: "select", k: "ap", value: "Auto", done: "Manual", options: ["Manual", "Auto"] },
                { title: "Frequency", control: "select", k: "fq", value: "Daily", done: "On weekdays", options: FREQ },
                { title: "Model", sub: "Optional", control: "select", k: "md", value: "Default", done: "Sonnet" },
                { title: "Folder", sub: "Optional · where Claude can read and save files", control: "button", k: "fo", label: "Choose folder", done: "Finance/Bank" },
                { title: "Require this computer", sub: "Runs only while this computer is awake and Claude Desktop is open", control: "toggle", k: "rq", on: true, rk: "rqr", hidden: true },
                { title: "", control: "button", k: "sv", label: "Save", done: "Saved" }
              ] }
            ] },
          steps: [
            { stage: 1, type: "nm" },
            { stage: 1, type: "pr", wait: 0.4 },
            { stage: 2, open: "ap", dur: 1 },
            { stage: 2, press: "ap", wait: 0.4 },
            { stage: 3, open: "fq", dur: 1.1 },
            { stage: 3, press: "fq", dur: 0.5 },
            { stage: 3, press: "md", wait: 0.4 },
            { stage: 4, press: "fo", dur: 0.6 },
            { stage: 4, show: "rqr", hi: "rq", wait: 0.6 },
            { stage: 5, hi: [], press: "sv", wait: 0.8 }
          ] }
      }
    },
    {
      layout: "compare",
      title: "Where it runs",
      theme: "light",
      notes: [
        "The question people get wrong most: will it run if my laptop is shut? In the cloud, yes. If it uses a folder on your computer, no.",
        "Claude Desktop can move a saved task to the cloud automatically while the app is open, or use the task's menu > Move to cloud. Tasks that use a folder, or run more than once an hour, stay on your computer.",
        "On Team and Enterprise, if tasks don't move to the cloud, an admin should check Scheduled tasks plus Chat and Cowork unified or Cowork in the cloud are on.",
        "VERIFY before each delivery against the Cowork scheduled tasks docs: this behaviour changed during 2026."
      ],
      data: {
        eyebrow: "Cloud or your computer",
        heading: "Laptop shut? <em>Depends where it runs.</em>",
        columns: [
          { tier: "Most tasks", title: "In the cloud", logos: ["claude"] },
          { tier: "Tasks that use a folder", title: "On your computer", logos: ["claude"] }
        ],
        groups: [
          { label: "When it runs", rows: [
            { label: "Laptop asleep or Claude closed", cells: [{ t: "Still runs on time" }, { t: "Doesn't run until it's awake and open" }] },
            { label: "Set by", cells: [{ t: "No folder chosen" }, { t: "A folder chosen: Require this computer" }] }
          ] },
          { label: "What it can use", rows: [
            { label: "Connectors, skills and plugins", cells: [{ t: "Yes" }, { t: "Yes" }] },
            { label: "Files", cells: [{ t: "Files saved to your Claude account" }, { t: "The folder you chose on your computer" }] }
          ] },
          { label: "Good for", rows: [
            { label: "Typical task", cells: [{ t: "Morning AP ageing from the ERP" }, { t: "Tidying the close folder on your drive" }] }
          ] }
        ],
        takeaway: "Need it at 7am every day? <strong>Keep it in the cloud.</strong>"
      }
    },
    {
      layout: "split",
      title: "Nobody's there to approve",
      theme: "dark",
      notes: [
        "The core nuance of scheduling. In a normal chat you're there to press Allow. At 7am, you're not.",
        "Approval modes: Manual asks before acting; Auto uses tools without asking; some tasks can run in Skip all approvals, which doesn't pause for most actions and nothing checks them automatically. Claude still asks before a connector tool set to Always ask.",
        "A connector tool set to Always ask, or one your organisation requires approval for, makes the run wait for you or finish without that tool. You can't pre-approve an organisation-required approval for all scheduled runs. Tools a connector marks as needing a person are skipped.",
        "Claude's own guidance: don't schedule tasks that touch sensitive files, send messages on your behalf, or make purchases. VERIFY mode names before each delivery."
      ],
      data: {
        eyebrow: "Approvals",
        heading: "At 7am, <em>nobody's there to press Allow</em>.",
        left: { title: "What the run does", tone: "keep", items: ["<b>Auto</b>: uses allowed tools without asking", "<b>Manual</b>: asks before acting, so an unattended run waits", "Tool set to <b>Always ask</b>: the run waits for you, or finishes without it", "Approval your organisation requires: can't be pre-approved for scheduled runs", "Tool marked as needing a person: skipped"] },
        right: { title: "So schedule", tone: "fade", items: ["Reading, checking and drafting: yes", "Saving files for review: yes", "Sending email or messages for you: no", "Posting journals or paying: no", "Sensitive files: no"] },
        takeaway: "Schedule work that <strong>prepares</strong>. Keep work that <strong>commits</strong> for a person."
      }
    },
    {
      layout: "screenDemo",
      title: "A run that waited",
      theme: "dark",
      notes: [
        "Press → three times. This is yesterday's run from the Scheduled page: the read tools ran on their own; the email tool is set to Always ask, so the run stopped and waited.",
        "When you arrive you choose: allow it, or deny and let the run finish without it. Usually the right fix is to change the task so it doesn't need the approval: save a draft instead of sending.",
        "Recreation with Kōwhai sample data. VERIFY how a waiting run appears."
      ],
      data: {
        eyebrow: "Approvals in practice",
        heading: "What you find <em>when you arrive</em>.",
        lede: "The ERP lookup ran on its own. Drafting supplier emails is set to Always ask, so the run stopped and waited.",
        stages: [
          { label: "The run starts", caption: "At 7:00 the task starts a fresh session and works through its prompt." },
          { label: "It hits Always ask", caption: "The email tool needs your approval, so the run waits. Nobody is there." },
          { label: "You decide at 9:00", caption: "Allow it, or deny and let it finish without. Better: change the task to save drafts instead." }
        ],
        takeaway: "If a task keeps waiting, <strong>change the task</strong>, not the permission.",
        screen: { type: "screen", app: "cowork", title: "Claude · Cowork", crumb: "Scheduled", chatTitle: "AP ageing check · Tuesday 7:00 am",
          steps: [
            { stage: 1, divider: "Scheduled run · started 7:00 am" },
            { stage: 1, tool: "ERP · run_saved_search", kind: "connector", sub: "Always allow", result: "48 bills over 60 days" },
            { stage: 1, tool: "ap-ageing", kind: "skill", sub: "Suggested actions" },
            { stage: 2, say: "Five suppliers have bills over 90 days. Drafting a reminder email to each." },
            { stage: 2, approve: "Claude wants to use <b>create_draft</b> from Outlook", sub: "Always ask · waiting since 7:02 am", buttons: ["Deny", "Allow"], pick: 1, done: "Allowed at 9:04 am", hold: true, dur: 1 },
            { stage: 3, decide: true, tool: "Outlook · create_draft", kind: "connector", sub: "Approved by you", result: "5 drafts" },
            { stage: 3, say: "Done. Five drafts are in your Outlook drafts folder, and the list is saved as <b>AP ageing – 15 Dec.xlsx</b>." }
          ] }
      }
    },
    {
      layout: "briefCompare",
      title: "Write the prompt for a fresh start",
      theme: "light",
      notes: [
        "Press → to show the weak prompt and its run, then the strong one, then each part.",
        "The point: each run starts fresh. It doesn't remember yesterday's run or the chat where you set it up, and nobody is there to answer a question. So the prompt has to say where the data is, how to do the work, what to produce, where to put it, and what to do when something's wrong.",
        "In Manual mode a run can only fetch a web page whose address is in the prompt or comes from a search, so put addresses in. VERIFY."
      ],
      data: {
        eyebrow: "Every run starts fresh",
        heading: "Write it for <em>someone who wasn't there</em>.",
        weak: {
          label: "Weak scheduled prompt",
          prompt: "Check AP ageing every morning and let me know what's overdue.",
          output: "I don't have an AP ageing report to check. Could you upload it, or tell me which system to use and what counts as overdue?",
          verdict: "A question at 7am that nobody answers. The run produced nothing, every day."
        },
        strong: {
          label: "Strong scheduled prompt",
          segments: [
            { part: "source", text: "Using the ERP connector, run the AP ageing saved search as at today." },
            { part: "method", text: "Follow the ap-ageing skill: bills over 60 days past due, excluding bills on hold." },
            { part: "output", text: "Make a table of supplier, bill, amount, days overdue and a suggested action, with a total." },
            { part: "where", text: "Save it as AP ageing – [date].xlsx in the AP folder." },
            { part: "gaps", text: "If the ERP is unavailable or returns nothing, say so in one line and stop. Don't estimate." },
            { part: "limits", text: "Read only: don't email suppliers or change any record." }
          ],
          outputList: ["<b>48 bills over 60 days: $154k.</b> Saved AP ageing – 16 Dec.xlsx.", "<b>Tūī Freight $31k, 94 days</b>: disputed rate. Chase the AP officer.", "<b>Harbour Packaging $18k, 71 days</b>: no PO match. Check receipt.", "3 bills on hold left out, as instructed."],
          verdict: "Runs the same way every day, produces something you can use, and stops cleanly when it can't."
        },
        parts: [
          { id: "source", label: "Source", why: "Names the system and the report. A fresh run has no idea where “AP ageing” lives." },
          { id: "method", label: "Method", why: "Points to the skill, so the rules are the same every run and you change them in one place." },
          { id: "output", label: "Output", why: "A fixed shape you can compare day to day." },
          { id: "where", label: "Where it goes", why: "A file name and folder, so you know where to look and nothing is lost in a session." },
          { id: "gaps", label: "When it can't", why: "Nobody is there to answer a question. Telling it to stop and say so beats a guess." },
          { id: "limits", label: "Limits", why: "What it must not do, unattended. Pair it with connector permissions, don't rely on it alone." }
        ],
        partsHint: "Press → to see what each part does for an unattended run."
      }
    },
    {
      layout: "steps",
      title: "Look after it",
      theme: "dark",
      notes: [
        "Press → for each habit. Scheduled tasks fail quietly: an ERP change, a renamed folder, a new approval rule. These habits catch that.",
        "Deleting a task may also remove the sessions it started, so save any results you need first. VERIFY."
      ],
      data: {
        eyebrow: "After you press Save",
        heading: "Test it, watch it, <em>then trust it</em>.",
        steps: [
          { title: "Run now", body: "Test it straight away, not at 7am tomorrow. Read the whole session.", icon: "check" },
          { title: "Check three runs", body: "Open the first three runs. Same shape, sensible results, nothing waiting?", icon: "search" },
          { title: "Fix the prompt", body: "If a run guessed, asked or waited, the fix is almost always in the prompt or a permission.", icon: "doc" },
          { title: "Pause, don't delete", body: "Year end, a system change or leave: pause it, then resume.", icon: "clock" },
          { title: "Save before deleting", body: "Deleting a task may remove its run sessions. Keep what you need first.", icon: "shield" }
        ],
        takeaway: "A schedule makes a skill <strong>dependable</strong> only if someone reads the runs."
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
        "Individual. Starts from the W4 skill. The scheduling steps use the manual form from this module.",
        "Hooks use the two fill-in templates (log an action; block over a threshold). Nobody writes code from scratch.",
        "Check each person's prompt against the fresh-start parts before they save: source, method, output, where it goes, when it can't, limits.",
        "Final step: install a partner's plugin. If it doesn't work for them, it isn't finished."
      ],
      data: {
        eyebrow: "Workshop 5",
        heading: "Package, schedule and guard.",
        format: "Individual",
        minutes: 50,
        output: "a plugin, a scheduled task and one reviewed run",
        steps: [
          "Bundle your W4 skill and one connector into a plugin with the starter, with one slash command.",
          "Scheduled › New task › Set up manually: write the prompt with all six fresh-start parts.",
          "Choose Manual approval and On weekdays, then Save.",
          "Press Run now and read the whole session. Fix the prompt and run it again.",
          "Add a hook from a template, then install a partner's plugin and run it."
        ],
        success: ["Your test run produced the output, in the right place", "The run didn't wait or guess", "Your plugin runs for a partner"],
        materials: ["Plugin starter", "Two hook templates", "Your W4 skill", "Fresh-start prompt checklist"]
      }
    },
    {
      layout: "check",
      title: "Scheduling check",
      theme: "light",
      notes: [
        "One scenario at a time: vote, then → for the answer.",
        "Questions map to: 1 where it runs, 2 approvals, 3 fresh start, 4 looking after it."
      ],
      data: {
        eyebrow: "Check your understanding",
        heading: "Four scheduled tasks <em>that went wrong</em>.",
        oneAtATime: true,
        questions: [
          {
            q: "Your daily bank exceptions task didn't run on Monday or Tuesday. You'd been working from home on your personal laptop; your work laptop was shut in the office. The task saves to Finance/Bank on the work laptop. Why didn't it run?",
            options: ["Scheduled tasks don't run on Mondays", "It uses a folder on that computer, so it runs only while that computer is awake and Claude is open", "The bank connector signed out", "Daily tasks skip runs when you're away"],
            answer: 1,
            why: "Choosing a folder turns on Require this computer. Save to files in your Claude account instead, or keep the computer on, if it must run on time."
          },
          {
            q: "Your weekly flash report runs at 4pm Friday. For three weeks the CFO hasn't received it, though the runs show “waiting”. What's the most likely cause and fix?",
            options: ["The model is too slow: choose a bigger one", "Sending the email is set to Always ask, so each run waits. Change the task to save a draft for you to send", "Set every tool to Always allow so it never waits", "Move the run to 7am when you're online"],
            answer: 1,
            why: "Unattended runs can't get approval. Rather than loosening the permission, change the task so the step that needs a person is left for a person."
          },
          {
            q: "You set up an accruals task by chatting with Claude, explaining the cut-off rules in detail. The scheduled runs ignore those rules. Why?",
            options: ["Scheduled tasks use a cheaper model", "Each run starts fresh: it only knows the task's instructions, not the conversation you had while setting it up", "Memory is off for scheduled tasks", "The rules need to be in Project instructions"],
            answer: 1,
            why: "Read the instructions Claude wrote before you press Schedule. Anything the run needs, such as cut-off rules, goes in the instructions or a skill they name."
          },
          {
            q: "At year end you want to stop the daily AP ageing task for two weeks while the ERP is locked. A colleague suggests deleting it and recreating it later. What do you do?",
            options: ["Delete it: it's quick to recreate", "Pause it, then resume it after year end", "Leave it running: it'll just fail", "Change the frequency to Manually"],
            answer: 1,
            why: "Pausing keeps the task and its history. Deleting may also remove the run sessions, and a recreated task may not match the one you'd tested."
          }
        ]
      }
    }
  ]
});
})();
