---
name: ai-training-claude-workshop
description: Run, present, tailor or edit the two-day "Building with AI in finance" onboarding deck for finance and operations people, delivered internally or to clients (for example a NetSuite client). Covers Claude in depth (Projects, artifacts, MCP, skills, plugins, subagents, hooks, scheduled tasks, administering Claude), agent design and controls, and the next wave of always-on agents, with hands-on workshops; an optional Microsoft Copilot module can be switched on. Use when asked to launch or present this training, switch modules on or off for a group, prepare a client delivery, add or change slides, set the demo recordings, or screenshot it. For a new workshop on a different topic, use the deloitte-workshop skill.
---

# Finance AI onboarding deck

A two-day, in-person programme in the Deloitte workshop style. It is built on the same engine as `deloitte-workshop`, plus a fixed 1920×1080 canvas that scales to any screen and eight interactive layouts (process map, drill-down chart, sequence, zoomable layers, chat replay, file walkthrough, exercise with timer, knowledge check).

```
<skill-dir>/
  app/                 the deck (open app/index.html, or launch it)
    config.js          event, presenters, demo recordings, module switches
    content/NN-*.js    one file per module; all copy and speaker notes live here
  scripts/launch.ps1|.sh   serve + open in an app window
  scripts/screenshot.mjs   headless screenshots + console-error check
  references/          content-schema.md (every field), design-guide.md, engine.md
```

## Modules

| File | Module | Time | Workshop |
|---|---|---|---|
| 01-welcome | How AI really works | 75 min | W1 Prompting lab |
| 02-anatomy | Anatomy of an agent (five parts, where each comes from in Claude, architecture diagram) | 45 min | |
| 03-claude | Claude in depth (Projects, memory, artifacts, Code vs Cowork) | 110 min | W2 Build an artifact |
| 04-mcp | MCP servers and connectors | 75 min | W3 Connect and query |
| 05-skills | Skills, including using a skill by name or / (ends day 1) | 100 min | W4 Write your own skill |
| 06-plugins | Plugins: commands, subagents and hooks (starts day 2) | 60 min | |
| 06-when-to-use | When to use what: where context lives, and prompt vs memory vs Project vs skill vs plugin (chapter id `choose`) | 15 min | |
| 07-automation | Scheduled tasks: the Scheduled page, setting up by chat or manually, cloud or your computer, approvals, fresh-start prompts | 80 min | W5 Package, schedule and guard |
| 08-admin | Administering Claude: roles, admin console, Team or Enterprise, rollout, policy exercise (`chapters.admin`) | 50 min | Policy tabletop (15 min) |
| 08-microsoft | Microsoft 365 Copilot and Copilot Studio (off by default: Claude-only for now) | 60 min | recorded build-along |
| 09-design | Design, test and control | 3 hours | W6 Capstone |
| 10-netsuite | NetSuite and the AI Connector (client module, off by default) | 60 min | |
| 11-next-wave | The next wave, and close | 45 min | Showcase |

The outline, open items and materials list are in the Claude Doc "Finance AI onboarding: programme outline".

## Tailoring a delivery

- **Turn modules on or off** in `config.js` → `chapters`. The default is Claude-only (`microsoft: false`): set `microsoft: true` for a Copilot version, which also brings back the Microsoft platform views in the anatomy, the "same parts" slide and the Copilot Studio capstone lines (content uses `requires: "microsoft"` and `WORKSHOP.on("microsoft")`). For a NetSuite client set `netsuite: true`. Set `admin: false` to drop the Administering Claude module for groups with no admins. The agenda, chapter numbers and rail update themselves.
- **Client name:** set `event.client`, and swap the Kōwhai sample company in exercises if the client supplies its own data.
- **Plans differ per group.** Every Claude feature is assumed available. Before a delivery, check which the group's plan has and hide or adjust slides that don't apply.
- **No live sandboxes.** There is no Copilot Studio environment or ERP sandbox. Copilot Studio and NetSuite are shown with recordings (`config.videos`), and W3 and W6 use a mock ERP MCP server. Hosting for that server is an open item.
- **Recordings:** drop MP4s into `app/assets/media/` and set `videos.<key>.src`. Empty sources show a placeholder.

## Presenting

```powershell
& "<skill-dir>/scripts/launch.ps1"              # server + app window
& "<skill-dir>/scripts/launch.ps1" -Chapter 4   # jump to a module
& "<skill-dir>/scripts/launch.ps1" -Kiosk       # fullscreen
& "<skill-dir>/scripts/launch.ps1" -Stop
```

On macOS or Linux: `bash <skill-dir>/scripts/launch.sh <skill-dir>/app [chapter]` (no arguments opens module 1). Opening `app/index.html` directly also works (MP4s included).

Controls: **→ / Space / clicker** next, **←** back, **1–9** module, **O** overview, **N** notes, **F** fullscreen, **L** colour mode (mixed, all dark, all light), **B** black screen, **?** help. On exercise slides **T** starts and pauses the timer and **R** resets it. On interactive slides, click a step, bar, message or layer to open its detail; **Esc** closes it.

## Editing

- Change only `app/content/*.js` and `app/config.js`. Look fields up in `references/content-schema.md`.
- Product facts (Claude, Copilot, NetSuite, the new agents) date quickly. They are marked `VERIFY` in the speaker notes: re-check them before each delivery.
- Illustrative numbers (hours, test results, sample data) are labelled as illustrative on the slide. Keep them that way.
- NZ English throughout.
- Engine fixes that future workshops should get go into `deloitte-workshop/template/` as well; the two copies are independent.

## Verify after a change

Above 900px wide the deck renders the same 1920×1080 canvas at every size, so one screenshot size is enough for layout; spot-check 1366×768 for legibility.

```bash
node "<skill-dir>/scripts/screenshot.mjs" <skill-dir> <scratch>/shots --all --size=1920x1080
```

Read the PNGs for clipping, and fix any console errors the script prints. Walk interactive slides with → as well, since their builds change what is on screen.
