/* When to use what (15 min, day 2, after Plugins). Ties together where context and know-how live:
 * prompt, preferences and memory, Project, skill or plugin. Comes after Plugins so every option has been taught. */
WORKSHOP.chapter({
  id: "choose",
  title: "When to use what",
  short: "Choosing",
  summary: "Prompt, preferences and memory, Project, skill or plugin: four questions to decide where something belongs.",
  duration: "15 min",
  lede: "You've seen every place Claude can keep context. Here's how to choose.",
  openerNotes: "A short bridge between Plugins and Automation. Ask the room for real examples from their own work at each question, and push back when someone puts a procedure in Project instructions or a client fact in a skill.",
  slides: [
    {
      layout: "processMap",
      title: "Where should it live?",
      theme: "dark",
      notes: [
        "Press → to walk the questions, or click any box. Ask the room for an example at each stop: something about them, something about one entity, a procedure, something the team needs.",
        "This is the decision participants make most often once the course is over. Now that they've seen preferences, memory, Projects, skills and plugins, this ties them together. The table on the next slide is the reference version."
      ],
      data: {
        eyebrow: "Deciding where context goes",
        heading: "Four questions. <em>One right home.</em>",
        lanes: ["Ask", "Lives in", "Or"],
        zoom: 1.2,
        steps: [
          { id: "q1", title: "Is it about you?", sub: "Your role, your style", kind: "decision", lane: 0, col: 0, next: ["mem", "q2"], labels: { mem: "yes", q2: "no" }, detail: { body: "Things that are true whichever entity or task you're on: how you like output laid out, your role, your team." } },
          { id: "mem", title: "Preferences and memory", sub: "Settings · automatic", kind: "human", icon: "user", lane: 1, col: 0.6, next: [], detail: { body: "Put stable preferences in your settings. Memory picks up the rest as you work.", points: ["Example: “tables first, NZ English”", "Review memory every quarter"] } },
          { id: "q2", title: "About one entity or workstream?", sub: "Facts, files, style", kind: "decision", lane: 0, col: 1.2, next: ["proj", "q3"], labels: { proj: "yes", q3: "no" }, detail: { body: "Facts and files that only matter for one entity, team or workstream." } },
          { id: "proj", title: "Project", sub: "Instructions and files", kind: "doc", icon: "knowledge", lane: 1, col: 1.8, next: [], detail: { body: "Project instructions for the facts and style; Project files for the TBs, policies and prior packs.", points: ["Example: Kōwhai's year end and materiality", "One Project per entity keeps memory separate too"] } },
          { id: "q3", title: "A procedure you'll repeat?", sub: "Same steps, many times", kind: "decision", lane: 0, col: 2.4, next: ["skill", "prompt"], labels: { skill: "yes", prompt: "no" }, detail: { body: "Steps you'd follow the same way every time, whichever entity it's for." } },
          { id: "prompt", title: "Just the prompt", sub: "One-off", kind: "human", icon: "llm", lane: 2, col: 3, next: [], detail: { body: "A one-off request doesn't need setting up. Brief it well and move on.", points: ["If you type it three times, it's a skill"] } },
          { id: "skill", title: "Skill", sub: "How the work is done", kind: "agent", icon: "skills", lane: 1, col: 3, next: ["q4"], detail: { body: "Write the procedure once as a skill. It works in every Project and reads that Project's facts.", points: ["Example: flux commentary, accrual journals"] } },
          { id: "q4", title: "Does the team need it too?", sub: "Shared and controlled", kind: "decision", lane: 0, col: 3.6, next: ["plugin"], labels: { plugin: "yes" }, detail: { body: "When others should use the same skill, with the same connectors and controls." } },
          { id: "plugin", title: "Plugin", sub: "The team's toolkit", kind: "control", icon: "shield", lane: 1, col: 4.2, next: [], detail: { body: "Package skills, connectors, commands and hooks so everyone installs the same version. The Plugins module covered how.", points: ["Owned, versioned, reviewed"] } }
        ]
      }
    },
    {
      layout: "compare",
      title: "Prompt, memory, Project, skill or plugin",
      theme: "light",
      notes: "The reference version of the decision flow on the previous slide. Rule of thumb: if you've typed it three times, make it a skill. VERIFY memory behaviour before each delivery.",
      data: {
        eyebrow: "Where should it live?",
        heading: "Five places to put context. <em>Pick the right one.</em>",
        columns: [
          { tier: "Once", title: "Prompt" },
          { tier: "About you", title: "Preferences and memory" },
          { tier: "One workstream", title: "Project instructions" },
          { tier: "One task, anywhere", title: "Skill" },
          { tier: "A team's toolkit", title: "Plugin" }
        ],
        groups: [
          { label: "Scope", rows: [
            { label: "Applies to", cells: [{ t: "This message" }, { t: "Your chats" }, { t: "Chats in this Project" }, { t: "Any chat where the task comes up" }, { t: "Everyone who installs it" }] },
            { label: "Best for", cells: [{ t: "One-off requests" }, { t: "Your style and role" }, { t: "Business context and style" }, { t: "A repeatable procedure" }, { t: "Skills, connectors and commands together" }] }
          ] },
          { label: "Effort", rows: [
            { label: "Set-up", cells: [{ t: "None", m: 1 }, { t: "Minutes", m: 1 }, { t: "Minutes", m: 2 }, { t: "An hour", m: 3 }, { t: "Half a day", m: 4 }] },
            { label: "Reuse", cells: [{ t: "None", m: 1 }, { t: "Every chat", m: 3 }, { t: "Within the Project", m: 2 }, { t: "High", m: 4 }, { t: "Highest", m: 5 }] }
          ] }
        ],
        takeaway: "Typed it three times? <strong>Make it a skill.</strong>"
      }
    }
  ]
});
