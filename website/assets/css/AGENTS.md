# css

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
`site.css` is the only stylesheet. It is the working source, not a build artifact.

## For AI Agents

### Working In This Directory
- Colors are custom properties in `:root`: `--v` (visit line, also the accent), `--d` (deploy line), `--c` (counter line), `--bg`, `--zone`, `--card`, `--ink`, `--soft`. Use them instead of literal values.
- `--w`, `--cw`, `--t`, and `--G` set the drawing width, content width, line thickness, and gutter. The lines meet only if these stay shared, so do not replace them with fixed sizes.
- The main breakpoint is 1000px. Smaller adjustments sit at 1200/1300px, 700px, 600px, 480px, and 390px.
- Later rules override earlier ones in places. Search the whole file for a selector before changing it.
- Rules under `.sub` apply only to the hackathon pages.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
