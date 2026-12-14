/* Chapter 03 · Interactive layouts: explorer, explorerMap, diagram and compare.
 * The explorer and explorerMap read the "workshop" model from content/00-models.js. */
WORKSHOP.chapter({
  id: "interactive",
  title: "Interactive layouts",
  short: "Interactive",
  summary: "Dissect a concept, map it across options, walk a process and compare approaches.",
  duration: "20 min",
  lede: "The signature slides: build a mental model, then show it working.",
  openerNotes: "These layouts carry the most explanation. Practise the → sequence before presenting.",
  slides: [
    {
      layout: "explorer",
      title: "Explorer",
      theme: "dark",
      notes: [
        "Explorer: the core, then each part, one per → press. Click any part to jump to it; Esc returns to the overview.",
        "The switcher (top right) changes the lens: each part's label and the comparison table update.",
        "Each part can play a built-in demo (loop, search, remember, checklist, calls, hub) or a real recording via media."
      ],
      data: { model: "workshop" }
    },
    {
      layout: "explorerMap",
      title: "Same parts, different formats",
      theme: "light",
      notes: "explorerMap: the model's parts × lenses as a grid. Each → reveals one lens column, then the takeaway.",
      data: {
        model: "workshop",
        eyebrow: "Across formats",
        heading: "Same parts. <em>Different emphasis.</em>",
        takeaway: "The anatomy is constant. What changes is how much time each part gets."
      }
    },
    {
      layout: "diagram",
      title: "How it comes together",
      theme: "dark",
      notes: [
        "Diagram: lanes of nodes plus a step-through flow. Each → animates one step along its path of node ids.",
        "Press T (or the toggle) to colour-code nodes by tag. Tags here come from the \"workshop\" model."
      ],
      data: {
        eyebrow: "Walk-through",
        level: 2,
        levelLabel: "Complexity",
        title: "From brief to follow-up",
        lede: "Who and what is involved in delivering a workshop, and how the work flows between them.",
        logos: ["microsoft", "teams"],
        tags: "workshop",
        tagButton: "Show the parts",
        lanes: [
          { label: "People", nodes: [
            { id: "sponsor", title: "Sponsor", sub: "Sets the outcome", icon: "user", tags: ["outcome", "audience"] },
            { id: "room", title: "Participants", sub: "Bring the context", icon: "team", tags: ["audience", "interaction"] }
          ]},
          { label: "Team", nodes: [
            { id: "lead", title: "Lead presenter", sub: "Owns the story", icon: "user", tags: ["story"] },
            { id: "facil", title: "Facilitator", sub: "Runs the exercises", icon: "spark", tags: ["interaction"] },
            { id: "analyst", title: "Analyst", sub: "Prepares the evidence", icon: "search", tags: ["evidence"] }
          ]},
          { label: "Materials", nodes: [
            { id: "deck", title: "Interactive deck", sub: "This template", icon: "app", tags: ["story"] },
            { id: "data", title: "Evidence pack", sub: "Benchmarks & cases", icon: "db", tags: ["evidence"] },
            { id: "board", title: "Shared board", sub: "Live capture", logo: "teams", tags: ["interaction", "follow"] }
          ]},
          { label: "After", nodes: [
            { id: "actions", title: "Action log", sub: "Owners & dates", icon: "check", tags: ["follow"] },
            { id: "email", title: "Summary email", sub: "Same afternoon", icon: "mail", tags: ["follow"] }
          ]}
        ],
        controls: { label: "Ground rules", icon: "shield", items: ["Outcome agreed with the sponsor in advance", "Client data handled under the engagement's terms", "Every action has an owner and a date"] },
        flow: [
          { path: ["sponsor", "lead"], label: "The sponsor agrees the outcome with the lead presenter" },
          { path: ["lead", "deck"], label: "The story is built in the interactive deck" },
          { path: ["analyst", "data", "deck"], label: "Evidence is gathered and woven into the story" },
          { path: ["room", "facil", "board"], label: "On the day, the room works through exercises on a shared board" },
          { path: ["board", "actions", "email"], label: "Actions are captured and sent the same afternoon" }
        ]
      }
    },
    {
      layout: "compare",
      title: "Compare the options",
      theme: "light",
      notes: "Compare: columns of options, grouped rows. Each → reveals a row group, then the icon row and takeaway. cells[].m adds a 1–5 meter.",
      data: {
        eyebrow: "Compare & contrast",
        heading: "Same parts. <em>Different trade-offs.</em>",
        columns: [
          { tier: "Light", title: "Briefing" },
          { tier: "Medium", title: "Working session" },
          { tier: "Deep", title: "Executive offsite" }
        ],
        groups: [
          { label: "Effort", rows: [
            { label: "Preparation", cells: [{ t: "Days", m: 1 }, { t: "One to two weeks", m: 3 }, { t: "Several weeks", m: 5 }] },
            { label: "Who's involved", cells: [{ t: "Presenters" }, { t: "Presenters + facilitator" }, { t: "Full team + sponsor" }] }
          ]},
          { label: "Impact", rows: [
            { label: "Depth", cells: [{ t: "Awareness", m: 2 }, { t: "Working draft", m: 4 }, { t: "Decision", m: 5 }] },
            { label: "Best for", cells: [{ t: "Large, mixed audiences" }, { t: "Teams doing the work" }, { t: "Decision-makers" }] }
          ]}
        ],
        iconRow: { label: "The same parts, in every format", model: "workshop" },
        takeaway: "Choose the format by the outcome you need, not the time you have."
      }
    }
  ]
});
