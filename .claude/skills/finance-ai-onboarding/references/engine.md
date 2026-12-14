# Engine internals

Read this only when you need a new layout, a new demo type, or a fix to the engine. For normal workshops, edit only `config.js` and `content/*.js`.

## Constraints (why it's built this way)

- **It must run by double-clicking `index.html` (`file://`).** That rules out ES modules and fetch, so everything uses classic `<script>` tags in a fixed order. YouTube is the one exception and needs the local server, which the launcher provides.
- **Offline-first.** GSAP 3.12.5 and the fonts are vendored in `vendor/`. There are no CDNs at runtime.
- **A single global namespace:** `window.WORKSHOP` (aliased `W`).

## Load order (`index.html`)

1. `vendor/gsap.min.js` and `config.js` (sets `window.WORKSHOP_CONFIG`).
2. `js/core.js`, which sets up:
   - the `W` namespace and the `W.chapter()` / `W.model()` registries;
   - the `esc` and `rich` helpers;
   - the logo and icon registries;
   - `splitWords`.
3. `content/*.js`: register chapters and models (data only).
4. `js/demos.js`, `video.js`, `explorer.js`, `diagram.js`: the components.
5. `js/layouts.js`, which defines `W.layouts.<name>`.
6. `js/deck.js`, which boots on DOMContentLoaded and does the following:
   - builds the slide list (adding chapter openers);
   - renders every slide and mounts each layout;
   - builds the chrome (rail, overview, help);
   - handles input and hash routing.

## Layout contract

```js
W.layouts.myLayout = {
  render(data, ctx, def) { return `<div class="my">…</div>`; },   // pure HTML string; esc() plain text, rich() inline-tag text
  mount(el, data, ctx, def) {                                       // optional; el = the <section class="slide">
    return {
      builds: 3,                // optional; otherwise the max data-build="n" in the DOM
      onEnter(build, dir) {},   // slide became active (also on deep link)
      onBuild(build, prev) {},  // → / ← changed the build
      onLeave() {},             // kill timelines, pause media
      onResize(build) {},
      onEscape() { return false; } // return true if handled (e.g. close a sub-view)
    };
  }
};
```

`ctx` = `{ chapter, chapterIndex, slideIndex, index, config, deck }`. `deck` exposes `go`, `next`, `prev`, `goChapter`, `setBuild`, `index`, `build` and `slides`.

## Class conventions the engine animates for you

- `.split` → headline words reveal through a mask (wrapped by `W.splitWords`).
- `.rv` → fades and rises on slide entry, staggered in DOM order.
- `data-build="n"` → ghosted until build n, then revealed. Add `data-build-hide` to hide the element completely rather than ghosting it.
- `.scrollable` → the mouse wheel scrolls it instead of changing slide.
- `.slide--<layout>` and `.theme-dark` / `.theme-light` sit on the slide section, which is handy for scoped CSS.

## Styling

- **Tokens:** these live in `css/tokens.css`.
  - The brand colours are `--d-*`.
  - The type scale (`--fs-mega` → `--fs-micro`) uses `clamp()`.
  - The theme variables are `--bg`, `--fg`, `--fg-2`, `--fg-3`, `--line`, `--accent-text`, `--bg-card` and `--mono-filter`.

  Always use the theme variables so that a layout works on both dark and light slides.
- **Where CSS lives:** layout CSS goes in `css/layouts.css`. The explorer and diagram have their own files.
- **Fixed canvas:** above 900px wide, the top bar, stage and rail sit inside a 1920×1080 `.canvas` that `fit()` in `js/deck.js` scales to the window and letterboxes. Size things with `calc(N * var(--vw))` / `var(--vh)` (one hundredth of the canvas), never raw `vw`/`vh`, and never add short-screen media queries: every screen sees the same 1920×1080 layout. `W.scale` holds the current scale; divide pointer deltas by it.
- **Mobile:** add rules under `@media (max-width: 900px)`.

## Interactive layouts

`js/interactive.js` and `css/interactive.css` add `processMap`, `drillChart`, `sequence`, `layerZoom`, `chatReplay`, `chatBranches`, `briefCompare`, `filePeek`, `exercise` and `check`. They share one slide-over detail panel (`.ipanel`, built by `panel()` and `detailHtml()`); Esc closes it. Keep new interactive layouts in that file so `layouts.js` stays the simple set.

## Adding a demo type

```js
// In any content file (registrations are queued until js/demos.js loads)
WORKSHOP.Demos.register("ticker", (host, spec) => {
  const box = document.createElement("div");
  box.className = "dm";
  box.innerHTML = `<p>${WORKSHOP.esc(spec.text)}</p>`;
  host.appendChild(box);
  const tl = gsap.timeline({ repeat: -1 }).fromTo(box.firstChild, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 });
  return { kill() { tl.kill(); box.remove(); } };
});
```

Then use it from a part with `demo: { type: "ticker", text: "…" }`. Respect `W.reducedMotion()` by rendering a static end state. Use the `.dm` class for the stage box so it fills the demo area. To make a demo type part of the kit for every workshop, add it to `TYPES` in `template/js/demos.js` and document it in `content-schema.md`.

## Updating the kit itself

When you improve the engine in one workshop and want every future workshop to get it, make the same change in the skill's `template/` folder. Then verify the gallery (`scripts/screenshot.mjs template <out> --all`). Existing workshops are independent copies, so they don't change unless you copy the engine files across: `js/`, `css/`, `vendor/`, plus `index.html` if its script list changed.
