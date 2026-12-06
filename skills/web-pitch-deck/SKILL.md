---
name: web-pitch-deck
description: Build a cinematic browser-based pitch presentation (instead of PowerPoint) - dark-to-light gradient stage, big bold headlines that rise in, monospace kickers, stat rows, card grids, tilted polaroid photo collages, speaker notes, per-slide timing and a presenter timer, optionally with a 3D (three.js) scene behind each slide. Use when someone asks to make, redesign, merge or polish slides, a pitch deck, investor/demo-day presentation or "super presentation", or to turn a .pptx or outline into a web deck.
---

# Web pitch deck

A pitch built as one web page. Every slide fits one screen, nothing scrolls, text rises in step by step, and the deck carries its own speaker notes and time budget. It can be opened in any browser, put up on any static host, and presented full screen.

## Start a new deck
1. Copy `template/index.html` into the user's project, for example as `pitch.html`. It is one file with no build step and no dependencies.
2. Ask for, or find, the inputs:
   - the audience and total length (for example a 5-minute demo day);
   - the story order (default: persona, problem, who we are, solution, product, demo, market, traction, plan, ask);
   - real numbers, each with its source;
   - photos and a logo. Put them next to the HTML, for example in `photos/`.
3. Write one `<section class="slide">` per idea (see "Slide anatomy"). Give each slide `data-seconds` so the budgets add up to the talk length.
4. Check every slide with screenshots (see "Check before you hand over").
5. Deploy only when the user asks. Any static host works (Vercel, Netlify, GitHub Pages), and the deck becomes public when you do.

If the user already has a deck made this way (for example built with Vite or three.js), edit that deck instead. Find where the slide content lives and keep its helpers and conventions.

## Slide anatomy (template classes)
```html
<section class="slide" data-seconds="20" data-name="Problem" data-layout="left">
  <div class="col">
    <div class="kicker r">Problem</div>
    <h1 class="title"><span class="line"><span>Three questions</span></span><span class="line"><span>at sea.</span></span></h1>
    <div class="stats r">…</div>
    <p class="punch r">One yellow-barred takeaway.</p>
    <p class="foot r">Source: …  /  Simulated data.</p>
  </div>
  <aside class="notes">Speaker script, one paragraph per <p>.</aside>
</section>
```
- `.r` marks an element that rises into place. Elements rise in document order, so order them the way the audience should read them.
- Building blocks: `.kicker` (small label after a short line), `.title` (one `.line` per line, three lines at most), `.lead`, `.stats > .stat > .num + .cap` (add `data-count="100"` to count up), `.cards > .card`, `.rows > li`, `.plan` (we heard → so we), `.timeline` (numbered steps joined by a line), `.punch`, `.foot`, `.chips > .chip`.
- Layouts: `data-layout="left"` (text column at about 40%, with the right side free for photos or 3D), `"center"`, `"split"` (two columns, for example "what changed" next to "what's next").
- Photo collage: `<div class="collage">` holding `.photo` cards placed with `style="--x:62%;--y:12%;--rot:-3deg;--w:11rem"`. Use `.photo.wide` for landscape shots.

Full style and layout rules: `references/design.md`. 3D scenes behind slides: `references/3d-scenes.md`.

## Content rules (these make it "super")
- **One idea per slide, on one screen.** Use large type and short phrases, three lines of headline at most, and no paragraphs on the slide. The detail goes in the notes.
- **Never invent numbers, names or quotes.** Use only what the user gives you. Put a source line under every figure. If something has no source, leave it out or ask for it.
- **Label what isn't real.** "Simulated data", "Illustrative persona", "Concept render" go on the slide itself.
- **Merging slides:** keep every fact from both slides, shorten the wording rather than drop content, give the merged slide the two time budgets added together, and keep the text clear of any photos.
- **Speaker script belongs to the presenter.** Draft it only if asked. Otherwise leave a placeholder that says what the slide must cover.
- Don't add new text the user didn't ask for. When asked to "keep X exactly", leave X byte-for-byte unchanged.
- Keep the time budgets realistic: 165 words per minute or fewer, and at least 8 s per slide.

## Check before you hand over
Run `node scripts/shoot.mjs <url-or-file> <outDir> [width]x[height]` (needs Node 22+ and Chrome or Edge). It saves one PNG per slide. Open every PNG and check that:
- nothing overlaps, nothing is clipped, and nothing scrolls at 1600×900 and 1280×720;
- the text reads against its background (light text on the dark side, navy on the light side);
- labels for simulated data are present, and numbers match their sources.

Report honestly what you checked and what you didn't.

## Presenting
Keys: arrows or Space move between slides; F full screen; N speaker notes; T starts or pauses the timer; R resets it; Home/End jump to the first or last slide. The URL hash (`#5`) opens a given slide. The top-right counter shows slide n/total and elapsed / budgeted time.
