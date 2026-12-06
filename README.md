# Pitch Claude Skills

[Claude Code](https://claude.com/claude-code) skills for building **cinematic, browser-based pitch presentations**: a better-looking alternative to PowerPoint for demo days, investor pitches and project reviews.

## Skills

| Skill | What it does |
|---|---|
| [`web-pitch-deck`](skills/web-pitch-deck/) | Builds a full-screen web pitch deck with big rising headlines, monospace labels, stat rows, card grids, tilted polaroid photo collages, speaker notes, per-slide time budgets and a talk timer. A three.js 3D scene behind each slide is optional. |

### What a deck looks like
- A dark navy stage fading to pale silver (or warm sand), with white bold headlines on the dark side and photos on the light side.
- Every slide fits one screen: nothing scrolls, and text rises in, line by line.
- Numbers count up, and photos pop in as tilted polaroid cards.
- The deck carries its own speaker notes (N), timer (T), full-screen mode (F) and progress bar.
- It is one HTML file, with no build step and nothing to install, and it runs in any browser.

## Install

### Option 1: download
1. Click **Code → Download ZIP** on this page and unzip it.
2. Copy the `skills/web-pitch-deck` folder into your Claude skills folder:
   - **Windows:** `C:\Users\<you>\.claude\skills\web-pitch-deck\`
   - **macOS / Linux:** `~/.claude/skills/web-pitch-deck/`
3. Check that `SKILL.md` sits directly inside `web-pitch-deck`, not in an extra nested folder.

### Option 2: git
```bash
git clone https://github.com/Vishwa-Balasubramanian/pitch_claude_skills.git
# macOS / Linux
mkdir -p ~/.claude/skills && cp -r pitch_claude_skills/skills/web-pitch-deck ~/.claude/skills/
# Windows (PowerShell)
Copy-Item -Recurse pitch_claude_skills\skills\web-pitch-deck $HOME\.claude\skills\
```

To share a skill with one project's team only, put it in `<project>/.claude/skills/` and commit it.

## Use
Start Claude Code and ask, for example:
- *"Make a 5-minute pitch deck for my startup from these notes."*
- *"Turn my PowerPoint outline into a web pitch deck."*
- *"Merge slides 11 and 12 into one slide with a photo collage."*

Or type `/web-pitch-deck`.

Claude copies the starter template, fills it with your story, numbers and photos, then screenshots every slide to check the layout before handing it over.

## Content rules the skill follows
- One idea per slide, on one screen, in large plain type.
- No invented numbers, names or quotes. Every figure needs a source.
- Anything simulated, illustrative or a concept is labelled as such on the slide.
- The speaker script belongs to the presenter. Claude leaves placeholders unless asked to write it.

## Requirements
- Claude Code.
- A modern browser to present.
- To use the screenshot checker (`scripts/shoot.mjs`): Node.js 22+ and Chrome or Edge.

## Repository layout
```
skills/
  web-pitch-deck/
    SKILL.md              instructions Claude follows
    template/index.html   one-file starter deck
    scripts/shoot.mjs     screenshots every slide, flags anything off-screen
    references/           design system and the optional 3D version
```

## Contributing
Pull requests are welcome: new slide layouts, themes or more skills. Put each skill in its own folder under `skills/` with a `SKILL.md`.
