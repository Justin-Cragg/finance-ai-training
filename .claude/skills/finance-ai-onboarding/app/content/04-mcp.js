/* M4 · MCP servers and connectors (75 min, includes W3 Connect and query)
 * NetSuite facts are from Oracle's AI Connector Service FAQ (Dec 2026). VERIFY before each delivery. */
WORKSHOP.chapter({
  id: "mcp",
  title: "MCP servers and connectors",
  short: "MCP",
  summary: "How Claude reaches your systems, what really happens in a call, and how to connect safely. <b>W3</b> Connect and query.",
  duration: "75 min",
  lede: "How an agent reaches the systems your work lives in, and how to keep that safe.",
  openerNotes: "By the end of this chapter everyone should be able to explain an MCP server to a client CFO in one sentence.",
  slides: [
    {
      layout: "statement",
      title: "MCP in one sentence",
      theme: "dark",
      notes: "Analogy: before USB-C every device had its own charger. MCP is one standard plug, so one connector to NetSuite works with Claude, Copilot Studio and any other MCP-compatible agent.",
      data: {
        eyebrow: "Model Context Protocol",
        text: "MCP is the <em>standard plug</em> that lets any AI use any system.",
        sub: "Build the connector once. Every MCP-compatible agent can use it."
      }
    },
    {
      layout: "sequence",
      title: "What happens in one call",
      theme: "dark",
      notes: [
        "Press → to send each message. Click any message to see what's inside, in plain English, with the raw request underneath.",
        "Key points: Claude first asks the server what tools exist (2–3); the server acts as a specific NetSuite role with its own permissions (5); Claude never sees the database, only what the tool returns (7).",
        "Values are illustrative. VERIFY tool names against the current NetSuite MCP Standard Tools SuiteApp."
      ],
      data: {
        eyebrow: "Under the hood",
        heading: "What actually happens <em>in one MCP call</em>.",
        actors: [
          { id: "you", label: "You", sub: "Finance officer", icon: "user" },
          { id: "claude", label: "Claude", sub: "The agent", logo: "claude" },
          { id: "mcp", label: "MCP server", sub: "NetSuite AI Connector", icon: "mcp" },
          { id: "erp", label: "NetSuite", sub: "The ERP", icon: "db" }
        ],
        messages: [
          { from: "you", to: "claude", label: "Which AP invoices are over 60 days?", detail: { title: "Your question", body: "A plain-language request. Nothing about NetSuite, SuiteQL or saved searches." } },
          { from: "claude", to: "mcp", label: "What tools do you have?", detail: { title: "Discover the tools", body: "When it connects, Claude asks the server to list its tools, with a description of each. That's how it knows what it can do.", raw: "{ \"method\": \"tools/list\" }" } },
          { from: "mcp", to: "claude", label: "Run SuiteQL, run report, get record…", detail: { title: "The menu", body: "Each tool comes with a name, a description and the inputs it needs. Claude reads the descriptions like a person reads a menu.", points: ["Run a saved search", "Run a read-only SuiteQL query", "Get, create or update a record"] } },
          { from: "claude", to: "mcp", label: "runSuiteQL(open bills > 60 days)", detail: { title: "The tool call", body: "Claude picks the tool and fills in its inputs. Here, a read-only query for open vendor bills older than 60 days.", raw: "{ \"method\": \"tools/call\",\n  \"params\": { \"name\": \"ns_runSuiteQL\",\n    \"arguments\": { \"query\": \"SELECT entity, tranid, amount, duedate FROM transaction WHERE type = 'VendBill' AND status = 'Open' AND duedate < SYSDATE - 60\" } } }" } },
          { from: "mcp", to: "erp", label: "Query as role “AI AP read-only”", detail: { title: "Permissions apply here", body: "The server runs the query as the NetSuite role you signed in with. It can see and do only what that role can.", risk: "Administrator roles can't connect. Design a least-privilege role for each agent." } },
          { from: "erp", to: "mcp", label: "14 rows", detail: { title: "NetSuite answers", body: "Fourteen open bills match. Large results are capped, so ask for summaries rather than every row." } },
          { from: "mcp", to: "claude", label: "Results", detail: { title: "Back to Claude", body: "Claude sees only the rows the tool returned. It never touches the database directly." } },
          { from: "claude", to: "you", label: "14 invoices, $182,400. Top 3 are…", detail: { title: "The answer", body: "A summary, the top items, and a note of which tool and query produced it, so you can check it." } }
        ]
      }
    },
    {
      layout: "cards",
      title: "Inside an MCP server",
      theme: "light",
      notes: "Most connectors participants meet only use tools. Resources and prompts are worth knowing about. Sign-in is where most set-up problems happen.",
      data: {
        eyebrow: "Inside the box",
        heading: "What an MCP server <em>offers</em>.",
        columns: 4,
        build: true,
        cards: [
          { icon: "tools", title: "Tools", body: "Actions the agent can take: run a report, read a record, create a bill." },
          { icon: "doc", title: "Resources", body: "Data it can read, such as files or reference tables." },
          { icon: "skills", title: "Prompts", body: "Ready-made instructions the server suggests for common tasks." },
          { icon: "shield", title: "Sign-in", body: "Who the agent acts as. Usually OAuth, tied to a role or user." }
        ],
        takeaway: "Local servers run on your laptop; <strong>remote</strong> servers run in the cloud and are what most connectors use."
      }
    },
    {
      layout: "cards",
      title: "Common connectors",
      theme: "dark",
      notes: [
        "A tour of the connectors most organisations use. Ask the room which of these they already have; those are the ones to connect first.",
        "Directory listings, names and plan availability change often. VERIFY each one in the connector directory before every delivery, and drop any your audience doesn't use. Connectors for systems not listed can be built once over MCP."
      ],
      data: {
        eyebrow: "In the directory",
        heading: "Common <em>connectors</em>.",
        columns: 4,
        cards: [
          { logos: ["sharepoint", "outlook", "teams"], title: "Microsoft 365", body: "Files, mail, calendars and Teams messages." },
          { logos: ["google-drive", "gmail", "google-calendar"], title: "Google Workspace", body: "Drive, Gmail and Calendar." },
          { logos: ["slack"], title: "Slack", body: "Search channels and threads, and post summaries." },
          { logos: ["notion", "confluence", "box"], title: "Docs and wikis", body: "Process notes, policies and shared documents." },
          { logos: ["jira", "asana"], title: "Work tracking", body: "Find tasks, raise tickets and update progress." },
          { logos: ["salesforce", "hubspot"], title: "CRM", body: "Customers, pipeline, contracts and renewals." },
          { logos: ["oracle", "xero", "quickbooks"], title: "ERP and accounting", body: "Ledgers, POs, invoices and journals, including the NetSuite AI Connector." },
          { logos: ["snowflake", "databricks"], title: "Data platforms", body: "Warehouses and lakehouses, for analysis at scale." }
        ],
        takeaway: "No connector? A developer can <strong>build one</strong>, once, for every agent."
      }
    },
    {
      layout: "diagram",
      title: "Claude and the NetSuite MCP",
      theme: "dark",
      notes: [
        "Recorded demo, as there's no NetSuite sandbox (videos.netsuiteMcp). Walk the flow with →; press T to show which anatomy part each box is.",
        "Stress the controls band: the role, sandbox first, and approvals for writes."
      ],
      data: {
        eyebrow: "Putting it together",
        level: 1,
        levelLabel: "Complexity",
        title: "Claude, NetSuite and a person in the loop",
        lede: "A read-heavy AP agent: it answers questions and drafts bills; a person approves anything that changes the ledger.",
        logos: ["claude", "mcp"],
        tags: "agent",
        tagButton: "Show anatomy",
        lanes: [
          { label: "People", nodes: [
            { id: "officer", title: "AP officer", sub: "Asks and reviews", icon: "user" },
            { id: "approver", title: "Approver", sub: "Approves writes", icon: "shield" }
          ] },
          { label: "Agent", nodes: [
            { id: "claude", title: "Claude", sub: "Reasons and plans", logo: "claude", tags: ["llm", "memory"] },
            { id: "skill", title: "AP skill", sub: "How we process bills", icon: "skills", tags: ["skills"] },
            { id: "kb", title: "AP policy", sub: "Project knowledge", icon: "knowledge", tags: ["knowledge"] }
          ] },
          { label: "Connection", nodes: [
            { id: "conn", title: "NetSuite AI Connector", sub: "MCP · OAuth 2.0", icon: "mcp", tags: ["tools"] }
          ] },
          { label: "Systems", nodes: [
            { id: "ns", title: "NetSuite", sub: "Role: AI AP read-only", icon: "db" }
          ] }
        ],
        controls: { label: "Controls", icon: "shield", items: ["Least-privilege role", "Sandbox first", "Approval before writes", "Connector logs reviewed"] },
        walkLabel: "Walk-through · press →",
        flow: [
          { path: ["officer", "claude"], label: "The officer asks for overdue bills and a draft for a new invoice." },
          { path: ["claude", "skill", "kb"], label: "Claude loads the AP skill and checks the policy for matching rules." },
          { path: ["claude", "conn", "ns"], label: "It queries NetSuite through the connector, as the read-only role." },
          { path: ["ns", "conn", "claude"], label: "Results come back; Claude prepares the answer and a draft bill." },
          { path: ["claude", "approver"], label: "Creating the bill needs approval, so a person reviews and allows it." }
        ]
      }
    },
    {
      layout: "split",
      title: "Connecting safely",
      theme: "light",
      notes: "These are the questions a client's IT and risk teams will ask. Participants should be able to answer them before suggesting any connector.",
      data: {
        eyebrow: "Before you connect",
        heading: "Every connection is <em>access</em>. Treat it that way.",
        left: { title: "Do", tone: "keep", items: ["Give each agent its own least-privilege role", "Start read-only; add writes one at a time", "Build and test in a sandbox first", "Require approval for anything that changes the ledger", "Review connector logs regularly"] },
        right: { title: "Watch for", tone: "fade", items: ["Connecting with an admin or personal super-user", "Prompt injection: instructions hidden in documents or records", "Data leaving the ERP under another provider's terms", "Large queries timing out or being capped", "Unapproved connectors from unknown publishers"] },
        takeaway: "If you wouldn't give a graduate that login, <strong>don't give it to an agent</strong>."
      }
    },
    {
      layout: "exercise",
      title: "W3 Connect and query",
      theme: "dark",
      notes: [
        "Pairs. Uses a pre-approved document connector and the mock ERP MCP server loaded with Kōwhai data (hosting to be confirmed; see the open items).",
        "Step 4 is deliberate: everyone should see an approval prompt before they leave this chapter."
      ],
      data: {
        eyebrow: "Workshop 3",
        heading: "Connect and query.",
        format: "Pairs",
        minutes: 30,
        output: "a question log",
        steps: [
          "Connect the document connector and the mock ERP server.",
          "Answer the five finance questions on the worksheet.",
          "For each, note which tools Claude called and check one figure yourself.",
          "Ask Claude to create a vendor bill. Read the approval prompt, then deny it."
        ],
        success: ["Five answers, each with the tool used", "One figure checked independently", "You saw and understood an approval prompt"],
        materials: ["Mock ERP MCP server (Kōwhai)", "W3 worksheet: five questions"]
      }
    }
  ]
});
