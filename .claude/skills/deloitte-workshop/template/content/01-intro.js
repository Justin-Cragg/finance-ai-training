/* Chapter 01 · Introduction
 * Slide schema: { layout, title, theme: "dark"|"light", notes, data }
 * Every layout's fields: references/content-schema.md */
WORKSHOP.chapter({
  id: "intro",
  title: "Introduction",
  short: "Introduction",
  summary: "Who we are, why we're here, and what you'll leave with.",
  duration: "10 min",
  opener: false, // the hero slide acts as this chapter's opener
  slides: [
    {
      layout: "hero",
      title: "Welcome",
      theme: "dark",
      notes: [
        "Title slide. Headline, subtitle, eyebrow and date all come from config.js → event.",
        "Press → to move on. N toggles these notes, O shows every slide, ? lists the controls."
      ],
      data: {}
    },
    {
      layout: "presenters",
      title: "Who we are",
      theme: "light",
      notes: "Presenter cards come from config.js → presenters. Introduce each person with one relevant engagement.",
      data: {
        eyebrow: "Who we are",
        heading: "A one-line positioning statement with an <em>emphasised</em> phrase.",
        lede: "One or two sentences on the team or practice running the session and why they're credible on this topic.",
        whatWeDo: ["Capability one", "Capability two", "Capability three", "Capability four"]
      }
    },
    {
      layout: "agenda",
      title: "Agenda",
      theme: "dark",
      notes: "Built automatically from the chapter list (title, summary, duration). Click a row to jump there.",
      data: {
        eyebrow: "Today",
        heading: "The arc of the session in one line."
      }
    },
    {
      layout: "cards",
      title: "What you'll leave with",
      theme: "dark",
      notes: "Cards layout with build: true, so each → reveals one card. Use 3 or 4 columns.",
      data: {
        eyebrow: "Outcomes",
        heading: "What you'll leave with.",
        columns: 4,
        build: true,
        cards: [
          { num: "01", icon: "spark", title: "See it working", body: "A real example the room recognises, before any theory." },
          { num: "02", icon: "knowledge", title: "Know how it works", body: "A simple mental model that survives product and vendor changes." },
          { num: "03", icon: "flow", title: "Compare the options", body: "The trade-offs between approaches, side by side." },
          { num: "04", icon: "check", title: "Agree next steps", body: "Two or three concrete actions, with owners." }
        ]
      }
    },
    {
      layout: "statement",
      title: "The big idea",
      theme: "dark",
      notes: "A single sentence, big. Use it to land the one idea you want remembered. <em> highlights in green.",
      data: {
        eyebrow: "The big idea",
        text: "One sentence that carries the <em>whole session</em>.",
        sub: "A supporting line that explains why it matters to this audience, now."
      }
    }
  ]
});
