/* Administering Claude (about 50 min, day 2). Turn it off with config.chapters.admin = false.
 * For the people who will run Claude for a team or organisation: roles, the admin console, Team versus
 * Enterprise, rollout and the controls to set on day one.
 * Admin settings move often and differ by plan. Every product fact here is marked VERIFY in the notes:
 * check the admin console and support.claude.com before each delivery. Setting names use the product's
 * own US spelling (Organization settings) where they quote the screen. */
(function () {
  /* The admin console's left navigation, recreated. VERIFY labels against Organization settings. */
  const ADMIN_NAV = [
    { k: "mem", label: "Members", icon: "team" }, { k: "roles", label: "Roles", icon: "user" }, { k: "id", label: "Identity", icon: "shield" },
    { k: "cap", label: "Capabilities", icon: "tools" }, { k: "conn", label: "Connectors", icon: "db" }, { k: "plug", label: "Plugins & skills", icon: "app" },
    { k: "spend", label: "Spend", icon: "clock" }, { k: "data", label: "Data and privacy", icon: "doc" }, { k: "an", label: "Analytics", icon: "search" }
  ];
  const admin = (navOn, crumb, sections, steps) => ({ type: "screen", app: "settings", title: "Claude · Organization settings",
    pane: { kind: "form", navTitle: "Organization", nav: ADMIN_NAV, navOn: "mem", crumb, sections }, steps: [{ nav: navOn, dur: 0.8 }].concat(steps) });

  WORKSHOP.chapter({
    id: "admin",
    title: "Administering Claude",
    short: "Administration",
    summary: "For the people who run Claude for a team: roles, the admin console, Team or Enterprise, and a rollout plan with the controls to set on day one.",
    duration: "50 min",
    lede: "Everything so far assumed someone had set Claude up well. This is how.",
    openerNotes: [
      "Most of the room will never open the admin console, but every team needs someone who does, and everyone should know what the controls are. Builders need to know which connectors and plugins they're allowed to use, and why.",
      "If the group has no admins in it, run the console tour and the policy exercise; skip Team versus Enterprise.",
      "VERIFY every setting name before each delivery: the admin console changes often and differs by plan."
    ],
    slides: [
      {
        layout: "screenDemo",
        title: "Who runs it",
        theme: "dark",
        notes: [
          "Press → four times. Stage 1 is the roster, 2 adds a person, 3 makes someone an Admin, 4 shows custom roles on Enterprise.",
          "Keep the Primary Owner to one accountable person, usually the head of finance systems or IT, and have at least two Owners so nobody is a single point of failure.",
          "VERIFY role names and what each can do: Organization settings > Members, and Roles on Enterprise. Custom roles are an Enterprise feature."
        ],
        data: {
          eyebrow: "Roles",
          heading: "Decide <em>who can change what</em>.",
          lede: "Most people are Users. A few Owners and Admins set the rules everyone else works within.",
          stages: [
            { label: "Four roles", caption: "<b>Primary Owner</b>: one accountable person. <b>Owners</b>: every setting and billing. <b>Admins</b>: people and most settings. <b>Users</b>: work within the rules." },
            { label: "Add people", caption: "Invite people one by one, or let them join through single sign-on." },
            { label: "Set a role", caption: "Give admin rights to as few people as can cover the work, and at least two of them." },
            { label: "Custom roles", caption: "On Enterprise, roles can also decide which <b>capabilities and models</b> each group gets." }
          ],
          takeaway: "Few owners, <strong>never just one</strong>. Everyone else is a User.",
          screen: admin("mem", "Organization settings › <b>Members</b>", [
            { title: "Members", sub: "6 of 25 seats used", rows: [
              { title: "Mere Tane", sub: "Head of finance systems", control: "tag", value: "Primary Owner" },
              { title: "James Liu", sub: "Financial controller", control: "tag", value: "Owner" },
              { title: "Aroha Ngata", sub: "Finance systems analyst", control: "select", k: "r-aroha", value: "User", done: "Admin" },
                            { title: "Priya Shah", sub: "Management accountant", control: "tag", value: "User", rk: "new", hidden: true },
              { title: "Invite people", sub: "By email, or let them join with single sign-on", control: "button", k: "inv", label: "Invite", done: "Invited" }
            ] },
            { title: "Roles", k: "rolesec", hidden: true, sub: "Enterprise · decide what each role can use", rows: [
              { title: "Finance · standard", sub: "Chat, Projects, approved connectors · Sonnet", control: "button", k: "ro1", label: "Edit", done: "Saved" },
              { title: "Finance · builders", sub: "Plus Cowork, plugins and skill creation · all models", control: "button", k: "ro2", label: "Edit", done: "Saved" }
            ] }
          ], [
            { stage: 1, hi: [], wait: 0.4 },
            { stage: 2, press: "inv", dur: 0.6 },
            { stage: 2, show: "new", wait: 0.8 },
            { stage: 3, hi: "r-aroha", dur: 0.5 },
            { stage: 3, press: "r-aroha", wait: 0.8 },
            { stage: 4, nav: "roles", dur: 0.6 },
            { stage: 4, show: "rolesec", dur: 0.6 },
            { stage: 4, press: "ro2", wait: 0.8 }
          ])
        }
      },
      {
        layout: "layerZoom",
        title: "The admin console",
        theme: "dark",
        notes: [
          "Click each card: a recreation of that part of the console plays. Click it again to close. Spend longest on Capabilities and Connectors: they decide what agents can do.",
          "Point out that most switches can be set for the whole organisation and then narrowed by role or group on Enterprise.",
          "VERIFY paths before each delivery. Known paths at time of writing: Organization settings > Members; Organization settings > Capabilities; Roles > [role] > Capabilities and Models tabs; Organization settings > Plugins & skills > Policy tab; Organization settings > Data and privacy (inference hooks, blocked sensitivity labels); Organization settings > Security posture; Analytics; Claude Code settings at claude.ai/admin-settings/claude-code. Desktop app policies can also be pushed through device management (MDM).",
          "VERIFY plan availability: SCIM, custom roles, audit logs, the Compliance API, custom data retention and model access by role are Enterprise features; Team has a smaller set."
        ],
        data: {
          eyebrow: "Organization settings",
          heading: "Seven places <em>an admin works</em>.",
          root: {
            title: "Admin console",
            columns: 7,
            children: [
              { title: "People", sub: "Who gets in", icon: "team",
                body: "Add people, give them roles and decide how they sign in. On Enterprise, accounts can be created and removed from your identity provider automatically.",
                facts: [{ label: "Sign-in", value: "Single sign-on, after you verify your email domain" }, { label: "Joining", value: "Invite, or create accounts on first sign-in (JIT)" }, { label: "Leavers", value: "SCIM removes access when HR does (Enterprise)" }],
                demo: admin("id", "Organization settings › <b>Identity</b>", [
                  { title: "Domains", rows: [{ title: "kowhai.co.nz", sub: "Verify with a DNS record", control: "button", k: "dom", label: "Verify", done: "Verified" }] },
                  { title: "Single sign-on", rows: [
                    { title: "Require SSO", sub: "Everyone signs in through your identity provider", control: "toggle", k: "sso" },
                    { title: "Provision users with SCIM", sub: "Create, update and remove accounts from your directory", control: "toggle", k: "scim" },
                    { title: "Groups", sub: "Sync groups from your directory to use in roles and limits", control: "button", k: "grp", label: "Sync", done: "4 groups" }
                  ] }
                ], [{ press: "dom", dur: 0.6 }, { hi: "sso", toggleOn: "sso" }, { hi: "scim", toggleOn: "scim" }, { press: "grp", wait: 0.8 }]) },
              { title: "Capabilities", sub: "What Claude can do", icon: "tools",
                body: "Switch whole features on or off for everyone: Cowork, file creation and code execution, web access, computer use, scheduled tasks and sharing, and whether people may let connector tools run without asking. On Enterprise you can narrow them by role.",
                facts: [{ label: "Network access", value: "Decide which websites code can reach" }, { label: "Approvals", value: "How often Claude asks before acting" }, { label: "Sharing", value: "Who can share chats and artifacts, and with whom" }],
                demo: admin("cap", "Organization settings › <b>Capabilities</b>", [
                  { title: "Features", rows: [
                    { title: "Cowork", sub: "Agent tasks in the desktop app", control: "toggle", k: "cw", on: true },
                    { title: "Code execution and file creation", sub: "Needed for skills, spreadsheets and documents", control: "toggle", k: "ce", on: true },
                    { title: "Network access for code", sub: "Allowed websites only", control: "select", k: "net", value: "All websites", done: "Allowlist" },
                    { title: "Allow “Always allow” for connector tools", sub: "Off: people must approve every connector action", control: "toggle", k: "aa", on: true },
                    { title: "Scheduled tasks", sub: "Tasks that run on their own", control: "toggle", k: "st" },
                    { title: "Public sharing of artifacts", sub: "Links anyone can open", control: "select", k: "sh", value: "Anyone", done: "Organisation only" }
                  ] }
                ], [{ hi: "net", dur: 0.4 }, { press: "net", dur: 0.6 }, { hi: "aa", dur: 0.8 }, { hi: "st", toggleOn: "st" }, { hi: "sh", dur: 0.4 }, { press: "sh", wait: 0.8 }]) },
              { title: "Connectors", sub: "Which systems", icon: "db",
                body: "Choose which connectors people may add, and for each tool, whether Claude can use it freely, must ask first, or is blocked. Tools that change records deserve more care than tools that read.",
                facts: [{ label: "Allowlist", value: "Only approved connectors appear for members" }, { label: "Per tool", value: "Always allow · Needs approval · Blocked" }, { label: "By role", value: "Different rules for builders and everyone else (Enterprise)" }],
                demo: admin("conn", "Organization settings › <b>Connectors</b> › ERP", [
                  { title: "ERP connector", sub: "Available to: <b>Finance · standard</b>, <b>Finance · builders</b>", rows: [
                    { title: "search_records", sub: "Reads records", control: "select", k: "t1", value: "Needs approval", done: "Always allow" },
                    { title: "get_trial_balance", sub: "Reads balances", control: "select", k: "t2", value: "Needs approval", done: "Always allow" },
                    { title: "create_journal", sub: "Changes records", control: "select", k: "t3", value: "Needs approval", done: "Needs approval" },
                    { title: "delete_record", sub: "Changes records", control: "select", k: "t4", value: "Needs approval", done: "Blocked" }
                  ] }
                ], [{ press: "t1", dur: 0.4 }, { press: "t2", dur: 0.4 }, { hi: "t3", dur: 0.6 }, { hi: [], press: "t4", wait: 0.8 }]) },
              { title: "Plugins", sub: "Plugins and skills", icon: "skills",
                body: "Give everyone the organisation's approved plugins and skills, and decide whether people can create and upload their own.",
                facts: [{ label: "Provisioned", value: "Plugins every member gets, kept up to date centrally" }, { label: "Personal skills", value: "On or off for members" }, { label: "Scanning", value: "Uploaded skills checked before use (Enterprise, beta)" }],
                demo: admin("plug", "Organization settings › <b>Plugins & skills</b> › Policy", [
                  { title: "Organisation plugins", rows: [
                    { control: "card", icon: "app", title: "Month-end close", sub: "Plugin · 4 skills · 2 commands · 1 hook", k: "p1", label: "Provision", done: "Provisioned" },
                    { control: "card", icon: "app", title: "AP processing", sub: "Plugin · 3 skills · ERP connector", k: "p2", label: "Provision", done: "Provisioned" }
                  ] },
                  { title: "Policy", rows: [
                    { title: "Members can create and upload skills", control: "toggle", k: "own", on: true },
                    { title: "Scan uploaded skills", sub: "Enterprise · beta", control: "toggle", k: "scan" }
                  ] }
                ], [{ press: "p1", dur: 0.5 }, { press: "p2", dur: 0.5 }, { hi: "scan", toggleOn: "scan", wait: 0.8 }]) },
              { title: "Spend", sub: "Models and spend", icon: "llm",
                body: "Choose which models people can pick, and set spend limits for the organisation, a group or one person. Efficient mode keeps everyday work on the faster, cheaper models.",
                facts: [{ label: "Models", value: "Allow or remove models, by role on Enterprise" }, { label: "Efficient mode", value: "Limits people to Sonnet and Haiku" }, { label: "Limits", value: "Monthly spend for the organisation, groups or members" }],
                demo: admin("spend", "Organization settings › <b>Spend</b>", [
                  { title: "Spend limits", sub: "Usage beyond seats, per month", rows: [
                    { title: "Organisation", control: "input", k: "l1", value: "NZD 4,000" },
                    { title: "Group · Finance · builders", control: "input", k: "l2", value: "NZD 150 per member" },
                    { title: "When a limit is reached", control: "select", k: "lim", value: "Stop usage", done: "Notify an Owner" }
                  ] },
                  { title: "Models", rows: [{ title: "Efficient mode", sub: "Limit members to Sonnet and Haiku", control: "toggle", k: "eff" }] }
                ], [{ type: "l1", dur: 0.6 }, { type: "l2", dur: 0.6 }, { press: "lim", dur: 0.5 }, { hi: "eff", toggleOn: "eff", wait: 0.8 }]) },
              { title: "Data", sub: "Retention and compliance", icon: "shield",
                body: "Decide how long chats are kept, who can export them and what can't be shared with Claude. Audit logs and the Compliance API let your security and risk teams see what happened.",
                facts: [{ label: "Retention", value: "Custom period, minimum 30 days (Enterprise)" }, { label: "Audit logs", value: "Who did what, and when" }, { label: "Labels", value: "Block files with chosen sensitivity labels" }],
                demo: admin("data", "Organization settings › <b>Data and privacy</b>", [
                  { title: "Retention", rows: [{ title: "Keep chats and files for", control: "select", k: "ret", value: "Indefinitely", done: "7 years" }] },
                  { title: "Protection", rows: [
                    { title: "Blocked sensitivity labels", sub: "Files with these labels can't be uploaded or read", control: "select", k: "lab", value: "None", done: "Highly confidential" },
                    { title: "Audit logs", sub: "Export to your security tools", control: "button", k: "aud", label: "Export", done: "Exported" },
                    { title: "Compliance API", sub: "Programmatic access for eDiscovery and monitoring", control: "tag", value: "Enterprise" }
                  ] }
                ], [{ press: "ret", dur: 0.5 }, { press: "lab", dur: 0.5 }, { press: "aud", wait: 0.8 }]) },
              { title: "Analytics", sub: "Is it working", icon: "search",
                body: "See who is using Claude, how often and for what, so you can find the teams that need help and the use cases worth sharing.",
                facts: [{ label: "Dashboards", value: "Active users, usage by feature and by group" }, { label: "Analytics API", value: "For your own reporting (Primary Owner sets it up)" }],
                demo: admin("an", "Organization settings › <b>Analytics</b>", [
                  { title: "Last 30 days", rows: [
                    { title: "Active members", control: "tag", value: "21 of 25" },
                    { title: "Most used", sub: "Projects · Month-end close plugin · ERP connector", control: "tag", value: "Finance" },
                    { title: "Least active group", sub: "Treasury: 1 of 4 members active", control: "button", k: "nudge", label: "View", done: "Opened" },
                    { title: "Analytics API key", sub: "Read-only, for your own dashboard", control: "button", k: "key", label: "Create key", done: "Created" }
                  ] }
                ], [{ hi: "nudge", dur: 0.5 }, { press: "nudge", dur: 0.5 }, { press: "key", wait: 0.8 }]) }
            ]
          },
          takeaway: "Set it <strong>once for everyone</strong>, then open it up by role."
        }
      },
      {
        layout: "compare",
        title: "Team or Enterprise",
        theme: "light",
        notes: [
          "For groups choosing a plan. Team suits smaller organisations that mainly need shared billing, single sign-on and basic controls. Enterprise adds the controls a risk or IT function will ask for.",
          "VERIFY every row before each delivery against claude.com/pricing and the admin documentation. At time of writing SCIM, custom roles, audit logs, the Compliance API, custom retention and model access by role were Enterprise features (partly from third-party summaries)."
        ],
        data: {
          eyebrow: "Choosing a plan",
          heading: "Team to start. <em>Enterprise to govern.</em>",
          columns: [
            { tier: "Smaller teams", title: "Team", logos: ["claude"] },
            { tier: "Larger or regulated organisations", title: "Enterprise", logos: ["claude"] }
          ],
          groups: [
            { label: "People and access", rows: [
              { label: "Single sign-on, domain verification", cells: [{ t: "Yes" }, { t: "Yes" }] },
              { label: "Automatic provisioning (SCIM)", cells: [{ t: "No" }, { t: "Yes" }] },
              { label: "Custom roles", cells: [{ t: "No" }, { t: "Yes" }] }
            ] },
            { label: "Control", rows: [
              { label: "Capabilities and connector rules", cells: [{ t: "For everyone" }, { t: "For everyone, or by role" }] },
              { label: "Model access", cells: [{ t: "For everyone" }, { t: "By role" }] },
              { label: "Spend limits", cells: [{ t: "Yes" }, { t: "Yes, by group and member" }] }
            ] },
            { label: "Compliance", rows: [
              { label: "Audit logs and Compliance API", cells: [{ t: "No" }, { t: "Yes" }] },
              { label: "Custom data retention", cells: [{ t: "No" }, { t: "Yes, minimum 30 days" }] }
            ] }
          ],
          takeaway: "If risk or IT will ask <strong>who did what, and when</strong>, you need Enterprise."
        }
      },
      {
        layout: "steps",
        title: "Rolling it out",
        theme: "dark",
        notes: [
          "Press → for each step. The common failure is skipping step 2: turning everything on for everyone, then trying to claw it back.",
          "A pilot of 5 to 10 people from different teams, for four to six weeks, is usually enough to find the use cases and the gaps.",
          "Measure with the Analytics dashboard plus two or three time-saved stories. VERIFY dashboard names."
        ],
        data: {
          eyebrow: "Rollout",
          heading: "Start small. <em>Widen on evidence.</em>",
          steps: [
            { title: "Pilot group", body: "5 to 10 people from different teams, with a named owner.", icon: "team" },
            { title: "Policies", body: "Capabilities, retention, sharing and spend set before day one.", icon: "shield" },
            { title: "Approved tools", body: "The first connectors and plugins, tested with least access.", icon: "tools" },
            { title: "Training", body: "This programme, plus your organisation's own rules.", icon: "skills" },
            { title: "Measure", body: "Usage, time saved and any incidents, after four to six weeks.", icon: "search" },
            { title: "Expand", body: "Widen access group by group, with what you learned.", icon: "flow" }
          ],
          takeaway: "Decide the rules <strong>before</strong> people arrive, not after."
        }
      },
      {
        layout: "split",
        title: "Day one and every month",
        theme: "light",
        notes: [
          "A checklist the room can take away. Ask: which of these does your organisation already have an owner for?",
          "VERIFY that each item exists on the group's plan before handing this out."
        ],
        data: {
          eyebrow: "Admin checklist",
          heading: "Set these on <em>day one</em>. Review them <em>monthly</em>.",
          left: { title: "On day one", tone: "keep", items: ["Single sign-on and a verified domain", "At least two Owners", "Capabilities on or off, with network access limited", "Approved connectors, with change tools set to Needs approval", "Data retention and sharing settings", "Spend limits and who is told when one is reached"] },
          right: { title: "Every month", tone: "keep", items: ["Members and leavers, and who has admin rights", "Usage by group: who needs help", "New connectors and plugins people have asked for", "Spend against limits", "Audit log exceptions", "Product changes since last month"] },
          takeaway: "Admin isn't a set-up task. <strong>It's a monthly habit.</strong>"
        }
      },
      {
        layout: "exercise",
        title: "Draft your Claude policy",
        theme: "dark",
        notes: [
          "Tabletop exercise in groups of three or four, 15 minutes. No laptops needed: one page per group.",
          "Give each group a different organisation to play if the room is from one team: a 20-person finance team; a 400-person distributor; a regulated lender.",
          "Debrief: each group reads out their two hardest decisions. Push on connectors that can change records and on who approves new plugins."
        ],
        data: {
          eyebrow: "Exercise",
          heading: "Draft your organisation's Claude policy.",
          format: "Groups of 3 or 4, tabletop",
          minutes: 15,
          output: "a one-page policy",
          steps: [
            "Who owns Claude, who are the admins, and who approves new connectors and plugins?",
            "Which capabilities are on for everyone, which for builders only, and which are off?",
            "For one connector you'd use, which tools are allowed, which must ask, and which are blocked?",
            "What data must never go in, how long is it kept, and how will you know if the rules are working?"
          ],
          success: ["Every decision has an owner", "At least one tool is set to Needs approval", "A measure you'd review monthly"],
          materials: ["One-page policy canvas", "Admin checklist from the last slide", "Kōwhai organisation profile"]
        }
      },
      {
        layout: "check",
        title: "Admin check",
        theme: "light",
        notes: [
          "One scenario at a time: let the room vote, press → for the answer, → again for the next.",
          "Questions map to: 1 connector rules, 2 spend limits, 3 leavers and provisioning, 4 sharing and rollout.",
          "VERIFY the settings each answer depends on before each delivery."
        ],
        data: {
          eyebrow: "Check your understanding",
          heading: "Four situations <em>an admin will meet</em>.",
          oneAtATime: true,
          questions: [
            {
              q: "Your AP team wants the ERP connector. Its tools can search suppliers, read bills, create draft bills and approve payments. How do you set it up?",
              options: ["Allow every tool: the AP team are trusted", "Block the connector until IT builds a read-only version", "Allow the read tools, set draft bills to Needs approval, and block payment approval", "Allow everything, and use audit logs to check afterwards"],
              answer: 2,
              why: "Set each tool by what it can change. Reading is low risk; drafting needs a person to confirm; approving payments stays with people and your existing controls. Audit logs tell you what happened, they don't prevent it."
            },
            {
              q: "On the second-to-last working day of the month, a management accountant hits their spend limit halfway through the flux commentary. What should already be in place?",
              options: ["Nothing: they should wait until next month", "A rule that tells an Owner when a limit is reached, so they can lift it for the close", "No limits at all for finance staff", "One shared login for the finance team, with a higher limit"],
              answer: 1,
              why: "Limits protect the budget, but they shouldn't stop month-end. Decide in advance who is told and who can raise a limit. Shared logins break the audit trail and the terms of use."
            },
            {
              q: "A contractor who built two of your team's plugins finished last Friday. On Monday you find their account is still active. What would have prevented this?",
              options: ["Deleting their plugins", "Asking contractors to sign out when they leave", "Single sign-on with SCIM, so access ends when the directory account is disabled", "A monthly reminder to check the member list"],
              answer: 2,
              why: "With SCIM, leaving your directory removes Claude access automatically. A monthly review is a good backstop, but on its own it leaves weeks of access open. The plugins can stay: move ownership to someone still there."
            },
            {
              q: "A team lead wants their team to share dashboards as public links with an external auditor, and wants it turned on for everyone tomorrow. What's the best answer?",
              options: ["Turn on public sharing for the whole organisation", "Refuse: nothing leaves the organisation", "Keep sharing within the organisation, and give the auditor access another way that's logged and can be revoked", "Let them export the dashboards as screenshots instead"],
              answer: 2,
              why: "Public links can be forwarded and are hard to track. Share outside the organisation through a route your policy allows, logged and with an end date, rather than opening public sharing for everyone because of one request."
            }
          ]
        }
      }
    ]
  });
})();
