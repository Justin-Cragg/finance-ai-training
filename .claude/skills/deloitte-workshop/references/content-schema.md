# Content schema

Every text field accepts inline `<em>` (green highlight), `<strong>`, `<b>`, `<i>`, `<br>`, `<sup>` and `<small>`. All other HTML is escaped. In JS strings, escape double quotes (`\"`) or use typographic quotes (“ ”).

Files load in the order of the `<script>` tags in `index.html`. Shared models (`content/00-models.js`) must load before the chapters that use them.

## Chapter (`content/NN-name.js`)

```js
WORKSHOP.chapter({
  id: "evidence",            // unique; config.chapters.evidence = false hides the chapter
  title: "What the evidence says",
  short: "Evidence",         // label on the bottom progress rail (keep it to 1–2 words)
  summary: "…",              // agenda row text
  duration: "20 min",        // agenda + opener
  lede: "…",                 // opener sub-heading
  opener: true,              // false = no auto-generated chapter-opener slide
  openerTheme: "dark",
  openerNotes: "…",
  slides: [ /* slide objects */ ]
});
```

Chapter 1 normally uses `opener: false` because the `hero` slide is its opener.

## Slide

```js
{ layout: "cards", title: "Overview label", theme: "dark" | "light", notes: "…" | ["…", "…"], data: { … } }
```

- `title` labels the slide in the overview (O), the notes drawer and the screen-reader announcement. It isn't shown on the slide itself.
- `notes` appear in the speaker-notes drawer (N). Use an array for bullets.
- **Builds:** elements with `data-build` reveal one per → press. Until then they're "ghosted" at 10% opacity, so the layout stays legible. The builds each layout creates are listed below.
- **Deep link:** `index.html#/<chapter>/<slide>/<build>`. Slide 1 of a chapter is its auto opener (when `opener` isn't false).

## Layouts

| layout | data fields | builds |
|---|---|---|
| `hero` | `title?` (defaults to `config.event.title`). The eyebrow, subtitle, date and location come from `config.event` | – |
| `chapter` | auto-generated from the chapter (never write it yourself) | – |
| `presenters` | `eyebrow, heading, lede, whatWeDo[]`. People come from `config.presenters` | – |
| `agenda` | `eyebrow, heading`. Rows come from the chapters | – |
| `statement` | `eyebrow, text, sub` | – |
| `cards` | `eyebrow, heading, lede, columns (2–4), build: bool, cards[{ num, icon \| logos[], title, meta, body, chips[] }], takeaway, footnote` | one per card, then the takeaway (when `build: true`) |
| `stats` | `eyebrow, heading, lede, columns?, build: bool, stats[{ value, decimals?, prefix?, suffix?, label, sub? }], takeaway, source` | one per stat, then the takeaway (when `build: true`). Numbers count up |
| `steps` | `eyebrow, heading, lede, steps[{ title, body, meta?, icon? }], takeaway` | one per step, then the takeaway |
| `split` | `eyebrow, heading, left{ title, tone:"keep", items[] }, right{ title, tone:"fade", items[] }, takeaway` | left, right, takeaway |
| `timeline` | `eyebrow, heading, eras[{ year, title, body, logos[], now?, future? }]` | one per era after the first |
| `quote` | `eyebrow, quote, by, role` | – |
| `media` | `src` (png/jpg/gif/svg/mp4/webm), `poster?, alt?, fit: "cover"\|"contain", caption?, placeholder?, side: "left"?, full: bool, eyebrow, heading, body, points[]` | one per point |
| `video` | `video` (a key in `config.videos`, or an inline `{ type, src, poster }`), `kicker, title, body, logos[], level?: 1–3, levelLabel?, watchLabel?, watchFor[]` | one per `watchFor` item |
| `explorer` | `model` (registered name or inline object), `eyebrow?, heading?` (override the model's labels) | the core, then each part |
| `explorerMap` | `model, eyebrow, heading, lede, takeaway` | one per lens column, then the takeaway |
| `diagram` | see "Diagram" below | one per flow step |
| `compare` | `eyebrow, heading, columns[{ tier, title, logos[] }], groups[{ label, rows[{ label, cells[{ t, m? }] }] }], iconRow?, takeaway` | one per group, then the icon row, then the takeaway |
| `closing` | `heading, sub`. Presenter names come from config | – |

- `cells[].m` is an optional 1–5 meter.
- `level` is an optional 1–3 meter.
- `iconRow` is `{ label, model: "name" }` (uses the model's icons) or `{ label, icons: ["db", "shield", …] }`.

## Explorer model

Register a model once in `content/00-models.js`. Any explorer, explorerMap, diagram tag overlay or compare icon row can then use it.

```js
WORKSHOP.model("agent", {
  aria: "Screen-reader description of the diagram",
  lensLabel: "Platform",                    // aria label of the switcher
  lenses: [                                  // optional, 2–4. Drives the switcher, label terms, panel table and explorerMap columns
    { id: "desktop", label: "Desktop assistant", products: "Claude · M365 Copilot", logos: ["claude", "copilot"], blurb: "…" }
  ],
  labels: {                                  // all optional
    eyebrow: "Anatomy of an agent", heading: "Dissecting an agent",
    figure: "Fig. 1 · Anatomia dell'agente", figureSub: "the parts common to every agent",
    foot: "one agent · many platforms", mirror: "ogni agente ha la stessa anatomia",   // da Vinci-style annotations
    demoTag: "In practice", exampleTag: "In finance", lensCaption: "Shown as",
    hint: "Press → to dissect each part, or click one."
  },
  overview: { eyebrow: "How an agent works", heading: "A loop, not a lookup", body: ["paragraph 1", "paragraph 2"], showLoop: true },
  loop: ["Goal", "Reason", "Act", "Observe"],     // optional words orbiting the core, also listed in the overview
  core:  { id, name, short, numeral, icon?, tagline, definition, analogy, example, demo?, media?, terms: { <lensId>: "…" } },
  parts: [ /* 3–8, clockwise from the top */ { id, name, numeral, icon?, tagline, definition, analogy, example, demo?, media?, terms } ]
});
```

- `icon` defaults to the part's `id` if that's an icon name, otherwise `spark`.
- The diagram labels use the first clause of each `terms` value: the text before ` · ` or `:`, with any parentheses removed. The panel and the explorerMap show the full value.
- Every panel field is optional. If you leave out `analogy`, `demo` or `example`, that block isn't shown.
- `media` (GIF/PNG/MP4/WebM path) replaces the built-in demo with a real recording. A 16:7 crop works best.
- Five parts look best, and 4–6 are fine. With more than 6 the labels start to crowd.

## Demos (a part's `demo`)

These are looping animations in the panel's "In practice" box. `scenes` (where supported) alternate between examples, and each scene's `label` is appended to the tag ("In practice · Month-end review").

| type | fields |
|---|---|
| `loop` | `center, ring: [3 words], steps: [["Reason", "text"], ["Act", "text"], …]` |
| `search` | `scenes: [{ label, q, docs: [3 names], hit: [indexes], ans, cite }]` |
| `remember` | `before: { when, text }, store: { label, chip }, after: { when, q, a }` |
| `checklist` | `file, badge?, meta?` (hidden on short screens), `steps: [3–5]` |
| `calls` | `scenes: [{ label, lines: [{ dir: "out"\|"in", text, k?, badge?, ok? }] }]` (max 4 lines; `in` text may contain `\n`) |
| `hub` | `center, centerSub, systems: [≤4], icon?, caption?` |

The demo box is only 128px tall on a 1366×768 laptop, so keep demo text short. The `search` and `calls` demos anchor to the bottom, so older lines scroll up and away. To add a new demo type, call `WORKSHOP.Demos.register("name", (host, spec) => ({ kill() {} }))` in a content file (see `engine.md`).

## Diagram

```js
{
  layout: "diagram",
  data: {
    eyebrow: "Basic", level: 1, levelLabel: "Complexity",
    title: "…", lede: "…", logos: ["claude", "mcp"],
    tags: "agent",                       // model name, or [{ id, label }]. Omit for no overlay
    tagButton: "Show anatomy", tagIcon: "llm",
    lanes: [
      { label: "People & channels", nodes: [
        { id: "officer", title: "Finance officer", sub: "Claude desktop", icon: "user", tags: ["llm"] }
      ]}
    ],
    controls: { label: "Governance & controls", icon: "shield", items: ["…"] },  // optional band under the lanes
    walkLabel: "Walk-through · press →",
    flow: [ { path: ["officer", "claude", "mcp-erp", "erp"], label: "…" } ]
  }
}
```

- Each node needs `id` and `title`. The rest are optional: `sub`, `logo` (a key from the logo registry) or `icon`, and `tags`. Every id used in `flow[].path` must exist; the console warns about typos.
- **Path:** each → press animates one step along its `path`, a chain of node ids. A path can go out and back, for example `["a", "b", "a", "c"]`.
- **Node detail:** add `detail: { kicker, body, points: [], risk }` to a node and clicking it shows an info card over the walk-through list. Esc, the close button or leaving the slide hides it. Use this for architecture diagrams where people need to know what each box is.
- **Lanes:** 2–4 nodes per lane read best, with up to 5 lanes. Keep `sub` to around 5 words.
- **Tags overlay:** press **T** (or **A**). Tag colours follow the order of the legend; there are 6 colours in `css/diagram.css`.
- **No `flow`:** the slide becomes a static diagram at full width.

## Interactive layouts (`js/interactive.js`)

All ten take the usual `eyebrow`, `heading` and `lede`. Most open a **detail panel** on click. A detail object is `{ kicker, title, meta: [[label, value]], body, points: [], risk, code }`; every field is optional. Esc closes the panel.

### `processMap`: a process the camera walks along

```js
data: {
  lanes: ["People", "Agent", "Systems"],          // swimlanes, top to bottom
  zoom: 1.35,                                     // optional camera zoom on each step
  hint: "Press → to walk the process",            // optional
  steps: [
    { id: "dec", title: "Within tolerance?", sub: "2% or $500", kind: "decision", lane: 1,
      icon: "flow", logo: "claude", col: 3,       // col: optional column override
      next: ["draft", "exc"], labels: { draft: "yes", exc: "no" },
      detail: { actor, system, input, output, time, body, points: [], risk } }
  ]
}
```

- `kind` is `human`, `agent`, `system`, `decision`, `control` or `doc`; it sets the badge and default icon.
- Steps link to the next one in the list unless `next` is given. `next: []` ends a branch. Give branch targets the same `col`.
- The slide opens zoomed out to fit. Each → press moves the camera to the next step; going back to the start zooms out again. Drag pans, the wheel zooms, and − / + / FIT buttons sit bottom-left. Click a step for its detail.

### `drillChart`: bars you click into

```js
data: {
  rootLabel: "Month-end close", valueLabel: "Hours", prefix: "", suffix: " h", decimals: 0,
  showTotal: true, showShare: true,               // set both false for rates or percentages
  totalLabel: "Total", axisLabel: "", source: "Illustrative", takeaway: "",
  data: [ { label: "Reconciliations", value: 46, highlight: true,
            children: [ { label: "Bank", value: 18, detail: { body: "…" } } ] } ]
}
```

- A bar with `children` drills down (with a breadcrumb back up); a leaf with `detail` opens the panel. Nest as deep as you like.

### `sequence`: messages between actors

```js
data: {
  actors: [ { id: "you", label: "You", sub: "Finance officer", icon: "user" /* or logo */ } ],
  messages: [ { from: "claude", to: "mcp", label: "What tools do you have?",
                detail: { title, body, points: [], risk, raw: "{ … }", rawLabel: "Raw request" } } ],
  hint: "Press → to send each message"
}
```

- One message per → press. A message that goes right to left is drawn as a dashed return arrow automatically. `raw` shows the actual payload in a monospace block under the plain-English body. Up to 5 actors and about 8 messages fit.

### `layerZoom`: click a layer to zoom into it

```js
data: {
  root: { title: "Plugin · month-end close",
          children: [ { title: "Skills", sub: "How the work is done", icon: "skills", logos: ["claude"],
                        body: "…", points: [], children: [ /* zoom further */ ] } ] },
  build: true, compact: false, hint: "Click a layer to zoom in", crumbHint: "Esc to zoom out"
}
```

- A tile with `children` zooms in; a tile without opens the detail panel with its `body` and `points`. 3–5 tiles per level read best. `compact: true` hides tile bodies.

### `chatReplay`: a conversation and its side effects

```js
data: {
  window: "Claude · Kōwhai month-end",
  messages: [ { role: "user" | "assistant" | "tool", text: "…", tool: "Read file", result: "added to context", tokens: 26000 } ],
  side: { type: "context", title: "Context window", max: 200000, base: 6000, notes: [] }
     // or { type: "artifact", title: "Flux dashboard",
     //      blocks: [ { at: 3, kpis: [{ label, value, delta }] }, { at: 3, title, bars: [{ label, value, pct }] }, { at: 6, text } ] }
}
```

- One message per → press. A `context` side fills a meter from each message's `tokens`; an `artifact` side shows each block once the replay reaches message number `at`.
- Add `usage: { title, unit, lastLabel }` to a `context` side to show what each step costs: every `tool` and `assistant` message counts as one model call that re-reads the whole window so far (`base` plus every earlier message), drawn as a growing bar. `lastLabel` takes `{n}` for the latest call's tokens.

### `chatBranches`: ways to recover a conversation

```js
data: {
  window: "Claude · March commentary", startLabel: "A weak first answer",
  messages: [ { role: "user", text: "…" }, { role: "assistant", text: "…", tag: "Vague" } ],   // starting state
  options: [ { label: "Edit your message", title: "Edit your message", icon: "doc", tone: "avoid" /* optional, amber */,
               body: "…", effect: "…",
               messages: [ { role: "user", text: "…", ver: "2 / 2", edited: true, hot: true },
                           { role: "assistant", text: "…", out: true, tag: "Old branch" } ] } ],
  takeaway: "…"
}
```

- Build 0 shows `messages`; each → press (or a click on a card) shows that option's conversation in the window. `ver` draws the version arrows, `edited` a pencil, `out` strikes a message through as no longer in context, `hot` outlines it, and `tag` adds a small label. 3–4 options fit.

### `briefCompare`: a weak prompt next to a strong one

```js
data: {
  weak:   { label: "Poor brief", prompt: "…", output: "…", verdict: "…" },
  strong: { label: "Strong brief", segments: [ { part: "role", text: "…" } ], outputList: ["…"], verdict: "…" },
  parts:  [ { id: "role", label: "Role", why: "…" } ],
  partsHint: "Press → to see what each part changed."
}
```

- → shows the weak column, then the strong one, then lights up each part's segment in turn with its `why`. Either column takes `prompt` or `segments`, and `output` (a paragraph) and/or `outputList` (bullets).

### `filePeek`: a file explained line by line

```js
data: {
  file: "SKILL.md", path: "flux-commentary/",
  lines: ["---", "name: flux-commentary", "…"],
  callouts: [ { lines: [1, 6], title: "Name and description", body: "…" } ]   // 1-based, inclusive
}
```

- Each → press highlights the next callout's lines; clicking a callout jumps to it. Keep files under about 28 lines.

### `exercise`: a hands-on brief with a timer

```js
data: { format: "Pairs", minutes: 30, output: "best prompt per task",
        steps: ["…"], success: ["…"], successLabel: "Done when", materials: ["…"], materialsLabel: "You'll need" }
```

- **T** starts and pauses the timer, **R** resets it.

### `check`: a quick knowledge check

```js
data: { columns: 3, oneAtATime: false, questions: [ { q: "…", options: ["…", "…", "…"], answer: 1, why: "…" } ] }   // answer is 0-based
```

- Each → press reveals the next answer and its `why`. Clicking an option reveals that question.
- `oneAtATime: true` shows one large question at a time, for longer scenario questions with four options: → reveals the answer, the next → moves on, and numbered dots jump between questions.
- `fix` on a question (optional) shows where the change is made, beside the explanation, when the answer is revealed: `fix: { where: "skills/x/<b>SKILL.md</b>, the description", lines: [{ text: "---" }, { del: "old line" }, { add: "new line" }] }`. `del` lines are struck through in red, `add` lines are green. `d.fixLabel` changes the heading (default "Where to change it"). Keep lines under about 60 characters and to seven lines or fewer.
  - Better: `fix: { where, demo: { type: "screen" | "seq", … } }` plays the fix being made in a recreated Claude screen. On reveal the card splits: question, right answer and explanation on the left, the screen on the right. Wrong options are hidden. Use this whenever the fix is made in Claude's settings or a skill file, so people see exactly where to click.

## Config (`config.js`)

| field | meaning |
|---|---|
| `event.title`, `subtitle`, `audience`, `client` | title slide and topbar |
| `event.date` | blank shows today's date (in `options.locale`) |
| `event.location` | optional |
| `presenters[]` | `{ name, role, org, photo, blurb }` |
| `videos.<key>` | `{ type: youtube\|vimeo\|iframe\|mp4, src, poster }`. An empty `src` shows a placeholder |
| `chapters.<id>` | `false` hides that chapter |
| `options.locale` | locale for the date and number formatting |
| `options.theme` | `"mixed"` (each slide's own theme, the default), `"dark"` or `"light"` for the whole deck. Presenters switch live with **L** or the topbar button; the choice is remembered in the browser |
| `options.reducedMotion` | `"auto"` or `true` |
| `options.showSlideCounter`, `options.notesOpenOnStart` | presenter conveniences |

## Icons and logos

**Icons** (`W.icon`): `llm knowledge memory skills tools mcp mail user db doc app shield check flow spark clock cloud arrow search team`. To add one, put a 24px stroke path in `js/core.js` → `P`.

**Logos** (`W.logos([...])`): `deloitte anthropic claude openai microsoft copilot copilot-studio power-automate dataverse agent365 foundry azure teams outlook gmail google-drive notion sharepoint onedrive aws bedrock grok xai meta mcp`. To add one:

1. Drop the SVG into `assets/logos/`.
2. Register it in `js/core.js` → `W.LOGOS`. Use `mono: true` if it's single-colour, so it's recoloured to the slide's foreground.
3. Record its source in `assets/logos/SOURCES.md`.

The Iconify API (`https://api.iconify.design/logos/<name>.svg`) is a good source.

## Screens (realistic app recreations)

`js/screens.js` recreates an app screen in HTML. Use it as a demo anywhere a `demo` is accepted (explorer parts, layerZoom cards and their children), or as a whole slide with `layout: "screenDemo"`.

```js
demo: { type: "screen", app: "claude" | "cowork" | "excel" | "browser" | "powerpoint" | "terminal" | "ide" | "settings" | "web",
  frame: "browser" | "phone",                           // optional: show the app in a browser tab (with url) or on a phone
  title, crumb, chatTitle, placeholder, hold,          // hold = seconds before the loop restarts
  media: "assets/media/x.mp4",                         // optional: a real recording replaces the recreation
  pane: { kind, wide, hidden, … },                     // the panel beside the chat (or the app itself for excel/browser/powerpoint)
  steps: [ … ] }
```

Pane kinds: `project` (name, instructions, files[], connectors[], memory), `memory` (title, lede, items[]), `connectors` (items[] with sub, icon or logo, on), `folder` (title, badge, lines[{ text, depth, dir, note }]), `plugin` (name, by, version, desc, parts[{ label, value, icon }]), `artifact` (versions[{ title, label, blocks[] }], share{ title, rows[], link, note }, empty), `progress` (items[], files[]), `sheet` (file, formula, cols[], rows[][]), `page` (url, title, fields[{ k, label, value }], button), `slide` (thumbs, current, items[{ k, kind: title|bars|text }]), `code` (files[], tab, lines[{ k, text, add, hidden }]) for the `ide` app. A screen can carry `slash: [{ k, cmd, desc, by }]` for the / command menu, opened by a `{ slash: "k" }` step. Any pane item can carry `k` (for highlights) and `hidden: true`. Artifact blocks: `{ kpis }`, `{ bars: [{ label, value, n }] }`, `{ table: { cols, rows } }`, `{ chips }`, `{ text }`.

Steps play in order: `{ user, files[] }` types into the composer then sends; `{ tool, kind: tool|connector|skill|memory|file|code|command|subagent|hook|project, sub, result }`; `{ say, table, list, card }`; `{ approve, sub, buttons: ["Deny", "Allow once", "Always allow"], pick: 1, done, hold }` (`hold: true` keeps the buttons showing until a later step with `decide: true`); `{ divider }` (starts a "new chat"); `{ cmd }` and `{ out }` (terminal). Pane effects ride on any step or stand alone: `hi: "k" | ["k"] | []`, `show`, `tick`, `press`, `version: n`, `building`, `built`, `type: ["k"]` (types a page field), `fill: [[row, col, value, "flag"|"ok"]]` (sheet cells), `open: "k"` (opens a select's menu), `toggleOn`, `toggleOff`, `hide: "k"` (fades an element out), `nav`, `wait: seconds`. Pane kind `file` is a file open beside the chat, such as a skill's SKILL.md: `{ title, path, lines: [{ k, text, add, hidden }], pop: { k, label: "Edit with Claude", value } }`; `hi` a line to select it, `show` the pop, `type: "<pop.k>-in"` types the request, then `hide` the old line and `show` the new one. Pane kind `form` is a settings or app page: `{ navTitle, nav: [{ k, label, icon }], navOn, crumb, sections: [{ title, sub, k, hidden, rows: [{ k, rk, title, sub, control, value, done, on, label, options, pick, hidden }] }] }` with controls `textarea`, `input`, `toggle`, `button`, `select` (dropdown; `press` changes `value` to `done`; `options` lists the menu), `tag` (static pill), `file` and `card`. In `screenDemo`, give each step a `stage` (1, 2, 3…) and list `stages: [{ label, caption }]`: each → press plays one stage, ← rewinds. Optional `takeaway`.

## layerZoom (click to expand)

Cards sit in a row; clicking one moves them up into a compact row and opens its `body`, `points` and `demo` below. Cards and their children can carry `facts: [{ label, value }]`. Children become sub-tabs, each with its own `body`, `points`, `facts` and `demo`. `openFirst: true` opens the first child automatically. Optional `takeaway` and `hint`. Click the open card again, or Esc, to close.
