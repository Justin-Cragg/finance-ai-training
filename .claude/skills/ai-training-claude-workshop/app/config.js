/*
 * Finance AI onboarding programme: configuration
 * ----------------------------------------------
 * Event details, presenters, video sources, chapter switches and options.
 * Slide content lives in content/*.js. Turn modules on or off per group under `chapters`.
 */
window.WORKSHOP_CONFIG = {
  event: {
    title: "Building with AI in finance",
    subtitle: "Two days from first principles to a working, tested finance agent.",
    audience: "Finance AI programme · Onboarding",
    client: "",
    date: "",
    location: ""
  },

  presenters: [
    { name: "Presenter one", role: "Lead facilitator", org: "Deloitte New Zealand", photo: "", blurb: "Finance AI programme lead." },
    { name: "Presenter two", role: "Floor coach", org: "Deloitte New Zealand", photo: "", blurb: "Builds agents for finance teams." }
  ],

  /* Recorded demos (no live sandboxes are assumed). Drop MP4s into assets/media/ and set src. */
  videos: {
    projectSetup:  { type: "mp4", src: "", poster: "" },   // M3: setting up a client-engagement Project
    copilotStudio: { type: "mp4", src: "", poster: "" },   // M8: recorded Copilot Studio build-along
    netsuiteMcp:   { type: "mp4", src: "", poster: "" }    // NetSuite module: Claude querying NetSuite through MCP
  },

  /* Switch modules per delivery. This is a Claude-only training for now: `microsoft` (M8 Copilot and
     Copilot Studio) is off, which also drops the Microsoft platform views in the anatomy, the
     "same parts, different packaging" slide and the Copilot Studio lines in the capstone. Set it to true
     for a Copilot version. The NetSuite module is for client deliveries and is off by default. */
  chapters: {
    admin: true,          // Administering Claude: roles, admin console, rollout (about 50 min, day 2)
    microsoft: false,
    netsuite: false
  },

  options: {
    locale: "en-NZ",
    theme: "mixed",          // "mixed" (each slide's own theme), "dark" or "light"; L switches live
    reducedMotion: "auto",
    showSlideCounter: true,
    notesOpenOnStart: false
  }
};
