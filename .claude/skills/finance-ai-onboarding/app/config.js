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

  /* Switch modules per delivery. The NetSuite module is for client deliveries and is off by default;
     for a NetSuite client turn it on and usually turn `microsoft` off. */
  chapters: {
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
