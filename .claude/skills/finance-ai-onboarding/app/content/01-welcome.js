/* M1 · Welcome and how AI really works (75 min, includes W1 Prompting lab) */
WORKSHOP.chapter({
  id: "welcome",
  title: "How AI really works",
  short: "How AI works",
  summary: "What a model is, why it gets things wrong, and how to brief it well. <b>W1</b> Prompting lab.",
  duration: "75 min",
  opener: false,
  slides: [
    {
      layout: "hero",
      title: "Welcome",
      theme: "dark",
      notes: [
        "Welcome the cohort. Two days, one outcome: everyone leaves able to design, build and test a finance agent.",
        "Housekeeping: Wi-Fi, breaks, the shared Project link, and that every exercise uses the fictional sample company Kōwhai Components Ltd."
      ]
    },
    {
      layout: "presenters",
      title: "Who we are",
      theme: "light",
      notes: "Introduce the facilitators. Ask the room for one sentence each: their background (audit or BA) and one task they would hand to an assistant tomorrow. Note the answers; they seed the capstone use cases.",
      data: {
        eyebrow: "Who we are",
        heading: "We build AI that finance teams <em>actually use</em>.",
        whatWeDo: ["Agent design", "Claude and Copilot builds", "ERP integration", "Controls and assurance", "Training"]
      }
    },
    {
      layout: "agenda",
      title: "Two days",
      theme: "dark",
      notes: "Day 1 is understanding and the core Claude toolkit (M1 to M5). Day 2 is automation, Microsoft, design and controls, and the capstone build. Click any row to jump to it.",
      data: { eyebrow: "Two days", heading: "From how it works to building your own." }
    },
    {
      layout: "cards",
      title: "What you'll leave with",
      theme: "light",
      notes: "Frame the four outcomes. The capstone on day 2 is where all four come together.",
      data: {
        eyebrow: "Outcomes",
        heading: "What you'll leave with.",
        columns: 4,
        build: true,
        cards: [
          { icon: "llm", title: "Understand", body: "How models and agents work, and why they fail, using one shared mental model." },
          { icon: "tools", title: "Use", body: "Claude in depth: Projects, artifacts, connectors, skills, plugins, schedules and hooks." },
          { icon: "spark", title: "Build", body: "Your own skill, plugin and artifact, then a tested agent for a real finance use case." },
          { icon: "shield", title: "Govern", body: "The controls an auditor would ask for, designed in from the start." }
        ],
        takeaway: "No coding required. <strong>Precise thinking</strong> is the skill that matters."
      }
    },
    {
      layout: "statement",
      title: "The core skill",
      theme: "dark",
      notes: "Land the idea that audit and BA skills transfer directly: scoping, evidence, documenting a process, testing it. That is what building agents is.",
      data: {
        eyebrow: "The big idea",
        text: "You don't need to code to build with AI. You need to <em>describe the work precisely</em>.",
        sub: "Scoping, evidence, process documentation and testing: the skills you already use every day."
      }
    },
    {
      layout: "chatReplay",
      title: "What the model sees",
      theme: "dark",
      notes: [
        "Press → to replay the conversation one message at a time. Watch the context window on the right fill up.",
        "Point: the model sees the whole conversation, every file and every tool result, every time. It has no other memory. When the window fills, older detail falls away.",
        "Numbers are illustrative. VERIFY the current context window size for the plan participants will use."
      ],
      data: {
        eyebrow: "Under the hood",
        heading: "The model only knows <em>what's in the window</em>.",
        window: "Claude · Kōwhai month-end",
        messages: [
          { role: "user", text: "Here's the March trial balance and last year's board pack. Draft the variance commentary.", tokens: 18400 },
          { role: "tool", tool: "Read file", text: "TB_Mar.xlsx · 1,240 rows", result: "added to context", tokens: 26000 },
          { role: "assistant", text: "Revenue is up 12% on last March, driven by the Hollis contract. Freight costs rose 31%, mainly fuel surcharges. Should I apply your usual $50k materiality?", tokens: 900 },
          { role: "user", text: "Yes, and use the board pack's tone.", tokens: 40 },
          { role: "assistant", text: "Done. Seven lines are above materiality. Draft commentary follows in the board-pack format…", tokens: 3200 }
        ],
        side: {
          type: "context",
          title: "Context window",
          max: 200000,
          base: 6000,
          notes: [
            "Instructions, files, tool results and every message all count.",
            "Bigger isn't free: more context means slower, costlier answers.",
            "Start a fresh chat for a new task. Put standing context in a Project."
          ]
        }
      }
    },
    {
      layout: "split",
      title: "Strengths and failure modes",
      theme: "light",
      notes: [
        "Left: where models are reliably strong. Right: the failure modes every reviewer must know.",
        "Ask the room: which of these would an auditor catch first? (Usually the made-up figure.) Agents fix the arithmetic problem by calling tools instead of doing maths in their head."
      ],
      data: {
        eyebrow: "Know the material",
        heading: "Brilliant at language. <em>Unreliable without checks.</em>",
        left: { title: "Reliably strong", tone: "keep", items: ["Drafting commentary, memos and emails", "Summarising long documents and policies", "Reasoning over documents you provide", "Spotting patterns and anomalies in data you give it", "Turning rough notes into structure"] },
        right: { title: "Watch for", tone: "fade", items: ["Confident, made-up facts and figures", "Arithmetic done “in its head” rather than with a tool", "Knowledge that stops at its training date", "Agreeing with you too readily", "Quietly skipping steps in long tasks"] },
        takeaway: "Treat output like a junior's working paper: <strong>useful, and always reviewed</strong>."
      }
    },
    {
      layout: "steps",
      title: "Anatomy of a good prompt",
      theme: "dark",
      notes: "Walk the six parts with one example: “You are a group financial accountant (role). Kōwhai is a NZ manufacturer with a 31 March year end (context). Draft the variance commentary for March (task) as a table with one sentence per line (format), like last year's pack (example). Flag anything you're unsure about (check).”",
      data: {
        eyebrow: "Briefing the model",
        heading: "Brief it like a <em>new team member</em>.",
        steps: [
          { title: "Role", body: "Who should it act as?", icon: "user" },
          { title: "Context", body: "The business, the period, the audience.", icon: "knowledge" },
          { title: "Task", body: "One clear outcome, stated plainly.", icon: "spark" },
          { title: "Format", body: "Table, memo, email, length.", icon: "doc" },
          { title: "Examples", body: "Show what good looks like.", icon: "search" },
          { title: "Checks", body: "Ask it to flag doubts and show workings.", icon: "check" }
        ],
        takeaway: "Most poor answers come from a <strong>poor brief</strong>, not a poor model."
      }
    },
    {
      layout: "exercise",
      title: "W1 Prompting lab",
      theme: "light",
      notes: [
        "Pairs. Prompts and rubric are in the participant workbook and pinned in the cohort Project.",
        "Press T to start the timer, R to reset. Call time at 25 minutes and take two pairs' best prompts as examples.",
        "Floor coaches: push pairs to add context and checks, not just more words."
      ],
      data: {
        eyebrow: "Workshop 1",
        heading: "Prompting lab.",
        format: "Pairs",
        minutes: 30,
        output: "best prompt per task",
        steps: [
          "Open the cohort Project and pick up the three weak prompts.",
          "Run each one on the Kōwhai data and score the output with the rubric.",
          "Improve the prompt using the six parts. Run and score again.",
          "Do three rounds, then post your best prompt for each task to the Project."
        ],
        success: ["Each score improves from round 1 to round 3", "Your prompt states role, context, format and checks", "You can say why the last change helped"],
        materials: ["Cohort Project with the Kōwhai dataset", "Prompt lab pack and scoring rubric"]
      }
    },
    {
      layout: "check",
      title: "Knowledge check",
      theme: "dark",
      notes: "Press → to reveal each answer, or let the room vote and click their choice.",
      data: {
        eyebrow: "Quick check",
        heading: "Three questions before we move on.",
        questions: [
          { q: "Claude gives a precise revenue figure you didn't provide. What's the most likely explanation?", options: ["It looked it up in your ERP", "It generated a plausible number", "It remembered it from last week"], answer: 1, why: "Without a tool or a file, a figure is generated, not retrieved. Ask for the source." },
          { q: "Which part of a prompt most often fixes a vague answer?", options: ["Saying please", "More context about the task", "Writing in capitals"], answer: 1, why: "The model can only use what's in the window. Context is the lever." },
          { q: "Why start a fresh chat for a new task?", options: ["Old chats expire", "To keep irrelevant context out of the window", "It's required for security"], answer: 1, why: "Irrelevant history costs time and can steer the answer." }
        ]
      }
    }
  ]
});
