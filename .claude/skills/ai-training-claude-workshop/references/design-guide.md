# Design guide

Use this guide when you plan and write a workshop. The engine already handles the look. Your job is to choose the right layout for each idea and write copy that suits it.

## Brand

- **Colour:** slides are black or white, with **Deloitte Green `#86BC25`** as the only accent. On white slides, green text uses the accessible `#26890D` (`--accent-text`), which the engine applies automatically.
- **Secondary colours:** teal `#0D8390`, blue `#007CB0`, and greys `#53565A` / `#D0D0CE`. Use them only for data (the diagram tag palette) and never as decoration.
- **Type:** Open Sans Light for headlines and Open Sans for body. STIX Two Text italic is for analogies, quotes and the blueprint annotations.
- **The green full stop:** headlines on `hero`, `chapter`, `closing` and the explorer panel get a green "." automatically. Don't type one.
- **Emphasis:** one `<em>` phrase per headline, at most. It renders green, so it's the thing the eye lands on.
- **Logos:** use real product marks only to refer to those products. Check each owner's brand rules before anything is published outside Deloitte.

## Rhythm: dark and light

- Most slides are `dark`.
- Use `light` for dense, read-heavy slides, which need the contrast: comparison grids (`compare`, `explorerMap`), presenter cards, quotes and process steps.
- Alternate them so that roughly every third or fourth slide changes theme. The chrome follows the active slide.
- Chapter openers are dark.

## Choosing a layout

| You want to… | Use |
|---|---|
| Open the session | `hero` → `presenters` → `agenda` → outcomes as `cards` |
| Land one idea | `statement` |
| Frame the problem with numbers | `stats` (always cite a `source`) |
| Explain a process or approach | `steps` (3–6) or `diagram` with a `flow` |
| Show options or products | `cards` (3–4, `build: true`) |
| Contrast now vs next, or keep vs drop | `split` |
| Show change over time | `timeline` |
| Bring in a voice | `quote` |
| Show a screen or recording | `media` |
| Play a demo | `video` |
| Teach a concept with parts | `explorer` (+ `explorerMap` to compare across lenses) |
| Show how a solution is built and walk a transaction | `diagram` |
| Compare 2–4 approaches on criteria | `compare` |
| Walk a real process, zoomed in step by step, with detail on click | `processMap` |
| Show a breakdown people can click into (hours, results, balances) | `drillChart` |
| Show who talks to whom, message by message (an API call, an approval) | `sequence` |
| Show something made of layers people can zoom into | `layerZoom` |
| Replay a conversation and what it does to context or an artifact | `chatReplay` |
| Show how to recover a conversation (retry, edit, branch) | `chatBranches` |
| Show a weak and a strong version side by side, part by part | `briefCompare` |
| Explain a file line by line (a SKILL.md, a config) | `filePeek` |
| Run a hands-on exercise with a timer | `exercise` |
| Check understanding with a quick quiz | `check` (`oneAtATime` for scenario questions) |
| Close | `cards` ("questions for Monday") → `closing` |

## Story arc

Strong workshops follow **see it → understand it → compare options → look ahead → commit**. A typical 90-minute session runs:

1. **Introduction:** hero, presenters, agenda, outcomes (about 10 minutes).
2. **Show it:** demos or examples first, before any theory.
3. **Explain it:** the explorer, a mental model the room can reuse.
4. **Compare:** diagrams for each option, then `compare`.
5. **What's next:** a timeline, cards and a split.
6. **Close:** questions for Monday, then the closing slide.

Aim for 4–6 chapters and 3–7 slides per chapter. Plan 2–4 minutes per slide, and longer for the explorer and diagrams.

## Writing rules

- **Language:** NZ English (organisation, programme, analyse, ageing), unless the client is elsewhere. Switch `options.locale` to match.
- **One idea per slide.** Headlines are full sentences that state the point, not topic labels: "Invest in what you own", not "Investment considerations".
- **Lengths:**
  - headlines ≤ 12 words;
  - card bodies ≤ 20 words;
  - flow steps ≤ 16 words;
  - diagram `sub` ≤ 5 words;
  - explorer definitions ≤ 45 words.
- **Plain language for executives.** Spell out acronyms on first use. Lead with outcomes such as risk, cost and time.
- **Speaker notes carry the detail:** what to say, what to click, and anything uncertain.
- **Facts that date quickly:** vendor names, product features, prices and launch dates. Mark these `VERIFY` or `CONTENT TO CONFIRM` in the notes and re-check them before every delivery.
- **Placeholders:** never invent client facts, figures or quotes and present them as real. Use obviously illustrative values and flag them in the notes.

## Motion (already built in, so don't fight it)

- **Headlines** reveal word by word through a mask, and other copy fades up in DOM order.
- **Slide changes:** slides inside a chapter slide sideways. A chapter change zooms and blurs, and the background glow moves.
- **Builds** reveal from ghosted (10% opacity) to full. Because the room can see the whole layout from the start, nothing jumps.
- **Interactive layouts** (explorer, diagram) draw in once, then respond to → presses.
- **Reduced motion:** with `options.reducedMotion` or the OS setting, everything degrades to fades. Check the deck once that way.

Don't add CSS animations to content. If a slide needs new motion, add it to a layout's `mount()` with GSAP (see `engine.md`).

## Screen sizes

- **Targets:** design for 1920×1080 (projector or TV) and check 1366×768 (a laptop with the browser chrome hidden).
- **Scaling:** the deck renders a fixed 1920×1080 canvas and scales it to fit any screen, with letterboxing. A slide that fits at 1920×1080 fits everywhere, so check one size and spot-check 1366×768 and 4K for legibility.
- **Mobile** (≤ 900px wide): layouts stack. Review on a phone isn't a delivery target, but it should still be readable.
