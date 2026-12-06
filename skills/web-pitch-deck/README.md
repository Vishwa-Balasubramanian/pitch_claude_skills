# web-pitch-deck: a Claude Code skill

Makes cinematic, browser-based pitch presentations: big rising headlines, stat rows, polaroid photo collages, speaker notes and a talk timer. A 3D scene behind each slide is optional.

## Install
Copy this folder into one of these:
- `~/.claude/skills/web-pitch-deck/` makes it available in all your projects;
- `<project>/.claude/skills/web-pitch-deck/` makes it available to everyone who works on that project (commit it).

Then ask Claude something like *"make a 5-minute pitch deck for my startup from these notes"* or run `/web-pitch-deck`.

## Contents
- `SKILL.md`: workflow and content rules Claude follows.
- `template/index.html`: a one-file starter deck with no dependencies. Open it in a browser. Keys: arrows, F (full screen), N (notes), T/R (timer).
- `scripts/shoot.mjs`: screenshots every slide with headless Chrome or Edge and reports anything off-screen. Needs Node 22+.
- `references/design.md`: the design system. `references/3d-scenes.md`: the optional three.js version.
