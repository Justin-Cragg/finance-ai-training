/* Shared models: register once, reference from any slide with data: { model: "<name>" }.
 * Used by the explorer + explorerMap layouts, diagram tag overlays (tags: "<name>") and compare icon rows.
 * A model is optional. Delete this file (and its <script> line in index.html) if the workshop has no explorer.
 * Field reference: references/content-schema.md → "Explorer model". */
WORKSHOP.model("workshop", {
  aria: "A workshop outcome at the centre, surrounded by the five things that make it land",
  lensLabel: "Format",
  lenses: [
    { id: "briefing", label: "Briefing", products: "60–90 minutes, one room", blurb: "Inform and align. Mostly presenting, with one or two moments of interaction." },
    { id: "working", label: "Working session", products: "Half day, mixed team", blurb: "Do real work together. Short framing, long hands-on blocks." },
    { id: "offsite", label: "Executive offsite", products: "One to two days", blurb: "Decide and commit. Evidence up front, then structured debate." }
  ],
  labels: {
    eyebrow: "Explorer layout",
    heading: "Dissecting a workshop",
    figure: "Fig. 1 · Anatomia del workshop",
    figureSub: "the parts every good session shares",
    foot: "one outcome · many formats",
    mirror: "ogni workshop ha la stessa anatomia",
    demoTag: "In practice",
    exampleTag: "Example",
    lensCaption: "Shown as",
    hint: "Press → to dissect each part, or click one."
  },
  overview: {
    eyebrow: "How it works",
    heading: "Start from the outcome",
    body: [
      "Every strong session works backwards from <strong>one outcome</strong>: what the room should know, decide or do by the end.",
      "The five parts around it give the outcome <em>context</em> (audience, story), <em>proof</em> (evidence), <em>energy</em> (interaction) and <em>momentum</em> (follow-through)."
    ]
  },
  loop: ["Frame", "Show", "Discuss", "Commit"],
  core: {
    id: "outcome", name: "Outcome", short: "Outcome", numeral: "I", icon: "spark",
    tagline: "What the room leaves with",
    definition: "The single change you want by the end: something the audience knows, believes, decides or does differently. Everything else in the session serves it.",
    analogy: "The destination you type into the map before choosing the route.",
    example: "“By 4pm, the finance leadership team agrees which two processes to pilot first.”",
    demo: {
      type: "loop", center: "Goal", ring: ["Frame", "Show", "Discuss"],
      steps: [["Frame", "Why this matters now, in one sentence."], ["Show", "A real example the room recognises."], ["Discuss", "Which of these fits us best?"], ["Frame", "So the decision in front of us is…"]]
    },
    terms: { briefing: "Shared understanding", working: "A draft the team built", offsite: "A decision, with owners" }
  },
  parts: [
    {
      id: "audience", name: "Audience", numeral: "II", icon: "team", tagline: "Who's in the room",
      definition: "What they already know, what they care about, and what would make the session worth their time. Write for them, not for the subject.",
      analogy: "Tuning the radio to their station before you start talking.",
      example: "CFOs want risk, cost and time-to-value; analysts want to see the screens.",
      demo: { type: "remember", before: { when: "Pre-brief", text: "The board cares most about audit risk." }, store: { label: "Audience notes", chip: "Lead with assurance" }, after: { when: "On the day", q: "How do we open?", a: "Open with the <strong>assurance</strong> story ✓" } },
      terms: { briefing: "Broad, mixed seniority", working: "The people who do the work", offsite: "Decision-makers only" }
    },
    {
      id: "story", name: "Story", numeral: "III", icon: "doc", tagline: "The arc of the session",
      definition: "A clear sequence: see it, understand it, compare options, decide. One idea per slide, and every chapter earns the next.",
      analogy: "A good documentary: a hook, the explanation, then what it means for you.",
      example: "Demo first, then the anatomy, then the architecture options, then what's next.",
      demo: { type: "checklist", file: "run-sheet.md", badge: "the arc", meta: "outcome: agree two pilots<br>time: 90 min", steps: ["Hook with a real example", "Explain how it works", "Compare the options", "Agree what happens next"] },
      terms: { briefing: "Linear, presenter-led", working: "Short framing, long exercises", offsite: "Evidence, debate, decision" }
    },
    {
      id: "evidence", name: "Evidence", numeral: "IV", icon: "search", tagline: "Why they should believe it",
      definition: "Real examples, numbers and sources the audience trusts. Evidence turns an opinion into a recommendation.",
      analogy: "Showing the receipts, not just describing the purchase.",
      example: "A client case study, a benchmark, and one live demo beat ten bullet points.",
      demo: {
        type: "search",
        scenes: [
          { label: "Case study", q: "Has anyone like us done this?", docs: ["Case studies", "Benchmarks", "Vendor claims"], hit: [0, 1], ans: "Yes. Two comparable organisations cut close time by 3 days within six months.", cite: "Case studies · Benchmark 2026" },
          { label: "Risk", q: "What could go wrong?", docs: ["Lessons learned", "Risk register", "Press coverage"], hit: [0, 1], ans: "Data quality and change fatigue were the top two risks, both manageable with a phased start.", cite: "Lessons learned · Risk register" }
        ]
      },
      terms: { briefing: "One strong example", working: "Data they can work with", offsite: "Options with trade-offs" }
    },
    {
      id: "interaction", name: "Interaction", numeral: "V", icon: "flow", tagline: "How the room takes part",
      definition: "Moments where the audience does something: answers, votes, sketches, debates. Plan them as carefully as the slides.",
      analogy: "The difference between watching a cooking show and cooking the meal.",
      example: "A two-minute pair discussion after each chapter, captured on one shared board.",
      demo: { type: "hub", center: "Room", centerSub: "LIVE", systems: ["Poll", "Pairs", "Whiteboard", "Q&A"], icon: "team", caption: "Several ways in, one shared conversation" },
      terms: { briefing: "Q&A and a poll", working: "Hands-on exercises", offsite: "Structured debate" }
    },
    {
      id: "follow", name: "Follow-through", numeral: "VI", icon: "check", tagline: "What happens on Monday",
      definition: "The agreed next steps, owners and dates, sent while the energy is still in the room.",
      analogy: "Booking the next appointment before you leave the clinic.",
      example: "Actions captured live, circulated the same afternoon, reviewed in two weeks.",
      demo: {
        type: "calls",
        scenes: [
          { label: "Same day", lines: [
            { dir: "out", text: 'actions.capture(session: "Finance leadership")' },
            { dir: "in", text: '{ actions: 6, owners: 4,\n  due: "within 14 days" }' },
            { dir: "out", text: 'email.send(to: "attendees")', badge: "same afternoon", ok: true }
          ] }
        ]
      },
      terms: { briefing: "Slides and a summary", working: "The team's own outputs", offsite: "Decision log with owners" }
    }
  ]
});
