/* Chapter 04 · Close */
WORKSHOP.chapter({
  id: "close",
  title: "Next steps",
  short: "Close",
  summary: "Questions to take back, and discussion.",
  duration: "10 min",
  lede: "What to do on Monday.",
  slides: [
    {
      layout: "cards",
      title: "Questions for Monday",
      theme: "dark",
      notes: "Close with practical prompts. Invite the room to share where they'd start.",
      data: {
        eyebrow: "Questions for Monday",
        heading: "Three questions to take back to your team.",
        columns: 3,
        build: true,
        cards: [
          { num: "01", icon: "search", title: "Where are we today?", body: "A one-line question the audience can answer honestly in their own context." },
          { num: "02", icon: "flow", title: "Where would we start?", body: "Something specific, small and measurable." },
          { num: "03", icon: "shield", title: "What would make it safe?", body: "The controls, approvals and ownership that need to be in place." }
        ]
      }
    },
    {
      layout: "closing",
      title: "Questions & discussion",
      theme: "dark",
      notes: "Q&A. Leave this slide up. Presenter names come from config.js.",
      data: {
        heading: "Questions & discussion",
        sub: "Thank you."
      }
    }
  ]
});
