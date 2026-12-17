# CLAUDE.md

This repo holds Deloitte-branded interactive browser decks for the Finance AI programme, packaged as Claude skills under `.claude/skills/`:

- **`ai-training-claude-workshop/`** is the two-day "Building with AI in finance" training for finance and operations people, internal or client, with client variants (NetSuite module, off by default). The deck is in `app/`. Read its `SKILL.md` for run, tailor and edit instructions, and `references/content-schema.md` for every layout's fields.
- **`deloitte-workshop/`** is the same engine and design system as a reusable kit for workshops on other topics: `template/` (engine plus a layout gallery), `scripts/new-workshop.ps1|.sh` to scaffold, `scripts/screenshot.mjs` to verify.

Engine fixes that should reach future workshops belong in `deloitte-workshop/template/`. The two copies are independent, so copy engine changes (`js/`, `css/`) across by hand. Right now they are identical apart from `content/`, `config.js` and `index.html`.

## Architecture in one breath

`app/index.html` loads plain **classic** `<script>` files in this order:

1. `vendor/gsap.min.js`
2. `config.js`
3. `js/core.js`
4. `content/NN-*.js`
5. `js/demos.js`, `video.js`, `anatomy.js`, `architecture.js`, `layouts.js`, `interactive.js`
6. `js/deck.js`, which boots last

The pieces fit together like this:
- **Content files** register chapters with `WORKSHOP.chapter({...})`.
- **Layouts** are `{ render(data, ctx) → html, mount(el, data, ctx) → api }`. The returned api can include `builds`, `onEnter`, `onBuild(b, prev)`, `onLeave`, `onResize` and `onEscape`.
- **The deck engine** mounts every slide up front and drives transitions and builds through GSAP.
- **Routing** is `#/chapter/slide/build`, all 1-based apart from the build number.

There is no build step, no bundler and no package.json.

## Hard rules

- **Keep it working from `file://`.** Use classic scripts only: no ES modules, no `fetch()` of local JSON, no CDN at runtime. Anything new goes into `vendor/` or `assets/`.
- **Content lives only in `app/content/*.js` and `app/config.js`.** Don't hard-code workshop copy in layouts or the engine. If content needs a new shape, add a field, render it in the layout, and document it in `references/content-schema.md`.
- **Text fields** may use only `<em>`, `<strong>`, `<br>`, `<b>`, `<i>`, `<sup>` and `<small>`. `W.rich()` escapes everything else. Use `W.esc()` for literal text.
- **Brand:** use the tokens in `css/tokens.css` (Open Sans, STIX Two Text and the Deloitte greens). Use `--accent-text` (`#26890D`) for green text on white. Slides are `theme: "dark"` or `"light"` and stay black or white with green as the only accent. Headlines end with the green full stop `<span class="dot">.</span>`.
- **Logos:** register each logo in `W.LOGOS` (`js/core.js`), set `mono: true` for single-colour marks, and add the source to `app/assets/logos/SOURCES.md`. Prefer official vendor icon packs.
- **Writing:** use NZ English (organisation, programme, licence) and plain language for finance people who don't code.
- **Facts:** vendor and product facts (Claude, Copilot, NetSuite, new agents) date quickly. Mark anything uncertain in the slide `notes` with `VERIFY` or `CONTENT TO CONFIRM`, and never present unverified product claims as fact.

## Gotchas learned the hard way

- **GSAP overwrites CSS `transform`.** Animating `x`/`y`/`scale` on an element that's positioned with a CSS `translate(-50%, …)` breaks its placement. Animate opacity only, use the separate CSS `translate:` property, or use GSAP's `xPercent`/`yPercent`.
- **Inline opacity from GSAP beats CSS state classes.** For example, the anatomy's `.has-sel` dimming stopped working. Use `clearProps: "opacity,visibility"` once an intro animation finishes.
- **Architecture wires** use `offsetLeft`/`offsetTop` relative to `.arch__diagram`, not `getBoundingClientRect`. That's because slides are mid-transform (scaled or translated) when `onEnter` runs.
- **Ghosted builds:** builds that haven't been revealed sit at 10% opacity. Add `data-build-hide` to hide one completely.
- **YouTube won't play from `file://`** (Error 153), which is why `scripts/launch.ps1` starts a local server.
- **Fixed canvas.** Above 900px wide, the top bar, stage and rail live in a 1920×1080 `.canvas` that `fit()` in `js/deck.js` scales and letterboxes. Size with `calc(N * var(--vw))` and `var(--vh)` (1% of the canvas), never raw `vw`/`vh`, and don't add short-screen media queries. Below 900px wide nothing scales: slides stack and scroll internally.
- **Pointer maths under scaling:** `getBoundingClientRect` and pointer deltas are in screen pixels, so divide by `W.scale` before moving anything on the canvas.
- **Interactive layouts** (`js/interactive.js`, `css/interactive.css`) share the `.ipanel` slide-over. Their stage reserves 400px on the right only while the panel is open (`:has(.ipanel.is-open)`).
- **Hidden slides and `visibility`.** A child with `visibility: visible` shows through a hidden parent. `base.css` forces everything inside an inactive slide to hidden; for "shown" states use `visibility: inherit`, and never `transition: all` on elements that change visibility.
- **Colour mode.** `config.options.theme` (or **L**, remembered in localStorage) can force every slide dark or light, so every layout must read well in both themes: use the theme variables, never hard-coded black or white.
- **Agenda** switches to a dense style above 7 chapters so 10 rows fit.

## Run and verify

```powershell
.\.claude\skills\ai-training-claude-workshop\scripts\launch.ps1            # server + app window (Edge/Chrome)
.\.claude\skills\ai-training-claude-workshop\scripts\launch.ps1 -NoBrowser # server only, prints URL
.\.claude\skills\ai-training-claude-workshop\scripts\launch.ps1 -Stop
```

There's no test suite. To verify changes visually, drive the deck with Playwright or puppeteer (installed in a scratch directory, not this repo):

- Load `#/c/s/b` and wait about 2–4 seconds for animations before taking a screenshot.
- Press `ArrowRight` through the whole deck while listening for `pageerror` and console errors, and check that nothing inside `.stage` overflows it.
- Because of the fixed canvas, 1920×1080 is the layout check; spot-check 1366×768, 4K and 390×844 (stacked mobile).
- Repeat once with `prefers-reduced-motion: reduce` emulated.

Plain `--headless --screenshot` captures slides mid-animation, because virtual time doesn't drive GSAP. The `?shot` URL flag disables GSAP lag-smoothing to help.

## Housekeeping

- Don't commit browser profiles, `node_modules` or downloaded tooling. The launcher keeps its browser profile and PID file in `%TEMP%`.
- Put demo videos, GIFs and photos in `app/assets/media/`. Large MP4s may be better kept out of git, so ask before committing them.
