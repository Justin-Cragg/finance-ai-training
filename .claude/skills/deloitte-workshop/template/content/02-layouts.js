/* Chapter 02 · Core layouts: one of each, with notes on when to use it. Replace with real content. */
WORKSHOP.chapter({
  id: "layouts",
  title: "Core layouts",
  short: "Layouts",
  summary: "Numbers, processes, contrasts, timelines, quotes, media and video.",
  duration: "15 min",
  lede: "Every slide type in the kit, ready to be filled with your own content.",
  openerNotes: "Chapter openers are generated automatically from the chapter's title, lede and duration. Set opener: false to skip one.",
  slides: [
    {
      layout: "stats",
      title: "By the numbers",
      theme: "dark",
      notes: "Stats: big numbers that count up on entry. With build: true each → reveals (and counts) one stat. Always cite a source.",
      data: {
        eyebrow: "By the numbers",
        heading: "Three numbers that frame <em>the problem</em>.",
        build: true,
        stats: [
          { value: 3.2, decimals: 1, suffix: " days", label: "Average reduction in close time", sub: "Comparable organisations, first year" },
          { value: 68, suffix: "%", label: "Of manual effort spent on preparation, not analysis" },
          { prefix: "$", value: 1.4, decimals: 1, suffix: "m", label: "Annual effort released for higher-value work" }
        ],
        takeaway: "The opportunity is real, and it's <strong>measurable</strong>.",
        source: "Source: illustrative figures. Replace with cited data."
      }
    },
    {
      layout: "steps",
      title: "How it works",
      theme: "light",
      notes: "Steps: a numbered process. Each → reveals the next step and advances the rail. 3–6 steps read best.",
      data: {
        eyebrow: "The approach",
        heading: "Four steps from idea to <em>impact</em>.",
        steps: [
          { meta: "Weeks 1–2", title: "Discover", body: "Map the process and find where the time goes." },
          { meta: "Weeks 3–4", title: "Design", body: "Agree the target process, controls and success measures." },
          { meta: "Weeks 5–8", title: "Build", body: "Configure, test with real data, and train the team." },
          { meta: "Week 9+", title: "Scale", body: "Measure, refine and roll out to the next process." }
        ],
        takeaway: "Small, measured steps, each one <strong>paying for the next</strong>."
      }
    },
    {
      layout: "split",
      title: "Keep vs change",
      theme: "dark",
      notes: "Split: two contrasting lists (keep / fade). Builds: left, right, takeaway.",
      data: {
        eyebrow: "What this means",
        heading: "Invest in what lasts. <em>Rent what moves fast.</em>",
        left: { title: "Carries forward", tone: "keep", items: ["Clean, well-governed <strong>data</strong>", "Documented <strong>processes</strong>", "Clear <strong>controls</strong> and ownership"] },
        right: { title: "Likely to change", tone: "fade", items: ["Specific products and versions", "Bespoke integration plumbing", "Today's pricing models"] },
        takeaway: "Build the assets you own; stay flexible on the tools."
      }
    },
    {
      layout: "timeline",
      title: "Direction of travel",
      theme: "dark",
      notes: "Timeline: each → advances one era. Mark the current one with now: true and future ones with future: true.",
      data: {
        eyebrow: "Direction of travel",
        heading: "From manual effort to <em>managed outcomes</em>.",
        eras: [
          { year: "2022", title: "Spreadsheets", body: "Manual preparation, review by exception." },
          { year: "2024", title: "Automation", body: "Rules-based bots take the repetitive steps." },
          { year: "2026", title: "Assisted", body: "AI drafts and checks; people review and decide.", now: true },
          { year: "Next", title: "Managed", body: "Governed digital colleagues, with people in charge of outcomes.", future: true }
        ]
      }
    },
    {
      layout: "quote",
      title: "In their words",
      theme: "light",
      notes: "Quote: a large pull quote. Keep it under ~30 words. Attribute properly and get permission for named quotes.",
      data: {
        eyebrow: "In their words",
        quote: "We stopped arguing about the numbers and started talking about <em>what they meant</em>.",
        by: "Name Surname",
        role: "Chief Financial Officer, Example Organisation"
      }
    },
    {
      layout: "media",
      title: "A picture of it",
      theme: "dark",
      notes: "Media: an image, GIF or MP4 with copy alongside. Put files in assets/media/. side: \"left\" flips it; full: true drops the copy. Each point is a build.",
      data: {
        src: "",
        placeholder: "Drop a screenshot, GIF or MP4 into assets/media/ and set src",
        caption: "Caption: what the audience is looking at.",
        eyebrow: "Show, don't tell",
        heading: "One screen that explains the idea.",
        body: "A short paragraph that tells the audience what to notice.",
        points: ["First thing to look for", "Second thing to look for", "Why it matters"]
      }
    },
    {
      layout: "video",
      title: "Demo",
      theme: "dark",
      notes: [
        "Video: plays a demo from config.js → videos.demo (YouTube, Vimeo, Stream/SharePoint embed or local MP4).",
        "After clicking into a video, click outside it (or press Esc) to get keyboard control back."
      ],
      data: {
        video: "demo",
        kicker: "Example 01 · Simple",
        title: "Demo title",
        body: "One or two sentences that set up what the audience is about to watch.",
        logos: [],
        level: 1,
        levelLabel: "Complexity",
        watchFor: ["The first thing to watch for", "The second thing to watch for", "Where a person stays in control"]
      }
    }
  ]
});
