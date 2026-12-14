/*
 * Workshop configuration
 * ----------------------
 * Event details, presenters, video sources, chapter switches and options.
 * Everything here is safe to edit; the page re-reads it on refresh.
 * Slide content lives in content/*.js.
 */
window.WORKSHOP_CONFIG = {
  event: {
    title: "Workshop title",                 // topbar + title slide headline
    subtitle: "One sentence on what the room will leave with.",
    audience: "Audience / workshop name",    // eyebrow above the title
    client: "",                              // e.g. "Ministry of Example". Appended to the eyebrow if set
    date: "",                                // leave empty to show today's date automatically
    location: ""                             // optional, shown next to the date
  },

  // Presenter cards ("presenters" layout) and the closing slide. `photo` is optional (assets/media/… or a URL).
  presenters: [
    { name: "Presenter one", role: "Role / title", org: "Deloitte New Zealand", photo: "", blurb: "One line on focus and experience." },
    { name: "Presenter two", role: "Role / title", org: "Deloitte New Zealand", photo: "", blurb: "One line on focus and experience." }
  ],

  /*
   * Videos for "video" slides, referenced by key (data.video: "demo").
   * type: "youtube" | "vimeo" | "iframe" (Microsoft Stream, SharePoint or any embed URL) | "mp4" (local file or URL)
   * src:  leave empty to show a "video to be added" placeholder. Local MP4 in assets/media/ is the most reliable offline.
   */
  videos: {
    demo: { type: "", src: "", poster: "" }
  },

  // Turn whole chapters on or off (ids match WORKSHOP.chapter({ id }) in content/*.js). Missing ids default to on.
  chapters: {},

  options: {
    locale: "en-NZ",          // dates and number formatting
    theme: "mixed",          // "mixed" (each slide's own theme), "dark" or "light"; L switches live
    reducedMotion: "auto",    // "auto" follows the OS setting; true forces minimal motion
    showSlideCounter: true,
    notesOpenOnStart: false
  }
};
