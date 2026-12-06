# Optional: a 3D scene behind every slide

Use this only when the user wants the "wow" version and has time for it. It needs a build step (Vite + TypeScript + three.js). The single-file template does not need it.

## Architecture that works
- **content.ts:** slides as data: `{id, name, seconds, layout, html, notes[], scene?, hidden?}`. Small helpers (`title()`, `kicker()`, `stat()`, `count()`) produce the HTML. `hidden: true` keeps a slide in the file but out of the deck.
- **cues.ts:** one camera cue per slide id: `{cam, look, fov, mood, travel, drift, set: {...}, timeline: {param: [startSeconds, duration]}}`. `set` holds world parameters (0–1) that ease towards their targets; `timeline` ramps a parameter in at a given second after the slide opens. Steps on a "staged" slide (`STEPS[id] = [t1, t2, t3]`) are synced to CSS delays through `--step-n` variables.
- **stage.ts:** one renderer and one camera. On a slide change, the camera flies along a curve to the new cue in `travel` seconds, then drifts slowly. Labels and photo cards are HTML elements projected from 3D points every frame, scaled by `perspective / distance`.
- **deck.ts:** builds `<section class="slide">` from the data, numbers the `.r` elements, and handles keys, the presenter window, the timer and autoplay. It exposes `deck.go(n)` for screenshots.
- **Tests (node:test):** the total time equals the talk length; every slide has a cue; speaking rate is 165 words per minute or less; each slide is at least 8 s; simulated material is labelled; photos exist on disk.

## Hard-won rules
- Check the *transitions*, not only the slides: the camera must not pass through geometry, the view direction must not snap, and no frame may drop.
- Cap 3D resolution at about 1.0–1.3 megapixels and use FXAA instead of MSAA on integrated GPUs. Lights inside groups that get hidden make every material recompile, so toggle their intensity instead.
- Place photo cards relative to the slide's camera (`inView(cue, {x, y, depth, tilt})`, with x and y in -1..1 of the view), so they stay framed whatever the aspect ratio. Keep x above about -0.15 when the text column is 40% wide.
- An embedded live prototype (iframe) on a 3D screen is impressive, but starting it is expensive. Load it before its slide, and don't re-raster it at a new scale every frame.
