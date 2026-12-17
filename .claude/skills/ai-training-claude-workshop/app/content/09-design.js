/* M9 · Designing, testing and controlling finance agents (45 min), then W6 Capstone (135 min) */
WORKSHOP.chapter({
  id: "design",
  title: "Design, test and control",
  short: "Design",
  summary: "From process map to agent design, testing, and the controls an auditor will ask for. <b>W6</b> Capstone build.",
  duration: "3 hours",
  lede: "Your finance and controls experience is the advantage here. This is where agents succeed or fail.",
  openerNotes: "The capstone follows this chapter. Everything here is a tool they'll use in the next two hours.",
  slides: [
    {
      layout: "processMap",
      title: "From process to agent",
      theme: "dark",
      notes: [
        "Press → to walk the AP exception process. For each step ask the room: agent, person or system? Click a step to see the answer and why.",
        "Point: the agent takes the repetitive matching; people keep the judgement and the approvals."
      ],
      data: {
        eyebrow: "Start with the process",
        heading: "Map it first. Then decide <em>who does each step</em>.",
        lanes: ["People", "Agent", "Systems"],
        steps: [
          { id: "inv", title: "Invoice arrives", sub: "Email to AP inbox", kind: "system", lane: 2, icon: "mail", detail: { system: "AP mailbox", body: "Supplier invoices arrive as PDF attachments." } },
          { id: "read", title: "Read and code", sub: "Extract and suggest GL", kind: "agent", lane: 1, detail: { body: "The agent extracts supplier, amount and lines, and suggests coding from past invoices.", points: ["Repetitive, rule-based: good agent work"] } },
          { id: "match", title: "Three-way match", sub: "PO, receipt, invoice", kind: "agent", lane: 1, icon: "check", detail: { body: "Matches to the PO and goods receipt within tolerance.", points: ["Tolerance comes from the AP skill"] } },
          { id: "dec", title: "Within tolerance?", sub: "2% or $500", kind: "decision", lane: 1, next: ["draft", "exc"], labels: { draft: "yes", exc: "no" }, detail: { body: "The rule decides the route. No judgement needed." } },
          { id: "draft", title: "Draft bill", sub: "In the ERP", kind: "system", lane: 2, icon: "db", col: 4, next: ["approve"], detail: { system: "ERP", body: "A draft vendor bill, linked to the PO.", risk: "Draft only: posting needs approval." } },
          { id: "exc", title: "Exception", sub: "Explain and route", kind: "agent", lane: 0, icon: "flow", col: 4, next: ["approve"], detail: { body: "The agent explains the mismatch and routes it to the right person with the evidence attached." } },
          { id: "approve", title: "Approve", sub: "Under delegations", kind: "control", lane: 0, icon: "shield", col: 5, detail: { actor: "AP lead", body: "A person approves under the delegations policy.", risk: "Segregation of duties: preparer and approver differ." } }
        ]
      }
    },
    {
      layout: "steps",
      title: "The agent design canvas",
      theme: "light",
      notes: "This is the one-page canvas teams fill in at the start of the capstone. Context and tools links back to day 1: which Project, which skills, which connectors. The guardrails and checkpoints boxes are where finance and control experience shines.",
      data: {
        eyebrow: "Design canvas",
        heading: "Six boxes before <em>you build anything</em>.",
        steps: [
          { title: "Goal", body: "One outcome, measurable.", icon: "spark" },
          { title: "Trigger", body: "On request, on a schedule, or on an event.", icon: "clock" },
          { title: "Context and tools", body: "Project, memory and skills it starts with; what it can do.", icon: "tools" },
          { title: "Guardrails", body: "What it must never do; hooks that enforce it.", icon: "shield" },
          { title: "Outputs", body: "Format, destination, audience.", icon: "doc" },
          { title: "Human checkpoints", body: "Where a person reviews or approves.", icon: "user" }
        ],
        takeaway: "If you can't fill the canvas, <strong>you're not ready to build</strong>."
      }
    },
    {
      layout: "cards",
      title: "Testing agents",
      theme: "dark",
      notes: "Testing an agent is like testing a control: design the tests before you see the results, include the nasty cases, and re-test after every change.",
      data: {
        eyebrow: "Testing",
        heading: "Test it like <em>a control</em>.",
        columns: 4,
        build: true,
        cards: [
          { icon: "doc", title: "Test cases", body: "Ten realistic inputs with the expected result written down first." },
          { icon: "check", title: "Golden dataset", body: "Known-good answers to compare against, every time." },
          { icon: "search", title: "Edge cases", body: "Duplicates, credit notes, foreign currency, missing POs." },
          { icon: "clock", title: "Re-test", body: "After every change to the prompt, skill, model or connector." }
        ],
        takeaway: "An agent you haven't tested is <strong>an unreviewed workpaper</strong>."
      }
    },
    {
      layout: "split",
      title: "What auditors will ask",
      theme: "light",
      notes: "Turn the room's audit experience into design requirements. Ask: which of these would you test first if you were auditing this agent?",
      data: {
        eyebrow: "Controls",
        heading: "Design for the questions <em>an auditor will ask</em>.",
        left: { title: "Build these in", tone: "keep", items: ["An audit trail of every tool call and result", "Segregation of duties: preparer is never approver", "Approval thresholds enforced by hooks", "Least-privilege access per agent", "Regular access and output reviews"] },
        right: { title: "Be ready to answer", tone: "fade", items: ["Where does the data go, and under whose terms?", "Who owns the agent and its changes?", "How do you know it still works after an update?", "What happens when it's wrong?", "Can you reproduce a past result?"] },
        takeaway: "Controls designed in are cheap. <strong>Controls bolted on are not.</strong>"
      }
    },
    {
      layout: "drillChart",
      title: "Reading test results",
      theme: "dark",
      notes: [
        "Click a category to see its cases; click a failed case to see why it failed. Illustrative results.",
        "Point: the failures cluster in edge cases. That tells you what to fix in the skill before go-live."
      ],
      data: {
        eyebrow: "Illustrative test run",
        heading: "Test results show you <em>what to fix</em>.",
        suffix: "%",
        valueLabel: "Pass rate",
        showTotal: false,
        showShare: false,
        rootLabel: "AP agent · run 3",
        data: [
          { label: "Standard invoices", value: 100, children: [
            { label: "Single-line PO match", value: 100 }, { label: "Multi-line PO match", value: 100 }
          ] },
          { label: "Coding suggestions", value: 90, children: [
            { label: "Known supplier", value: 100 }, { label: "New supplier", value: 80, detail: { body: "Two of ten new-supplier invoices were coded to the wrong expense line.", points: ["Fix: add the coding guide to the skill's references"] } }
          ] },
          { label: "Edge cases", value: 60, highlight: true, children: [
            { label: "Credit notes", value: 50, highlight: true, detail: { body: "Credit notes were treated as invoices and matched to POs.", points: ["Fix: add a credit-note step to the skill", "Add three more credit-note test cases"], risk: "Would overstate payables if not caught." } },
            { label: "Foreign currency", value: 60, detail: { body: "Used today's rate rather than the invoice-date rate.", points: ["Fix: specify the rate source in the skill"] } },
            { label: "Duplicates", value: 70, detail: { body: "Missed duplicates where the invoice number had a suffix." } }
          ] },
          { label: "Controls", value: 100, children: [
            { label: "Blocked over threshold", value: 100 }, { label: "Audit log written", value: 100 }
          ] }
        ],
        source: "Illustrative results for training."
      }
    },
    {
      layout: "exercise",
      title: "W6 Capstone",
      theme: "light",
      notes: [
        "Teams of three. Use-case cards are in the workbook; teams may bring their own.",
        "Built in Claude (skill, connector, artifact), using the mock ERP server where needed. With the Microsoft module on, the canvas also covers how the agent would look in Copilot Studio.",
        "Timings: 15 design, 75 build, 25 test with the test pack, 20 prepare the 3-minute showcase. Floor coaches call each phase."
      ],
      data: {
        eyebrow: "Workshop 6 · Capstone",
        heading: "Build and test an agent.",
        format: "Teams of 3",
        minutes: 135,
        output: "working agent, canvas and test log",
        steps: [
          "15 min · Pick a use-case card and complete the design canvas.",
          "75 min · Build it in Claude: skill, connector and an artifact for the output.",
          "25 min · Run the test pack. Fix the top two failures.",
          "20 min · Prepare a 3-minute showcase: problem, demo, test results, controls."
        ],
        success: ["The agent runs end to end on a test case", "At least 8 of 10 test cases pass", "Canvas shows guardrails and checkpoints"].concat(WORKSHOP.on("microsoft") ? ["One slide on the Copilot Studio equivalent"] : []),
        materials: ["Use-case cards", "Agent design canvas", "Test pack", "Mock ERP MCP server"]
      }
    }
  ]
});
