# Finance AI training

Deloitte-branded interactive browser decks for the Finance AI programme, packaged as Claude skills.

## Building with AI in finance (onboarding)

A two-day, in-person programme that takes finance and operations people from how models work to a working, tested finance agent, without coding. It lives at [.claude/skills/ai-training-claude-workshop](.claude/skills/ai-training-claude-workshop/SKILL.md).

| | Module | Workshop |
|---|---|---|
| Day 1 | How AI really works · Anatomy of an agent · Claude in depth · MCP servers and connectors · Skills | W1 Prompting lab · W2 Build an artifact · W3 Connect and query · W4 Write your own skill |
| Day 2 | Plugins · Scheduled tasks, hooks and subagents · Microsoft 365 Copilot and Copilot Studio · Design, test and control · The next wave | W5 Package, schedule and guard · W6 Capstone: build and test an agent · Showcase |
| Client | NetSuite and the AI Connector (off by default; turn on in `config.js`) | |

### Run

```powershell
.\.claude\skills\ai-training-claude-workshop\scripts\launch.ps1            # local server + app window
.\.claude\skills\ai-training-claude-workshop\scripts\launch.ps1 -Kiosk     # fullscreen
.\.claude\skills\ai-training-claude-workshop\scripts\launch.ps1 -Stop      # stop server
```

You can also open `.claude/skills/ai-training-claude-workshop/app/index.html` directly. The deck scales to any screen size.

**Controls:** → / Space / clicker next · ← back · 1–9 module · O overview · N notes · F fullscreen · L light/dark/mixed · B black screen · ? help · T / R timer on exercise slides · click steps, bars, messages and layers for detail, Esc to close.

### Where things live

- `app/config.js`: event details, presenters, demo recordings, module switches per group
- `app/content/*.js`: all slide content and speaker notes (fields in `references/content-schema.md`)
- `app/assets/media/`: demo recordings and photos

## Workshop kit

[.claude/skills/deloitte-workshop](.claude/skills/deloitte-workshop/SKILL.md) is the same engine and design system as a reusable kit for new workshops, including the interactive layouts (process map, drill-down chart, sequence, zoomable layers, chat replay, conversation branches, brief comparison, file walkthrough, timed exercise, knowledge check).

To use either skill in every project, copy its folder to `~/.claude/skills/`.
