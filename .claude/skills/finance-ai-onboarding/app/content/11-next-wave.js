/* M10 · The next wave, and close (45 min, includes the capstone showcase)
 * Always-on agent products are new and change monthly. VERIFY every line before each delivery.
 * Sources checked Dec 2026: claude.com/resources/articles/claude-duet · x.ai/news/introducing-grok-bot */
WORKSHOP.chapter({
  id: "next",
  title: "The next wave, and close",
  short: "Next wave",
  summary: "Always-on agents (Claude Duet, Grok Bot, OpenAI Dots), the capstone showcase, and your next 30 days.",
  duration: "45 min",
  lede: "New names arrive every month. The anatomy doesn't change.",
  openerNotes: "Keep this short and confident: the point is that participants can now read any new product announcement through the anatomy.",
  slides: [
    {
      layout: "timeline",
      title: "Direction of travel",
      theme: "dark",
      notes: "Press → through the eras. Dates are approximate.",
      data: {
        eyebrow: "Direction of travel",
        heading: "From answering questions to <em>doing the work</em>.",
        eras: [
          { year: "2023", title: "Chat", body: "Ask a question, get an answer. You do the work.", logos: ["openai", "claude"] },
          { year: "2025", title: "Agents", body: "Tools, connectors and skills. It does the steps you ask for.", logos: ["claude", "copilot-studio", "mcp"] },
          { year: "2026", title: "Always-on agents", body: "It works in the background, notices what needs doing and checks in first.", now: true, logos: ["claude", "grok", "openai"] }
        ]
      }
    },
    {
      layout: "cards",
      title: "The always-on agents",
      theme: "light",
      notes: [
        "One line each. Don't demo them; the point is recognition.",
        "Claude Duet: Anthropic, announced 21 Oct 2026, out of research preview by Dec 2026 on Pro, Max, Ultra and Team plans in supported countries. VERIFY.",
        "Grok Bot: xAI's standing agents. OpenAI Dots and Meta Muse: CONTENT TO CONFIRM before delivery."
      ],
      data: {
        eyebrow: "The new wave",
        heading: "New names. <em>Same anatomy.</em>",
        columns: 4,
        build: true,
        cards: [
          { logos: ["claude"], title: "Claude Duet", meta: "Anthropic", body: "A proactive agent that flags what needs attention and checks before acting." },
          { logos: ["grok"], title: "Grok Bot", meta: "xAI", body: "Standing agents that keep working on delegated tasks." },
          { logos: ["openai"], title: "Dots", meta: "OpenAI", body: "OpenAI's take on an always-on personal agent." },
          { logos: ["meta"], title: "Muse", meta: "Meta", body: "Meta's personal agent, across its apps." }
        ],
        takeaway: "Ask of any new product: <strong>which parts are new, and which are the same?</strong>"
      }
    },
    {
      layout: "statement",
      title: "Same anatomy, more autonomy",
      theme: "dark",
      notes: "What's actually new is autonomy: they start tasks themselves, remember more, and keep going while you're away. Which makes the controls from M9 more important, not less.",
      data: {
        eyebrow: "What's actually new",
        text: "Same anatomy. <em>More autonomy.</em>",
        sub: "They act first, remember more and keep working when you log off. Your controls matter more, not less."
      }
    },
    {
      layout: "exercise",
      title: "Capstone showcase",
      theme: "light",
      notes: "Three minutes per team, strictly. Reset the timer (R) between teams if you want to time each one. Facilitators note the best ideas for the use-case backlog.",
      data: {
        eyebrow: "Showcase",
        heading: "Show what you built.",
        format: "Each team, 3 minutes",
        minutes: 25,
        steps: [
          "The problem, in one sentence.",
          "A live run on one test case.",
          "Your test results, and what you fixed.",
          WORKSHOP.on("microsoft") ? "Your controls, and the Copilot Studio equivalent." : "Your controls, and where a person checks the work."
        ],
        success: ["Every team demos a working run", "Every team shows test results"],
        materials: ["Your agent and test log"]
      }
    },
    {
      layout: "cards",
      title: "Your next 30 days",
      theme: "dark",
      notes: "Close on action. Ask each person to commit to one of these in the cohort Project before they leave.",
      data: {
        eyebrow: "Questions for Monday",
        heading: "Your next 30 days.",
        columns: 4,
        cards: [
          { num: "01", title: "Use it daily", body: "One real task a day in Claude, in a Project." },
          { num: "02", title: "Ship one skill", body: "Turn your W4 skill into something the team uses." },
          { num: "03", title: "Add to the backlog", body: "Log two use cases from your own engagements." },
          { num: "04", title: "Teach one person", body: "Walk a colleague through the anatomy." }
        ]
      }
    },
    {
      layout: "closing",
      title: "Thank you",
      theme: "dark",
      notes: "Thank the cohort; point to the feedback survey and the cohort Project, which stays open.",
      data: { heading: "Thank you", sub: "Questions, and what you'll build next." }
    }
  ]
});
