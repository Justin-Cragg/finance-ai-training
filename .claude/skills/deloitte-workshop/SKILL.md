---
name: deloitte-workshop
description: Build a new Deloitte-branded interactive workshop deck on any topic, using the same engine, design system and animations as the CFO AI workshop. It's a browser-based, offline-capable slide deck with cinematic transitions, build steps, speaker notes, an interactive concept "explorer", animated process diagrams, comparison grids, stats, timelines, demo videos and more. Use when asked to create, scaffold, draft or storyboard a workshop, briefing, masterclass, client session or presentation in the Deloitte workshop style; to turn notes or a brief into a workshop deck; to add or change slides, layouts or chapters in a deck made from this template; or to run, present or screenshot one. For the Finance AI onboarding training itself, use the ai-training-claude-workshop skill.
---

# Deloitte workshop kit

This kit is a reusable engine plus a design system for interactive workshop decks:
- **Look:** Deloitte black and white with a green accent, Open Sans and STIX type.
- **Motion:** word-mask headline reveals, chapter zoom-and-blur transitions, ghosted build steps, and blueprint-style interactive diagrams.
- **Presenting:** a clicker-friendly deck with speaker notes, an overview and deep links.
- **Scaling:** every slide is laid out on a fixed 1920×1080 canvas that scales to fit any screen, so a deck that fits once fits everywhere.
- **Interactive layouts:** a zoomable process map, drill-down charts, message sequences, zoomable layers, chat replays, conversation branches, brief comparisons, file walkthroughs, timed exercises and knowledge checks (gallery chapter 4).

A workshop is a folder you **copy from `template/`**. Its content is plain data in `config.js` and `content/*.js`, so you write content, not code.

```
<skill-dir>/
  template/                  ← copied into every new workshop (engine + brand + starter "layout gallery")
    index.html               shell; the <script> list of content files is the only part you edit
    config.js                event, presenters, videos, chapter switches, locale
    content/00-models.js     shared models for the explorer, diagram tags and icon rows
    content/01-…js           one file per chapter: WORKSHOP.chapter({ … })
    js/ css/ vendor/ assets/ engine, styles, GSAP + fonts, logos (don't edit for content work)
  scripts/new-workshop.ps1|.sh   scaffold a workshop folder
  scripts/launch.ps1|.sh         serve + open a workshop in an app window
  scripts/screenshot.mjs         headless screenshots + console-error check (verification)
  references/content-schema.md   every layout's fields, models, demos, diagram, config  ← read before writing content
  references/design-guide.md     brand, layout chooser, story arc, writing rules, motion  ← read before planning
  references/engine.md           internals: adding a layout or demo type, updating the kit
```

## Workflow for a new workshop

### 1. Brief

Get, or infer from the user's material, the following:
- topic and audience;
- the **one outcome** the room should leave with;
- duration;
- presenters;
- the client, if any;
- any demos or videos;
- the 4–6 chapter headings.

Ask only for what you can't reasonably infer. Presenter names and the outcome are worth confirming.

### 2. Scaffold

Unless the user names a location, create the workshop at `./workshops/<slug>/` in the current project.

```powershell
& "<skill-dir>/scripts/new-workshop.ps1" -Dest ./workshops/<slug> -Title "<Title>" -Audience "<Audience line>" -Subtitle "<One-line promise>"
```

On macOS or Linux, run `bash <skill-dir>/scripts/new-workshop.sh ./workshops/<slug> "<Title>" "<Audience>"`.

The new folder starts with a **layout gallery**: sample content that shows every layout. Launch it once if the user wants to see what's available.

### 3. Storyboard first

Read `references/design-guide.md`, then propose a chapter-by-chapter outline with a layout per slide. Use the "Choosing a layout" table and the story arc in that file. Get a quick nod from the user on the outline before writing everything, unless they asked you to just build it.

### 4. Write the content

Read `references/content-schema.md`.

1. **Replace the gallery files.** Rewrite `content/01-intro.js`, then create one file per chapter, named `NN-name.js`. Delete gallery chapters you don't use.
2. **Update the script list.** Edit the `<script src="content/…">` lines in `index.html` to match the files, in order.
3. **Explorer models.** If the topic has a "parts of a whole" concept, model it in `content/00-models.js` with `WORKSHOP.model(...)`. Use it in an `explorer` slide, and optionally in `explorerMap`, `diagram` tags and a `compare` icon row. Otherwise delete `00-models.js` and its script line.
4. **Config.** Fill in `config.js`: event, presenters and videos.
5. **Speaker notes.** Give every slide notes that say what to say, what to click, and where facts need checking (mark those `VERIFY` / `CONTENT TO CONFIRM`).

### 5. Verify

Do this before you say the deck is done.

```bash
node --experimental-websocket "<skill-dir>/scripts/screenshot.mjs" ./workshops/<slug> <scratch>/shots --all
node --experimental-websocket "<skill-dir>/scripts/screenshot.mjs" ./workshops/<slug> <scratch>/shots-hd --all --size=1920x1080
```

(On Node 22+ you can drop `--experimental-websocket`.)

1. **Read the PNGs.** Check every slide renders, nothing is clipped, and the text fits.
2. **Fix any issues the script prints:**
   - "content overflows" warnings, but only ones that persist after a longer `--wait`. Transitions cause transient ones.
   - console errors.
   - "unknown node" warnings from diagram flows.
3. **Look at interactive steps.** For explorer parts and diagram steps, take named shots such as `explorer=3.2.4@6000` (chapter.slide.build@waitMs).

### 6. Hand over

Launch the deck for the user:

```powershell
& "<skill-dir>/scripts/launch.ps1" -Path ./workshops/<slug>
```

Use `-Chapter N` to jump to a chapter, `-Kiosk` for fullscreen and `-Stop` to stop the server. On macOS or Linux, run `bash <skill-dir>/scripts/launch.sh ./workshops/<slug> [chapter]`.

Then tell the user:
- the presenter controls: **→ / Space / clicker** next, **←** back, **1–9** chapter, **O** overview, **N** notes, **F** fullscreen, **L** colour mode, **B** black screen, **T** diagram tags, **?** help;
- any placeholders still to fill, such as video links, photos and VERIFY items.

Offer to package the finished workshop as its own project skill, the way `ai-training-claude-workshop` is, if it will be presented and edited repeatedly.

## Editing an existing workshop

- **Content and config only.** Change `content/*.js` and `config.js`. Look the field up in `references/content-schema.md` rather than guessing.
- **Chapters.** To hide one, set `config.chapters.<id> = false`. To add one, create the file *and* add its script line to `index.html`.
- **Media.** Put files in `assets/media/` and reference them with a relative path.
- **Logos and icons.** Use the keys listed in the schema. To add a logo, see "Icons and logos" there.
- **After any edit,** re-run the screenshot check on the slides you touched. If the user has the deck open, tell them to press Ctrl+F5.

## Rules

- **Don't edit the engine for content.** Never put content into `js/` or `css/`. If a layout is genuinely missing, follow `references/engine.md`: add the layout to the workshop and, if it's reusable, to `template/` as well, then document it in `content-schema.md`.
- **Brand.**
  - Black or white slides, with green as the only accent.
  - At most one `<em>` per headline.
  - No typed full stop on headlines that get the green dot.
  - Alternate dark and light slides for rhythm.
- **Writing.** NZ English by default, one idea per slide, and headlines that state the point. Keep within the lengths in the design guide; the laptop-height layouts depend on them.
- **Honesty.** Never present invented client data, figures or quotes as real. Use clearly illustrative values and flag them in the notes. Vendor and product facts change quickly, so mark them `VERIFY` and re-check them before delivery.
