# CLAUDE.md — Meeting Cost Calculator

Project-specific rules for this repo. (Global rules in `~/.claude/CLAUDE.md` still apply.)

## What this is
A single-page static calculator. Plain HTML/CSS/JS — no frameworks, no build step, no database, no logins. Keep it that way.

## Tone
Clean and simple. The end user is non-technical; favor clarity over cleverness.

## Never do
- Don't add frameworks, bundlers, or a build step.
- Don't add dependencies or `node_modules`.
- Don't add more files than the job needs — keep it to `index.html`, `styles.css`, `script.js`.

## Project rules
- The "too expensive" threshold lives in `COST_THRESHOLD` in `script.js`. Change it there.
- All inputs must degrade gracefully — blank/invalid means 0, never `NaN` on screen.
