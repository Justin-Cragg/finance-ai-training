/* Gallery: the interactive layouts (js/interactive.js). Sample content from the Finance AI onboarding deck; replace or delete. */
WORKSHOP.chapter({
  "id": "interactive-plus",
  "title": "Interactive templates",
  "short": "Interactive",
  "summary": "Process maps, drill-down charts, sequences, zoomable layers, chat replays and branches, brief comparisons, file walkthroughs, exercises and checks.",
  "duration": "15 min",
  "slides": [
    {
      "layout": "processMap",
      "title": "From process to agent",
      "theme": "dark",
      "notes": [
        "Gallery sample of the processMap layout. Fields: references/content-schema.md → Interactive layouts.",
        "Press → to walk the AP exception process. For each step ask the room: agent, person or system? Click a step to see the answer and why."
      ],
      "data": {
        "eyebrow": "Start with the process",
        "heading": "Map it first. Then decide <em>who does each step</em>.",
        "lanes": [
          "People",
          "Agent",
          "Systems"
        ],
        "steps": [
          {
            "id": "inv",
            "title": "Invoice arrives",
            "sub": "Email to AP inbox",
            "kind": "system",
            "lane": 2,
            "icon": "mail",
            "detail": {
              "system": "AP mailbox",
              "body": "Supplier invoices arrive as PDF attachments."
            }
          },
          {
            "id": "read",
            "title": "Read and code",
            "sub": "Extract and suggest GL",
            "kind": "agent",
            "lane": 1,
            "detail": {
              "body": "The agent extracts supplier, amount and lines, and suggests coding from past invoices.",
              "points": [
                "Repetitive, rule-based: good agent work"
              ]
            }
          },
          {
            "id": "match",
            "title": "Three-way match",
            "sub": "PO, receipt, invoice",
            "kind": "agent",
            "lane": 1,
            "icon": "check",
            "detail": {
              "body": "Matches to the PO and goods receipt within tolerance.",
              "points": [
                "Tolerance comes from the AP skill"
              ]
            }
          },
          {
            "id": "dec",
            "title": "Within tolerance?",
            "sub": "2% or $500",
            "kind": "decision",
            "lane": 1,
            "next": [
              "draft",
              "exc"
            ],
            "labels": {
              "draft": "yes",
              "exc": "no"
            },
            "detail": {
              "body": "The rule decides the route. No judgement needed."
            }
          },
          {
            "id": "draft",
            "title": "Draft bill",
            "sub": "In the ERP",
            "kind": "system",
            "lane": 2,
            "icon": "db",
            "col": 4,
            "next": [
              "approve"
            ],
            "detail": {
              "system": "ERP",
              "body": "A draft vendor bill, linked to the PO.",
              "risk": "Draft only: posting needs approval."
            }
          },
          {
            "id": "exc",
            "title": "Exception",
            "sub": "Explain and route",
            "kind": "agent",
            "lane": 0,
            "icon": "flow",
            "col": 4,
            "next": [
              "approve"
            ],
            "detail": {
              "body": "The agent explains the mismatch and routes it to the right person with the evidence attached."
            }
          },
          {
            "id": "approve",
            "title": "Approve",
            "sub": "Under delegations",
            "kind": "control",
            "lane": 0,
            "icon": "shield",
            "col": 5,
            "detail": {
              "actor": "AP lead",
              "body": "A person approves under the delegations policy.",
              "risk": "Segregation of duties: preparer and approver differ."
            }
          }
        ]
      }
    },
    {
      "layout": "drillChart",
      "title": "Where automation pays",
      "theme": "dark",
      "notes": [
        "Gallery sample of the drillChart layout. Fields: references/content-schema.md → Interactive layouts.",
        "Click a bar to drill into it; click a task for which feature removes the effort. Esc or the breadcrumb goes back up."
      ],
      "data": {
        "eyebrow": "Illustrative",
        "heading": "Hours per month-end, and <em>what takes them away</em>.",
        "suffix": " h",
        "valueLabel": "Hours per close",
        "totalLabel": "Total",
        "rootLabel": "Month-end close",
        "data": [
          {
            "label": "Reconciliations",
            "value": 46,
            "highlight": true,
            "children": [
              {
                "label": "Bank",
                "value": 18,
                "detail": {
                  "body": "Daily scheduled matching leaves only exceptions.",
                  "points": [
                    "Feature: scheduled task",
                    "Remaining effort: reviewing exceptions"
                  ]
                }
              },
              {
                "label": "Intercompany",
                "value": 14,
                "detail": {
                  "body": "A skill pairs balances and drafts eliminations.",
                  "points": [
                    "Feature: skill + ERP connector"
                  ]
                }
              },
              {
                "label": "Balance sheet",
                "value": 14,
                "detail": {
                  "body": "Preparer and reviewer subagents draft and check each rec.",
                  "points": [
                    "Feature: subagents"
                  ]
                }
              }
            ]
          },
          {
            "label": "Accruals and journals",
            "value": 32,
            "highlight": true,
            "children": [
              {
                "label": "Contractor accruals",
                "value": 12,
                "detail": {
                  "body": "From approved timesheets, as draft journals.",
                  "points": [
                    "Feature: skill + schedule",
                    "Control: approval hook"
                  ]
                }
              },
              {
                "label": "Recurring journals",
                "value": 10,
                "detail": {
                  "body": "Prepared on schedule and posted after approval.",
                  "points": [
                    "Feature: scheduled task + hook"
                  ]
                }
              },
              {
                "label": "Adjustments",
                "value": 10,
                "detail": {
                  "body": "Still judgement-heavy; the agent drafts support only."
                }
              }
            ]
          },
          {
            "label": "Variance commentary",
            "value": 24,
            "children": [
              {
                "label": "Draft commentary",
                "value": 16,
                "detail": {
                  "body": "The flux-commentary skill drafts it in board-pack style.",
                  "points": [
                    "Feature: skill"
                  ]
                }
              },
              {
                "label": "Review and edit",
                "value": 8,
                "detail": {
                  "body": "Stays with people. Faster because the draft is consistent."
                }
              }
            ]
          },
          {
            "label": "Reporting pack",
            "value": 18,
            "children": [
              {
                "label": "Build the pack",
                "value": 12,
                "detail": {
                  "body": "Assembled from approved numbers by a command.",
                  "points": [
                    "Feature: plugin command"
                  ]
                }
              },
              {
                "label": "Sign-off",
                "value": 6,
                "detail": {
                  "body": "Stays with people."
                }
              }
            ]
          }
        ],
        "source": "Illustrative figures for training. Not a benchmark."
      }
    },
    {
      "layout": "sequence",
      "title": "What happens in one call",
      "theme": "dark",
      "notes": [
        "Gallery sample of the sequence layout. Fields: references/content-schema.md → Interactive layouts.",
        "Press → to send each message. Click any message to see what's inside, in plain English, with the raw request underneath."
      ],
      "data": {
        "eyebrow": "Under the hood",
        "heading": "What actually happens <em>in one MCP call</em>.",
        "actors": [
          {
            "id": "you",
            "label": "You",
            "sub": "Finance officer",
            "icon": "user"
          },
          {
            "id": "claude",
            "label": "Claude",
            "sub": "The agent",
            "logo": "claude"
          },
          {
            "id": "mcp",
            "label": "MCP server",
            "sub": "NetSuite AI Connector",
            "icon": "mcp"
          },
          {
            "id": "erp",
            "label": "NetSuite",
            "sub": "The ERP",
            "icon": "db"
          }
        ],
        "messages": [
          {
            "from": "you",
            "to": "claude",
            "label": "Which AP invoices are over 60 days?",
            "detail": {
              "title": "Your question",
              "body": "A plain-language request. Nothing about NetSuite, SuiteQL or saved searches."
            }
          },
          {
            "from": "claude",
            "to": "mcp",
            "label": "What tools do you have?",
            "detail": {
              "title": "Discover the tools",
              "body": "When it connects, Claude asks the server to list its tools, with a description of each. That's how it knows what it can do.",
              "raw": "{ \"method\": \"tools/list\" }"
            }
          },
          {
            "from": "mcp",
            "to": "claude",
            "label": "Run SuiteQL, run report, get record…",
            "detail": {
              "title": "The menu",
              "body": "Each tool comes with a name, a description and the inputs it needs. Claude reads the descriptions like a person reads a menu.",
              "points": [
                "Run a saved search",
                "Run a read-only SuiteQL query",
                "Get, create or update a record"
              ]
            }
          },
          {
            "from": "claude",
            "to": "mcp",
            "label": "runSuiteQL(open bills > 60 days)",
            "detail": {
              "title": "The tool call",
              "body": "Claude picks the tool and fills in its inputs. Here, a read-only query for open vendor bills older than 60 days.",
              "raw": "{ \"method\": \"tools/call\",\n  \"params\": { \"name\": \"ns_runSuiteQL\",\n    \"arguments\": { \"query\": \"SELECT entity, tranid, amount, duedate FROM transaction WHERE type = 'VendBill' AND status = 'Open' AND duedate < SYSDATE - 60\" } } }"
            }
          },
          {
            "from": "mcp",
            "to": "erp",
            "label": "Query as role “AI AP read-only”",
            "detail": {
              "title": "Permissions apply here",
              "body": "The server runs the query as the NetSuite role you signed in with. It can see and do only what that role can.",
              "risk": "Administrator roles can't connect. Design a least-privilege role for each agent."
            }
          },
          {
            "from": "erp",
            "to": "mcp",
            "label": "14 rows",
            "detail": {
              "title": "NetSuite answers",
              "body": "Fourteen open bills match. Large results are capped, so ask for summaries rather than every row."
            }
          },
          {
            "from": "mcp",
            "to": "claude",
            "label": "Results",
            "detail": {
              "title": "Back to Claude",
              "body": "Claude sees only the rows the tool returned. It never touches the database directly."
            }
          },
          {
            "from": "claude",
            "to": "you",
            "label": "14 invoices, $182,400. Top 3 are…",
            "detail": {
              "title": "The answer",
              "body": "A summary, the top items, and a note of which tool and query produced it, so you can check it."
            }
          }
        ]
      }
    },
    {
      "layout": "layerZoom",
      "title": "Where Claude lives",
      "theme": "dark",
      "notes": [
        "Gallery sample of the layerZoom layout. Fields: references/content-schema.md → Interactive layouts.",
        "Click a surface to zoom into it; Esc or the breadcrumb zooms back out."
      ],
      "data": {
        "eyebrow": "The Claude family",
        "heading": "One assistant. <em>Several places</em> to use it.",
        "root": {
          "title": "Claude",
          "children": [
            {
              "title": "Claude apps",
              "sub": "Web, desktop and mobile",
              "icon": "app",
              "body": "The everyday way in: chat, Projects, artifacts, connectors and research, the same on every device.",
              "points": [
                "Chats for one-off questions",
                "Projects for standing context",
                "Artifacts for documents, pages and tools",
                "Connectors to your other systems"
              ],
              "children": [
                {
                  "title": "Chat",
                  "sub": "Ask, draft, analyse",
                  "icon": "llm",
                  "body": "A single conversation. Upload files, ask questions, iterate on a draft."
                },
                {
                  "title": "Projects",
                  "sub": "Standing context",
                  "icon": "knowledge",
                  "body": "Shared instructions and files that every chat in the Project starts with. One per engagement or workstream."
                },
                {
                  "title": "Artifacts",
                  "sub": "Things you can keep",
                  "icon": "doc",
                  "body": "Documents, dashboards, decks and small apps that Claude builds beside the chat and you can share."
                }
              ]
            },
            {
              "title": "Cowork",
              "sub": "Claude working on your computer",
              "icon": "team",
              "body": "An agent in the desktop app that works through multi-step tasks on your files and apps, checking in before anything important.",
              "points": [
                "Works in folders you choose",
                "Runs longer tasks in the background",
                "Uses skills, plugins and connectors",
                "Can run on a schedule"
              ]
            },
            {
              "title": "Claude in your apps",
              "sub": "Excel, PowerPoint, Chrome",
              "icon": "tools",
              "body": "Claude inside the tools finance already uses: analysing a workbook in Excel, building slides in PowerPoint, or acting in the browser.",
              "points": [
                "Excel: explain, build and check models",
                "PowerPoint: draft and restyle decks",
                "Chrome: read pages and fill forms"
              ]
            },
            {
              "title": "Claude Code",
              "sub": "For building software",
              "icon": "flow",
              "body": "A coding agent for developers, in the terminal, IDE and web. Powerful, but built for people who read and change code.",
              "points": [
                "Reads and edits whole code bases",
                "Runs commands and tests",
                "The engine behind many agent builds"
              ]
            }
          ]
        }
      }
    },
    {
      "layout": "chatReplay",
      "title": "From prompt to dashboard",
      "theme": "dark",
      "notes": [
        "Gallery sample of the chatReplay layout. Fields: references/content-schema.md → Interactive layouts.",
        "Press → to replay. The dashboard on the right builds as the conversation goes."
      ],
      "data": {
        "eyebrow": "Prompt to artifact",
        "heading": "Describe it. <em>Refine it.</em> Share it.",
        "window": "Claude · Kōwhai flux analysis",
        "messages": [
          {
            "role": "user",
            "text": "Using the March and prior-year TBs in this Project, build me a flux dashboard I can share with the controller."
          },
          {
            "role": "tool",
            "tool": "Analyse data",
            "text": "TB_Mar.xlsx, TB_Mar_PY.xlsx",
            "result": "1,240 accounts matched"
          },
          {
            "role": "artifact",
            "title": "Kōwhai flux dashboard",
            "text": "Interactive page · v1"
          },
          {
            "role": "assistant",
            "text": "Here's v1: headline movements, then the largest variances. Revenue and freight stand out."
          },
          {
            "role": "user",
            "text": "Add a materiality filter at $50k and let me click a line to see its accounts."
          },
          {
            "role": "artifact",
            "title": "Kōwhai flux dashboard",
            "text": "v2 · materiality filter and drill-down"
          }
        ],
        "side": {
          "type": "artifact",
          "title": "Kōwhai flux dashboard",
          "blocks": [
            {
              "at": 3,
              "kpis": [
                {
                  "label": "Revenue",
                  "value": "$4.82m",
                  "delta": "+12.1%"
                },
                {
                  "label": "Gross margin",
                  "value": "38.4%",
                  "delta": "-1.2 pts"
                },
                {
                  "label": "Opex",
                  "value": "$1.96m",
                  "delta": "+6.3%"
                }
              ]
            },
            {
              "at": 3,
              "bars": [
                {
                  "label": "Revenue",
                  "value": "+$520k",
                  "pct": 100
                },
                {
                  "label": "Freight",
                  "value": "+$148k",
                  "pct": 28
                },
                {
                  "label": "Wages",
                  "value": "+$96k",
                  "pct": 18
                },
                {
                  "label": "Rent",
                  "value": "-$12k",
                  "pct": 3
                }
              ],
              "title": "Largest movements"
            },
            {
              "at": 6,
              "text": "<strong>v2:</strong> lines under $50k hidden · click any line to drill to account level"
            }
          ]
        }
      }
    },
    {
      "layout": "chatBranches",
      "title": "When a prompt goes wrong",
      "theme": "dark",
      "notes": [
        "Gallery sample of the chatBranches layout. Fields: references/content-schema.md."
      ],
      "data": {
        "eyebrow": "Getting it right",
        "heading": "Fix the prompt, <em>not the answer</em>.",
        "window": "Claude · March commentary",
        "startLabel": "A weak first answer",
        "messages": [
          {
            "role": "user",
            "text": "Write up the variances for March."
          },
          {
            "role": "assistant",
            "text": "Overall, March was a positive month. Revenue increased compared with the prior period and some expense lines changed. Margins remained broadly stable…",
            "tag": "Vague: no figures, no drivers"
          }
        ],
        "options": [
          {
            "label": "Piling on corrections",
            "tone": "avoid",
            "icon": "spark",
            "title": "Pile on corrections",
            "body": "Reply “no, more detail”, then “compare to last March”, then “only big lines”…",
            "effect": "Every bad draft stays in the window. You pay to re-read it all, and it keeps steering.",
            "messages": [
              {
                "role": "user",
                "text": "Write up the variances for March."
              },
              {
                "role": "assistant",
                "text": "Overall, March was a positive month. Revenue increased…",
                "tag": "Still in context"
              },
              {
                "role": "user",
                "text": "No, more detail please."
              },
              {
                "role": "assistant",
                "text": "Certainly. In more detail, revenue increased by a moderate amount…",
                "tag": "Still in context"
              },
              {
                "role": "user",
                "text": "Compare to last March, not February. Only big lines."
              },
              {
                "role": "assistant",
                "text": "Compared with last March, revenue increased by 12%…",
                "tag": "Four drafts in, still guessing the format"
              }
            ]
          },
          {
            "label": "Retry",
            "icon": "arrow",
            "title": "Retry",
            "body": "Ask for a new answer to the same prompt.",
            "effect": "Good for a one-off wobble. A vague prompt just gets a different vague answer.",
            "messages": [
              {
                "role": "user",
                "text": "Write up the variances for March."
              },
              {
                "role": "assistant",
                "text": "March results were mixed. Revenue was up on February, while several cost lines moved…",
                "ver": "2 / 2",
                "hot": true
              }
            ]
          },
          {
            "label": "Edit your message",
            "icon": "doc",
            "title": "Edit your message",
            "body": "Improve the prompt and resend it.",
            "effect": "The weak answer leaves the context. The arrows let you go back to the earlier version.",
            "messages": [
              {
                "role": "user",
                "text": "Draft March variance commentary for the Kōwhai board pack. Compare with last March. Lines over $50k only, one sentence each with the driver. Flag anything you can't explain.",
                "ver": "2 / 2",
                "edited": true,
                "hot": true
              },
              {
                "role": "assistant",
                "text": "Revenue +$520k (12%): Hollis contract from January. Freight +$148k (31%): fuel surcharges. Consulting +$62k: no driver found in the GL, please confirm.",
                "hot": true
              }
            ]
          },
          {
            "label": "Branch from a good point",
            "icon": "flow",
            "title": "Branch from a good point",
            "body": "Edit an earlier message to carry on from there.",
            "effect": "Everything after that point stays on the old branch, out of the context.",
            "messages": [
              {
                "role": "user",
                "text": "Draft March variance commentary for the board pack…"
              },
              {
                "role": "assistant",
                "text": "Revenue +$520k (12%): Hollis contract… (good draft)"
              },
              {
                "role": "user",
                "text": "Try it against budget instead.",
                "out": true,
                "tag": "Old branch"
              },
              {
                "role": "assistant",
                "text": "Against budget, revenue is…",
                "out": true,
                "tag": "Old branch"
              },
              {
                "role": "user",
                "text": "Keep last March as the comparison and cut it to five lines for the CFO.",
                "ver": "2 / 2",
                "edited": true,
                "hot": true
              },
              {
                "role": "assistant",
                "text": "Five lines, against last March: Revenue +$520k (12%), Hollis contract…",
                "hot": true
              }
            ]
          }
        ],
        "takeaway": "If the answer is wrong, the brief usually is. <strong>Edit the prompt</strong>; don't argue with the answer."
      }
    },
    {
      "layout": "briefCompare",
      "title": "Poor brief, strong brief",
      "theme": "light",
      "notes": [
        "Gallery sample of the briefCompare layout. Fields: references/content-schema.md."
      ],
      "data": {
        "eyebrow": "Briefing in practice",
        "heading": "Same task. <em>Different brief.</em>",
        "weak": {
          "label": "Poor brief",
          "prompt": "Can you do the variance commentary for March?",
          "output": "Revenue increased compared with the prior period, mainly due to higher sales. Expenses also increased, reflecting general cost pressures. Overall the result was favourable and the business remains in a strong position.",
          "verdict": "Plausible, generic and unusable: no figures, no drivers, no idea which comparison or audience."
        },
        "strong": {
          "label": "Strong brief",
          "segments": [
            {
              "part": "role",
              "text": "You're a management accountant preparing the monthly board pack."
            },
            {
              "part": "context",
              "text": "Kōwhai is a NZ manufacturer; attached are the March TB and last March's pack."
            },
            {
              "part": "task",
              "text": "Draft variance commentary for March against last March,"
            },
            {
              "part": "format",
              "text": "lines over $50k only, one sentence each with the amount, % and driver, in a table."
            },
            {
              "part": "examples",
              "text": "Match the tone of last year's commentary."
            },
            {
              "part": "checks",
              "text": "Don't guess a driver: flag any you can't find in the GL, and check totals tie to the TB."
            }
          ],
          "outputList": [
            "<b>Revenue +$520k (12%)</b>: Hollis contract, started January.",
            "<b>Freight +$148k (31%)</b>: fuel surcharges across all carriers.",
            "<b>Wages +$96k (8%)</b>: two new production roles from February.",
            "<b>Consulting +$62k</b>: no driver found in the GL. Please confirm."
          ],
          "verdict": "Usable as a first draft: figures tie, drivers sourced, and the one gap is flagged, not invented."
        },
        "parts": [
          {
            "id": "role",
            "label": "Role",
            "why": "Sets the standard and vocabulary: a management accountant writes for a board, not a textbook."
          },
          {
            "id": "context",
            "label": "Context",
            "why": "The model can only use what it's given. Without the TB and last year's pack, figures and tone are guesses."
          },
          {
            "id": "task",
            "label": "Task",
            "why": "Names the comparison. “Variances” alone could mean budget, last month or last year."
          },
          {
            "id": "format",
            "label": "Format",
            "why": "A threshold and a shape: you get a table you can paste, not three paragraphs to rework."
          },
          {
            "id": "examples",
            "label": "Examples",
            "why": "Pointing to a good example is faster and more precise than describing a style."
          },
          {
            "id": "checks",
            "label": "Checks",
            "why": "Gives it permission to say “I don't know”. That's what turns a made-up driver into a flagged one."
          }
        ],
        "partsHint": "Press → to see what each part of the strong brief changed."
      }
    },
    {
      "layout": "filePeek",
      "title": "Inside SKILL.md",
      "theme": "dark",
      "notes": [
        "Gallery sample of the filePeek layout. Fields: references/content-schema.md → Interactive layouts.",
        "Press → to light up each part of the file. Click a callout to jump to it."
      ],
      "data": {
        "eyebrow": "Anatomy of a skill",
        "heading": "One folder. One file. <em>Plain English.</em>",
        "file": "SKILL.md",
        "path": "flux-commentary/",
        "lines": [
          "---",
          "name: flux-commentary",
          "description: Draft month-end variance commentary for the",
          "  board pack. Use when asked for flux, variance or",
          "  movement commentary on a trial balance or P&L.",
          "---",
          "",
          "# Flux commentary",
          "",
          "## Steps",
          "1. Load the current and prior-period trial balances.",
          "2. Apply materiality from `references/materiality.md`.",
          "3. For each material line, find the driver in the",
          "   GL detail before writing anything.",
          "4. Write one sentence per line: what moved, by how",
          "   much, and why. No speculation.",
          "5. Run `scripts/tie_out.py` and fix any difference.",
          "",
          "## House style",
          "- NZ English. Amounts in $000s, one decimal.",
          "- Favourable movements first.",
          "",
          "## Checks",
          "- Totals tie to the TB.",
          "- Flag anything you could not explain."
        ],
        "callouts": [
          {
            "lines": [
              1,
              6
            ],
            "title": "Name and description",
            "body": "Claude reads only this until the skill is needed. The description says what it does and when to use it."
          },
          {
            "lines": [
              8,
              17
            ],
            "title": "The steps",
            "body": "The procedure, in order, as you'd brief a new team member."
          },
          {
            "lines": [
              12,
              12
            ],
            "title": "Reference files",
            "body": "Detail Claude opens only when a step needs it, such as materiality thresholds."
          },
          {
            "lines": [
              17,
              17
            ],
            "title": "Scripts",
            "body": "Optional code for exact work, like a tie-out. Claude runs it rather than doing the maths itself."
          },
          {
            "lines": [
              19,
              25
            ],
            "title": "Style and checks",
            "body": "How the output should look, and what must be true before it's handed over."
          }
        ]
      }
    },
    {
      "layout": "exercise",
      "title": "W1 Prompting lab",
      "theme": "light",
      "notes": [
        "Gallery sample of the exercise layout. Fields: references/content-schema.md → Interactive layouts.",
        "Pairs. Prompts and rubric are in the participant workbook and pinned in the cohort Project."
      ],
      "data": {
        "eyebrow": "Workshop 1",
        "heading": "Prompting lab.",
        "format": "Pairs",
        "minutes": 30,
        "output": "best prompt per task",
        "steps": [
          "Open the cohort Project and pick up the three weak prompts.",
          "Run each one on the Kōwhai data and score the output with the rubric.",
          "Improve the prompt using the six parts. Run and score again.",
          "Do three rounds, then post your best prompt for each task to the Project."
        ],
        "success": [
          "Each score improves from round 1 to round 3",
          "Your prompt states role, context, format and checks",
          "You can say why the last change helped"
        ],
        "materials": [
          "Cohort Project with the Kōwhai dataset",
          "Prompt lab pack and scoring rubric"
        ]
      }
    },
    {
      "layout": "check",
      "title": "Knowledge check",
      "theme": "dark",
      "notes": [
        "Gallery sample of the check layout. Fields: references/content-schema.md → Interactive layouts.",
        "Press → to reveal each answer, or let the room vote and click their choice."
      ],
      "data": {
        "eyebrow": "Quick check",
        "heading": "Three questions before we move on.",
        "questions": [
          {
            "q": "Claude gives a precise revenue figure you didn't provide. What's the most likely explanation?",
            "options": [
              "It looked it up in your ERP",
              "It generated a plausible number",
              "It remembered it from last week"
            ],
            "answer": 1,
            "why": "Without a tool or a file, a figure is generated, not retrieved. Ask for the source."
          },
          {
            "q": "Which part of a prompt most often fixes a vague answer?",
            "options": [
              "Saying please",
              "More context about the task",
              "Writing in capitals"
            ],
            "answer": 1,
            "why": "The model can only use what's in the window. Context is the lever."
          },
          {
            "q": "Why start a fresh chat for a new task?",
            "options": [
              "Old chats expire",
              "To keep irrelevant context out of the window",
              "It's required for security"
            ],
            "answer": 1,
            "why": "Irrelevant history costs time and can steer the answer."
          }
        ]
      }
    }
  ]
});
