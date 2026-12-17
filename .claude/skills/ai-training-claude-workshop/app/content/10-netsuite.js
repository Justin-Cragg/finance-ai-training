/* NetSuite module (client deliveries). Off by default: set chapters.netsuite = true in config.js,
 * and usually chapters.microsoft = false. Replaces M8 for a NetSuite client.
 * Facts from Oracle's NetSuite AI Connector Service FAQ (checked Dec 2026):
 * https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_4160616848.html
 * VERIFY every point before each delivery; this service changes often. */
WORKSHOP.chapter({
  id: "netsuite",
  title: "Building agents on NetSuite",
  short: "NetSuite",
  summary: "Claude, the NetSuite AI Connector and the set-up decisions that matter.",
  duration: "60 min",
  lede: "Your processes, your ERP, and what to get right before the first agent goes live.",
  openerNotes: "Client module. Replace the illustrative processes on the last slide with the client's own prioritised list before delivery.",
  slides: [
    {
      layout: "video",
      title: "Demo: Claude and NetSuite",
      theme: "dark",
      notes: "Recorded demo (videos.netsuiteMcp), or live in the client's sandbox if they have provided access.",
      data: {
        video: "netsuiteMcp",
        kicker: "Demo",
        title: "Claude querying NetSuite through MCP",
        body: "A plain-language question, a SuiteQL query behind the scenes, and an answer with its source.",
        logos: ["claude", "mcp"],
        watchFor: ["Signing in: the role the connector uses", "The tool Claude chooses, and why", "The approval step before any record changes"]
      }
    },
    {
      layout: "sequence",
      title: "Signing in and acting",
      theme: "dark",
      notes: [
        "Press → to play. Click a message for detail.",
        "From the Oracle FAQ: OAuth 2.0 authorisation code grant with PKCE; the connection acts as a non-administrator role with the MCP Server Connection and OAuth 2.0 Access Tokens permissions. VERIFY."
      ],
      data: {
        eyebrow: "Set-up",
        heading: "Who the agent <em>acts as</em> is the key decision.",
        actors: [
          { id: "user", label: "Finance user", sub: "Signs in once", icon: "user" },
          { id: "claude", label: "Claude", sub: "The agent", logo: "claude" },
          { id: "ns", label: "NetSuite", sub: "AI Connector Service", icon: "db" }
        ],
        messages: [
          { from: "user", to: "claude", label: "Connect NetSuite", detail: { title: "Add the connector", body: "The user adds the NetSuite connector using the account's MCP server address." } },
          { from: "claude", to: "ns", label: "Sign in (OAuth 2.0)", detail: { title: "OAuth sign-in", body: "The user signs in to NetSuite and chooses a role. Administrator roles can't be used.", risk: "Design a custom least-privilege role for each agent." } },
          { from: "ns", to: "claude", label: "Access token for role “AI AP”", detail: { title: "A token, not a password", body: "Claude receives a token limited to that role's permissions. It never sees the password." } },
          { from: "claude", to: "ns", label: "Run saved search: open POs", detail: { title: "Read", body: "Standard tools include saved searches, reports, read-only SuiteQL and record actions." } },
          { from: "claude", to: "user", label: "Create this vendor bill?", detail: { title: "Approval before writes", body: "Record changes are possible, so the agent asks first and a person decides." } },
          { from: "claude", to: "ns", label: "Create vendor bill (approved)", detail: { title: "Write", body: "Created as the signed-in role, and visible in NetSuite's logs." } }
        ]
      }
    },
    {
      layout: "cards",
      title: "What the connector can do",
      theme: "light",
      notes: "From the MCP Standard Tools SuiteApp. Custom tools can be added with SuiteScript and SDF if the client needs something specific. VERIFY.",
      data: {
        eyebrow: "Standard tools",
        heading: "What Claude can do <em>in NetSuite</em>.",
        columns: 4,
        cards: [
          { icon: "db", title: "Records", body: "Read, create, update and transform records, within the role's permissions." },
          { icon: "search", title: "Searches and reports", body: "List and run saved searches and reports." },
          { icon: "doc", title: "SuiteQL", body: "Read-only queries across the data the role can see." },
          { icon: "tools", title: "Custom tools", body: "Built with SuiteScript and SDF for client-specific actions." }
        ]
      }
    },
    {
      layout: "split",
      title: "Set-up considerations",
      theme: "dark",
      notes: "These are the points to agree with the client's NetSuite administrator and risk team before any build. VERIFY against the current Oracle documentation.",
      data: {
        eyebrow: "Before the first agent",
        heading: "Get these right <em>before you build</em>.",
        left: { title: "Decide", tone: "keep", items: ["A custom role per agent, least privilege", "Which records each agent may change", "Sandbox first, then production", "Which concurrency limits to allocate to the integration", "Who reviews the connector logs, and how often"] },
        right: { title: "Be aware", tone: "fade", items: ["Administrator roles can't connect", "Concurrency limits are shared with other integrations", "Large queries are capped (roughly 5,000 rows per call)", "Data sent to Claude falls under Anthropic's terms", "Accounting periods aren't supported for reports"] },
        takeaway: "The connector is free. <strong>The role design is the work.</strong>"
      }
    },
    {
      layout: "processMap",
      title: "Your processes, mapped",
      theme: "dark",
      notes: "ILLUSTRATIVE. Replace with the client's prioritised processes before delivery. Each step shows where an agent fits and the role it would need.",
      data: {
        eyebrow: "Your priorities",
        heading: "Where agents fit <em>in your processes</em>.",
        lanes: ["Procure to pay", "Record to report", "Order to cash"],
        steps: [
          { title: "Invoice capture", sub: "Read, code, match", kind: "agent", lane: 0, col: 0, next: [], detail: { body: "Extract and match vendor invoices; draft bills.", meta: [], points: ["Role: AP read + draft bill"] } },
          { title: "Exception routing", sub: "Explain and route", kind: "agent", lane: 0, col: 1, next: [], detail: { points: ["Role: AP read-only"] } },
          { title: "Bank reconciliation", sub: "Daily, scheduled", kind: "agent", lane: 1, col: 0, next: [], detail: { points: ["Role: Banking read + match"] } },
          { title: "Flux commentary", sub: "Month-end", kind: "agent", lane: 1, col: 1, next: [], detail: { points: ["Role: GL read-only"] } },
          { title: "Close tracker", sub: "Status and chasers", kind: "agent", lane: 1, col: 2, next: [], detail: { points: ["Role: Tasks read/write"] } },
          { title: "Collections", sub: "Prioritise and draft", kind: "agent", lane: 2, col: 0, next: [], detail: { points: ["Role: AR read-only"] } },
          { title: "Credit holds", sub: "Recommend only", kind: "control", lane: 2, col: 1, next: [], detail: { body: "Recommendation only; a person applies the hold.", points: ["Role: AR read-only"] } }
        ]
      }
    }
  ]
});
