# Design system

## The look
- **Stage:** dark navy on the left, fading to pale silver (or warm sand, `data-stage="light"`) on the right, with a slow swell of light in the lower half. Text sits on the dark side, and photos or 3D sit on the light side.
- **Type:** one bold sans (weight about 680–700, tight tracking of -0.035 to -0.04em) for headlines, and one monospace in uppercase with wide spacing (0.2–0.3em) for small labels. No other fonts.
- **Colour:** white text on dark, navy text on light, one accent blue for labels, numbers and lines, and one warm yellow used only for the punch-line bar. Swap the `:root` variables for the brand's colours, and keep the roles the same.
- **Cards:** dark translucent panel, 1px accent line at about 32% opacity, 0.9rem radius. Every card on a slide uses the same padding and radius.
- **Photos:** white polaroid frame, name in bold navy, role in small grey, tilted between -4° and +4°, with a soft deep shadow and slight overlaps. Use the user's photos as they are: no filters, and no AI-generated people.
- **HUD:** wordmark top-left, elapsed / budget time and slide n/total top-right, and a progress bar along the bottom whose segments are as long as each slide's time budget.

## Units and layout
- `html { font-size: min(0.8333vw, 1.4815vh) }`, so 1rem is 1/120 of a 16:9 screen. Design at 120 × 67.5 rem, and everything scales on any projector.
- Slide padding is 7.5rem 7rem 6.2rem. The text column is 40rem for `left` layouts with a photo or 3D area to the right, 48rem when the right side is empty, and two equal columns for `split`.
- Collage maths: `--x/--y` are percentages of the slide from the top-left. Keep `--x` at 52% or more when the text column is 40rem. Portrait cards are 11rem wide (about 19rem tall with caption) and landscape cards 14rem. Two rows of portraits fit between `--y` 11% and 70%.
- Leave generous space: a slide that looks crowded holds too much. Split it, or move detail into the notes.

## Motion
- Elements rise in reading order: headline lines slide up first, then the `.r` elements one by one, with photos last. Stagger is about 110–140ms, and the ease is `cubic-bezier(.16,.84,.24,1)`.
- Numbers count up once when their slide opens.
- Slides cross-fade over 0.4s. No zooms, spins or bounces.
- **Performance (laptops with integrated graphics):** never animate `filter: blur()` on text, avoid `background-clip: text` gradients on huge type, and pause heavy work on hidden slides. Measure frame gaps with `requestAnimationFrame` timing rather than trusting how it looks.

## Words
- Kicker: 1–3 words ("What we did"). Headline: three lines at most, ending with a full stop ("From 100 emails to 15 real conversations.").
- Stat caption: one short phrase, up to about 6 words. Card: one line.
- Footnote line (`.foot`): sources, and "Simulated / Illustrative / Concept" labels.
- Speaker notes live in `<aside class="notes">` and never appear on the slide.
