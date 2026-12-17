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
      layout: "layerZoom",
      title: "Inside an MCP server",
      theme: "dark",
      notes: [
        "Click each card to open it: a recreation shows that part as it appears in Claude, with a Kōwhai example. Walk them in order.",
        "Most connectors people meet only offer tools. Resources and prompts are worth recognising when a server has them. Sign-in is where most set-up problems happen, and it decides what everything else can see.",
        "Local servers run on your laptop; remote servers run in the cloud and are what most connectors use.",
        "Recreations, not recordings. VERIFY before each delivery: where resources appear (the + menu, Add from …), how server prompts show in the / menu, and the sign-in screens, which differ by connector."
      ],
      data: {
        eyebrow: "Inside the box",
        heading: "What an MCP server <em>offers</em>.",
        hint: "Click a part to see an example in Claude",
        root: {
          title: "ERP connector · MCP server",
          columns: 4,
          children: (function () {
            const NAV = [{ k: "sk", label: "Skills", icon: "skills" }, { k: "cn", label: "Connectors", icon: "mcp" }, { k: "pl", label: "Plugins", icon: "app" }];
            return [
              { title: "Tools", sub: "Actions it can take", icon: "tools", teaser: "Actions Claude can take: run a report, read a record, draft a bill.",
                body: "Named actions Claude can call, each with a description and the inputs it needs. Claude reads the list like a menu and picks the right one for your request.",
                facts: [{ label: "Example", value: "search_bills, get_trial_balance, create_journal" }, { label: "You control", value: "Always allow, Always ask or Blocked, per tool" }],
                demo: { type: "seq", items: [
                  { type: "screen", app: "web", title: "Claude · Customize", badge: "1 · What it offers",
                    pane: { kind: "form", navTitle: "Customize", nav: NAV, navOn: "sk", crumb: "Customize › Connectors › <b>ERP</b> › Tools", sections: [
                      { title: "Read-only tools", rows: [
                        { title: "search_bills", sub: "Find supplier bills by supplier, date or status", control: "tag", value: "Read", rk: "t1" },
                        { title: "get_trial_balance", sub: "Trial balance for an entity and period", control: "tag", value: "Read", rk: "t2" }
                      ] },
                      { title: "Write tools", rows: [
                        { title: "create_journal", sub: "Draft a journal entry", control: "tag", value: "Write", rk: "t3" }
                      ] }
                    ] },
                    steps: [{ nav: "cn", dur: 0.8 }, { hi: "t1", wait: 0.8 }] },
                  { type: "screen", app: "claude", badge: "2 · Claude uses it", crumb: "Kōwhai · FY27", chatTitle: "Overdue bills", steps: [
                    { user: "Which supplier bills are more than 60 days overdue?" },
                    { tool: "ERP · search_bills", kind: "connector", sub: "status: open · due before 15 Oct", result: "48 bills" },
                    { say: "<strong>48 bills, $154k</strong>. The two largest suppliers make up 40% of it.", table: { cols: ["Supplier", "$k", "Bills"], rows: [["Tūī Freight", "38", "9"], ["Harbour Packaging", "24", "6"]] } }
                  ] }
                ] } },
              { title: "Resources", sub: "Data it can share", icon: "doc", teaser: "Reference data Claude can read, such as the chart of accounts.",
                body: "Read-only data the server makes available, such as the chart of accounts or the supplier list. You add a resource to a chat, like attaching a file, and it always comes straight from the system.",
                facts: [{ label: "Example", value: "Chart of accounts, supplier master, close calendar" }, { label: "Good for", value: "Reference data that changes, so nobody uploads a stale copy" }],
                demo: { type: "seq", items: [
                  { type: "screen", app: "web", title: "Claude", badge: "1 · Add it to a chat",
                    pane: { kind: "form", navTitle: "+ Add to chat", nav: [{ k: "up", label: "Upload a file", icon: "doc" }, { k: "erp", label: "Add from ERP", icon: "db" }, { k: "sp", label: "Add from SharePoint", icon: "knowledge" }], navOn: "up", crumb: "+ › <b>Add from ERP</b>", sections: [
                      { title: "Resources", sub: "Read-only data this server shares", rows: [
                        { title: "Chart of accounts", sub: "1,240 accounts · live", control: "button", k: "r1", label: "Add", done: "Added" },
                        { title: "Supplier master", sub: "612 suppliers · live", control: "button", k: "r2", label: "Add", done: "Added" },
                        { title: "Close calendar FY27", sub: "Dates and owners", control: "button", k: "r3", label: "Add", done: "Added" }
                      ] }
                    ] },
                    steps: [{ nav: "erp", dur: 0.8 }, { press: "r1", wait: 0.8 }] },
                  { type: "screen", app: "claude", badge: "2 · Claude reads it", crumb: "Kōwhai · FY27", chatTitle: "Coding check", steps: [
                    { user: "Are these March journals coded to the right accounts?", files: ["Chart of accounts (ERP)", "Journals_Mar.xlsx"] },
                    { tool: "Read Chart of accounts", kind: "connector", sub: "ERP resource", result: "1,240 accounts" },
                    { say: "Three lines look miscoded: freight on account 6120 (Repairs) should be <strong>6150 Freight inwards</strong>, per the chart of accounts." }
                  ] }
                ] } },
              { title: "Prompts", sub: "Ready-made requests", icon: "skills", teaser: "Ready-made requests the server suggests, such as a month-end checklist.",
                body: "Requests the server's makers have written for common jobs. They appear in Claude's / menu with the server's name, so you can start a well-formed request in one click.",
                facts: [{ label: "Example", value: "/erp:month-end-status, /erp:supplier-statement" }, { label: "Versus a skill", value: "A prompt starts a request; a skill teaches Claude the whole method" }],
                demo: { type: "screen", app: "claude", badge: "In the / menu", crumb: "Kōwhai · FY27", chatTitle: "Month-end status",
                  slash: [{ k: "q1", cmd: "/erp:month-end-status", desc: "Open items for a period", by: "ERP" }, { k: "q2", cmd: "/erp:supplier-statement", desc: "Reconcile a supplier statement", by: "ERP" }, { k: "q3", cmd: "/flux-commentary", desc: "Variance commentary", by: "Skill" }],
                  steps: [
                    { slash: "q1", dur: 2 },
                    { user: "/erp:month-end-status March" },
                    { tool: "ERP · month-end-status", kind: "connector", sub: "Server prompt", result: "6 open items" },
                    { say: "Six items are open for March: two unposted accruals, three unreconciled bank accounts and the intercompany sign-off." }
                  ] } },
              { title: "Sign-in", sub: "Who it acts as", icon: "shield", teaser: "Who Claude acts as in the system: usually you, with your role.",
                body: "When you connect, you sign in to the system itself. Claude then acts as that login, so it can see and do only what that role allows. That's why the role matters more than any instruction.",
                facts: [{ label: "Example", value: "Signed in as role “AI AP read-only”" }, { label: "Usually", value: "OAuth: sign in once, revoke any time in Settings" }],
                demo: { type: "seq", items: [
                  { type: "screen", app: "web", noRail: true, title: "Sign in · ERP", badge: "1 · Connect", pane: { kind: "page", url: "login.erp.example.com/oauth", title: "Allow Claude to access ERP?", fields: [{ k: "u", label: "User", value: "mere.tane@kowhai.co.nz" }, { k: "ro", label: "Role", value: "AI AP read-only" }], button: "Allow", done: "Connected" }, steps: [{ type: ["u", "ro"] }, { press: "submit", wait: 0.8 }] },
                  { type: "screen", app: "claude", badge: "2 · Only what the role allows", crumb: "Kōwhai · FY27", chatTitle: "Pay run", steps: [
                    { user: "Approve this week's supplier pay run." },
                    { tool: "ERP · approve_payment", kind: "connector", sub: "Role: AI AP read-only", result: "Not permitted" },
                    { say: "I can't: the role this connector signs in with is read-only, so the ERP refused. The pay run needs an approver in the ERP." }
                  ] }
                ] } }
            ];
          })()
        },
        takeaway: "Tools <strong>act</strong>, resources <strong>inform</strong>, prompts <strong>start</strong>, sign-in <strong>limits</strong>."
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
      layout: "screenDemo",
      title: "Setting tool permissions",
      theme: "dark",
      notes: [
        "Press → four times. This is where each person decides, tool by tool, what Claude may do through a connector without asking.",
        "The three settings: Always allow (Claude uses the tool without asking), Always ask (Claude asks you each time; it used to be called Needs approval) and Blocked (Claude can't use it). On Team and Enterprise an admin can set these for the whole organisation under Organization settings > Connectors > the connector > Tools, and people can't override them. Tools come in two groups, read-only and write or delete, and you can set a whole group at once or one tool inside it.",
        "Rule of thumb: read tools can be Always allow once you trust the connector; anything that changes records stays Always ask; anything you'd never want done is Blocked.",
        "Owners can stop people using Always allow for connector tools at all (Organization settings > Capabilities), which the admin module covers.",
        "Recreation, not a recording. VERIFY before each delivery: the path (Customize > Connectors > the connector > Tool permissions), the labels, the default for a new connector, and the group names."
      ],
      data: {
        eyebrow: "Tool permissions",
        heading: "You decide what it can do <em>without asking</em>.",
        lede: "Every connector lists its tools. For each one, choose whether Claude can use it freely, must ask you first, or can't use it at all.",
        stages: [
          { label: "Open the connector", caption: "<b>Customize › Connectors</b>, choose the connector, then its tool permissions." },
          { label: "Reading: Always allow", caption: "Looking things up changes nothing, so let Claude do it without asking." },
          { label: "Changing: Always ask", caption: "Anything that creates or updates a record waits for you to allow it." },
          { label: "Never: Blocked", caption: "Tools you'd never want used, such as deleting records, are switched off." }
        ],
        takeaway: "Reads run freely. <strong>Writes wait for you.</strong>",
        screen: { type: "screen", app: "web", title: "Claude · Customize",
          pane: { kind: "form", navTitle: "Customize", nav: [{ k: "sk", label: "Skills", icon: "skills" }, { k: "conn", label: "Connectors", icon: "db" }, { k: "pl", label: "Plugins", icon: "app" }], navOn: "sk",
            crumb: "Customize › Connectors › <b>ERP</b> › Tool permissions",
            sections: [
              { title: "Read-only tools", sub: "Look up records and reports. Change nothing.", rows: [
                { title: "All read-only tools", control: "select", k: "g1", value: "Always ask", done: "Always allow", options: ["Always allow", "Always ask", "Blocked"] },
                { title: "search_records", sub: "Find bills, suppliers and journals", control: "select", k: "r1", value: "Always ask", done: "Always allow" },
                { title: "run_report", sub: "Run a saved report, such as AP ageing", control: "select", k: "r2", value: "Always ask", done: "Always allow" }
              ] },
              { title: "Write and delete tools", sub: "Create, change or remove records.", rows: [
                { title: "create_journal", sub: "Draft a journal entry", control: "select", k: "w1", value: "Always ask", done: "Always ask" },
                { title: "update_supplier", sub: "Change supplier details", control: "select", k: "w2", value: "Always ask", done: "Always ask" },
                { title: "delete_record", sub: "Delete a transaction or record", control: "select", k: "w3", value: "Always ask", done: "Blocked", options: ["Always allow", "Always ask", "Blocked"] }
              ] }
            ] },
          steps: [
            { stage: 1, nav: "conn", dur: 0.9 },
            { stage: 2, open: "g1", dur: 1.1 },
            { stage: 2, press: ["g1", "r1", "r2"], wait: 0.6 },
            { stage: 3, hi: ["w1", "w2"], wait: 1 },
            { stage: 4, hi: [], open: "w3", dur: 1.1 },
            { stage: 4, press: "w3", wait: 0.8 }
          ] }
      }
    },
    {
      layout: "screenDemo",
      title: "Tool permissions in a chat",
      theme: "dark",
      notes: [
        "Press → four times: the same three settings, as they feel in a chat.",
        "Stage 1: the read tool runs without a prompt. Stage 2: Claude stops and asks before drafting the journal; pause here and point at the buttons. Stage 3: Allow once lets this one through; Always allow would change the setting for next time. Stage 4: the blocked tool isn't used at all, and Claude says so.",
        "Point out that approving is a control only if people read what they approve. The prompt shows the tool and what it will send: read it.",
        "Recreation with Kōwhai sample data. VERIFY the approval prompt's wording and buttons before each delivery."
      ],
      data: {
        eyebrow: "Tool permissions",
        heading: "What each setting <em>feels like</em>.",
        lede: "Same connector, same chat. Claude reads freely, stops to ask before it changes anything, and won't touch a blocked tool.",
        stages: [
          { label: "Always allow", caption: "The search runs straight away. You see that it ran, and what it returned." },
          { label: "Always ask", caption: "Claude stops and shows you the tool and what it will send. Nothing happens until you choose." },
          { label: "You decide", caption: "<b>Allow once</b> lets this one through. <b>Always allow</b> changes the setting. <b>Deny</b> stops it." },
          { label: "Blocked", caption: "Claude can't use the tool, so it tells you and suggests another way." }
        ],
        takeaway: "Approving is a control <strong>only if you read it</strong>.",
        screen: { type: "screen", app: "claude", crumb: "Kōwhai · FY27", chatTitle: "March freight accrual",
          steps: [
            { stage: 1, user: "Is there any March freight from Tūī Freight that's been delivered but not billed yet?" },
            { stage: 1, tool: "ERP · search_records", kind: "connector", sub: "Always allow", result: "6 deliveries, 4 bills" },
            { stage: 1, say: "Two March deliveries, <strong>$48,200</strong> in total, have no bill yet. I'll draft an accrual." },
            { stage: 2, approve: "Claude wants to use <b>create_journal</b> from ERP", sub: "Dr Freight 48,200 · Cr Accrued expenses 48,200 · status Draft", buttons: ["Deny", "Allow once", "Always allow"], pick: 1, done: "Allowed once", hold: true, dur: 1 },
            { stage: 3, decide: true, tool: "ERP · create_journal", kind: "connector", sub: "Approved by you", result: "Draft JE-1043" },
            { stage: 4, user: "Also delete the duplicate Tūī Freight bill from February." },
            { stage: 4, say: "I can't: <b>delete_record</b> is blocked for this connector. The duplicate is BILL-2291; I've added it to the AP exceptions list for someone to remove." }
          ] }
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
