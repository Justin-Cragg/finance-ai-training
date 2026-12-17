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
      notes: "Day 1 is understanding and the core Claude toolkit (M1 to M5). Day 2 is plugins, automation, design and controls, and the capstone build. Click any row to jump to it.",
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
      notes: "Land the idea that finance and operations skills transfer directly: scoping, evidence, documenting a process, testing it. That is what building agents is.",
      data: {
        eyebrow: "The big idea",
        text: "You don't need to code to build with AI. You need to <em>describe the work precisely</em>.",
        sub: "Scoping, evidence, process documentation and testing: the skills you already use every day."
      }
    },
    {
      layout: "chatReplay",
      title: "What the model sees, and what it costs",
      theme: "dark",
      notes: [
        "Press → to replay the conversation one message at a time. Watch two things on the right: the context window filling, and the usage bars growing.",
        "Point 1: the model has no memory between calls. Every time it takes a step or answers, it re-reads the whole conversation so far: every file, every tool result, every message.",
        "Point 2: that is what you pay for, in money on the API or in usage limits on a plan. Message 4 is eight words, yet answering it re-read about 51,000 tokens. By the April request, each step re-reads more than 100,000.",
        "Point 3: April is a new task in an old chat. Everything about March is carried along and paid for again on every step. New task, new chat. Standing context (the entity, year end, house style) goes in a Project, not pasted into every chat.",
        "Numbers are illustrative. Prompt caching reduces the cost of re-reading on some plans and the API, but the window still fills. VERIFY the current context window size and usage rules for the plan participants will use."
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
          { role: "assistant", text: "Done. Seven lines are above materiality. Draft commentary follows in the board-pack format…", tokens: 3200 },
          { role: "user", text: "Great. Now do April as well.", tokens: 30 },
          { role: "tool", tool: "Read file", text: "TB_Apr.xlsx · 1,252 rows", result: "added to context", tokens: 26400 },
          { role: "assistant", text: "April commentary follows. Freight is up again, though less than March…", tokens: 3300 }
        ],
        side: {
          type: "context",
          title: "Context window",
          max: 200000,
          base: 6000,
          usage: { title: "Usage so far", unit: "tokens processed", lastLabel: "This step re-read {n} tokens" },
          notes: [
            "Every step re-reads the whole window. Long chats cost more on every turn.",
            "New task, new chat. Put standing context in a Project."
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
      layout: "chatBranches",
      title: "When a prompt goes wrong",
      theme: "dark",
      notes: [
        "Press → to step through four ways to respond to a weak answer, or click any card. The window on the left shows what the conversation, and so the context, looks like after each one.",
        "1, pile on corrections: the most common habit. Every correction and every bad draft stays in the window. You pay to re-read them on every step, and the model keeps being pulled towards the first framing.",
        "2, retry: hover the answer and click the ↻ Retry button underneath it. Claude answers the same prompt again, and ‹ 2 / 2 › lets you flick between the answers. Fine for a wobble; useless when the prompt was the problem.",
        "3, edit your message: hover your own message and click ✎ Edit, rewrite it, then Save. The weak answer drops out of the context and ‹ › switches back to the earlier version. This is the habit to build. You can do this on an earlier message too, which is the closest the Claude apps get to branching.",
        "4, branch: Claude Code only. Press Esc twice (or type /rewind) to pick an earlier prompt and carry on from there; /branch tries a different direction while keeping the original conversation. Mention it for awareness: participants won't use Claude Code in the workshops.",
        "VERIFY the button names and positions in the current Claude apps, and the Claude Code commands, before each delivery."
      ],
      data: {
        eyebrow: "Getting it right",
        heading: "Fix the prompt, <em>not the answer</em>.",
        window: "Claude · March commentary",
        startLabel: "A weak first answer",
        messages: [
          { role: "user", text: "Write up the variances for March.", editBtn: true },
          { role: "assistant", text: "Overall, March was a positive month. Revenue increased compared with the prior period and some expense lines changed. Margins remained broadly stable…", bar: ["copy", "up", "down", "retry"], tag: "Vague: no figures, no drivers" }
        ],
        options: [
          {
            label: "Piling on corrections", tone: "avoid", icon: "spark",
            title: "Pile on corrections",
            body: "Reply “no, more detail”, then “compare to last March”, then “only big lines”…",
            effect: "Every bad draft stays in the window. You pay to re-read it all, and it keeps steering.",
            howto: ["Type another correction in the reply box", "Send", "Repeat…"], howtoLabel: "What people do",
            messages: [
              { role: "user", text: "Write up the variances for March." },
              { role: "assistant", text: "Overall, March was a positive month. Revenue increased…", tag: "Still in context" },
              { role: "user", text: "No, more detail please." },
              { role: "assistant", text: "Certainly. In more detail, revenue increased by a moderate amount…", tag: "Still in context" },
              { role: "user", text: "Compare to last March, not February. Only big lines." },
              { role: "assistant", text: "Compared with last March, revenue increased by 12%…", tag: "Four drafts in, still guessing the format" }
            ]
          },
          {
            label: "Retry", icon: "arrow",
            title: "Retry",
            body: "The <b>↻ Retry</b> button under Claude's answer asks for a new answer to the same prompt.",
            effect: "Good for a one-off wobble. A vague prompt just gets a different vague answer.",
            howto: ["Hover Claude's answer", "Click <b>↻ Retry</b>", "Use <b>‹ ›</b> to compare answers"],
            messages: [
              { role: "user", text: "Write up the variances for March." },
              { role: "assistant", text: "March results were mixed. Revenue was up on February, while several cost lines moved…", ver: "2 / 2", verHot: true, bar: ["copy", "up", "down", "retry"], barHot: "retry", hot: true }
            ]
          },
          {
            label: "Edit your message", icon: "doc",
            title: "Edit your message",
            body: "The <b>✎ Edit</b> button on your own message lets you improve the prompt and resend it.",
            effect: "The weak answer leaves the context. The arrows let you go back to the earlier version.",
            howto: ["Hover your message", "Click <b>✎ Edit</b>", "Rewrite it and click <b>Save</b>", "<b>‹ ›</b> switches back"],
            messages: [
              { role: "user", text: "Draft March variance commentary for the Kōwhai board pack. Compare with last March. Lines over $50k only, one sentence each with the driver. Flag anything you can't explain.", saving: true, editBtn: "hot", ver: "2 / 2", verHot: true, edited: true, hot: true },
              { role: "assistant", text: "Revenue +$520k (12%): Hollis contract from January. Freight +$148k (31%): fuel surcharges. Consulting +$62k: no driver found in the GL, please confirm.", bar: ["copy", "up", "down", "retry"], hot: true }
            ]
          },
          {
            label: "Branch · Claude Code only", icon: "flow",
            title: "Branch <small>· Claude Code only</small>",
            body: "Go back to an earlier prompt and carry on from there, or fork the conversation to try another direction.",
            effect: "Not in the Claude apps. There, editing an earlier message is the closest equivalent.",
            app: "code", window: "Claude Code · board-pack",
            howto: ["Press <b>Esc</b> <b>Esc</b> or type <b>/rewind</b>", "Pick the prompt to go back to", "Or type <b>/branch</b> to keep the original"],
            messages: [
              { role: "cmd", text: "Draft March variance commentary for the board pack, against last March" },
              { role: "out", text: "Revenue +$520k (12%): Hollis contract… (good draft)" },
              { role: "cmd", text: "Try it against budget instead", out: true },
              { role: "out", text: "Against budget, revenue is…", out: true, tag: "Wrong turn" },
              { role: "menu", title: "Rewind · go back to before…", sel: 1, items: ["Draft March variance commentary for the board pack…", "Try it against budget instead"], hint: "↑↓ to choose · Enter to rewind" },
              { role: "cmd", text: "Keep last March and cut it to five lines for the CFO", hot: true },
              { role: "out", text: "Five lines, against last March: Revenue +$520k (12%), Hollis contract…", hot: true }
            ]
          }
        ],
        takeaway: "If the answer is wrong, the brief usually is. <strong>Edit the prompt</strong>; don't argue with the answer."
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
      layout: "briefCompare",
      title: "Poor brief, strong brief",
      theme: "light",
      notes: [
        "Press → to show the poor brief and its answer, then the strong brief and its answer, then each part of the strong brief in turn. You can also click the parts.",
        "Ask the room before revealing the right-hand side: what would you need to know to do this well if you were new to the team? Their answers are the six parts.",
        "Point: the strong brief is longer, but it's one message. The poor brief usually costs three or four rounds of corrections, which take longer and cost more (see the context slide).",
        "The outputs are illustrative."
      ],
      data: {
        eyebrow: "Briefing in practice",
        heading: "Same task. <em>Different brief.</em>",
        weak: {
          label: "Poor brief",
          prompt: "Can you do the variance commentary for March?",
          output: "Revenue increased compared with the prior period, mainly due to higher sales. Expenses also increased, reflecting general cost pressures. Overall the result was favourable and the business remains in a strong position.",
          verdict: "Plausible, generic and unusable: no figures, no drivers, no idea which comparison or audience."
        },
        strong: {
          label: "Strong brief",
          segments: [
            { part: "role", text: "You're a management accountant preparing the monthly board pack." },
            { part: "context", text: "Kōwhai is a NZ manufacturer; attached are the March TB and last March's pack." },
            { part: "task", text: "Draft variance commentary for March against last March," },
            { part: "format", text: "lines over $50k only, one sentence each with the amount, % and driver, in a table." },
            { part: "examples", text: "Match the tone of last year's commentary." },
            { part: "checks", text: "Don't guess a driver: flag any you can't find in the GL, and check totals tie to the TB." }
          ],
          outputList: ["<b>Revenue +$520k (12%)</b>: Hollis contract, started January.", "<b>Freight +$148k (31%)</b>: fuel surcharges across all carriers.", "<b>Wages +$96k (8%)</b>: two new production roles from February.", "<b>Consulting +$62k</b>: no driver found in the GL. Please confirm."],
          verdict: "Usable as a first draft: figures tie, drivers sourced, and the one gap is flagged, not invented."
        },
        parts: [
          { id: "role", label: "Role", why: "Sets the standard and vocabulary: a management accountant writes for a board, not a textbook." },
          { id: "context", label: "Context", why: "The model can only use what it's given. Without the TB and last year's pack, figures and tone are guesses." },
          { id: "task", label: "Task", why: "Names the comparison. “Variances” alone could mean budget, last month or last year." },
          { id: "format", label: "Format", why: "A threshold and a shape: you get a table you can paste, not three paragraphs to rework." },
          { id: "examples", label: "Examples", why: "Pointing to a good example is faster and more precise than describing a style." },
          { id: "checks", label: "Checks", why: "Gives it permission to say “I don't know”. That's what turns a made-up driver into a flagged one." }
        ],
        partsHint: "Press → to see what each part of the strong brief changed."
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
      notes: [
        "One scenario at a time. Read it out, give the room 30 seconds to vote (hands up for A, B, C or D), then press → to reveal the answer and the reasoning. Press → again for the next scenario. Click the numbers to jump.",
        "Push for the why. The wrong answers are what people really do: argue with the answer, retry a vague prompt, or trust a precise-looking figure.",
        "Each question maps to a slide: 1 context and cost, 2 strengths and failure modes, 3 fix the prompt, 4 the six parts of a brief, 5 branching."
      ],
      data: {
        eyebrow: "Check your thinking",
        heading: "Five situations you'll meet <em>this month</em>.",
        oneAtATime: true,
        questions: [
          {
            q: "You've worked in one chat all morning on the monthly operations report: three spreadsheets, two drafts, lots of back and forth. Answers are slowing down and it has started mixing up April and May figures. What's the best next step?",
            options: ["Keep going, and tell it firmly to use only the May figures", "Start a new chat with only the May files, and keep the standing report instructions in a Project", "Ask it to forget everything about April", "Retry the last answer until the figures come out right"],
            answer: 1,
            why: "The window is full of old files and drafts that it re-reads, and you pay for, on every step, and they compete with what you want. Asking it to forget removes nothing. New task, new chat; standing context in a Project."
          },
          {
            q: "You ask for a summary of supplier spend for the quarter from a 40-page PDF. It says spend with Hart Logistics was $412,600. You can't find that figure anywhere in the PDF. What's the most likely explanation, and what do you do?",
            options: ["It pulled the figure from your ERP, so it's fine to use", "It added up line items you missed, so check its maths", "The PDF was too long, so it estimated, and estimates are close enough for a summary", "It may have generated a plausible number: ask for the page and line it came from, and tie it out"],
            answer: 3,
            why: "Without a tool or a source in the window, a precise-looking figure can be generated rather than retrieved. Ask where it came from and check it before it goes in front of anyone."
          },
          {
            q: "You asked for “a summary of the stock count variances”. You got a generic paragraph with no item codes, no values and no site. What gets you a usable answer fastest?",
            options: ["Edit your original message to name the site, count date, threshold and a table format, then resend", "Retry: it may do better second time", "Reply “more detail please, with numbers”", "Paste the same prompt into a new chat"],
            answer: 0,
            why: "The prompt was the problem. Retrying, or the same prompt elsewhere, gives a different vague answer, and “more detail” stacks another draft in the window. Editing replaces the weak answer with a better brief."
          },
          {
            q: "Claude drafts an email chasing an overdue invoice. The figures are right, but it threatens debt collection in a first reminder to one of your largest customers. What was missing from the brief?",
            options: ["A clearer task: say it's a payment reminder", "The format: ask for a shorter email", "Context and an example: who the customer is, that it's a first reminder, and a past email in the right tone", "A check: ask it to proofread the figures"],
            answer: 2,
            why: "The task and figures were fine. It didn't know the situation, so it reached for a generic collections tone. Context and one good example fix tone faster than any instruction about tone."
          },
          {
            q: "An hour into building a cost allocation with Claude, you switched the allocation basis from headcount to floor space. Everything since is worse. You want to go back without losing the good work before the switch. What do you do?",
            options: ["Tell it to undo the floor-space change and carry on", "Edit the message where you switched the basis, and carry on from there on a new branch", "Start again from scratch in a new chat", "Retry its most recent answer"],
            answer: 1,
            why: "Saying “undo” leaves all the floor-space work in the window to confuse it. Editing that earlier message branches from the last good point: the good work stays, the detour drops out of the context."
          }
        ]
      }
    }
  ]
});
