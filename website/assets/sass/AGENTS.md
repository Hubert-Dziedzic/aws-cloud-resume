# sass

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
The original Hyperspace Sass source. No page loads it and nothing in the repository compiles it. It serves as a readable reference for the template part of `../css/main.css`.

## Key Files

| File | Description |
|------|-------------|
| `main.scss` | Entry point: sets breakpoints and imports all partials |
| `noscript.scss` | Entry point for the no-JavaScript stylesheet |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `libs/` | Variables, functions, and mixins (see `libs/AGENTS.md`) |
| `base/` | Reset, page, and typography (see `base/AGENTS.md`) |
| `components/` | Reusable UI pieces (see `components/AGENTS.md`) |
| `layout/` | Page regions (see `layout/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- **An edit here has no effect on the site.** Make style changes in `../css/main.css`.
- **Do not compile over `../css/main.css`.** The project, technology, experience, and certification styles are missing from the Sass and would be lost.
- To make Sass the source again, first port the custom part of `main.css` into a partial, then compare the compiled output with the current file.
- The code predates Sass modules: it uses `@import`, `/` division, `darken()`, and `@elseif`, all deprecated in current Dart Sass.

### Common Patterns
- Import order matters: `libs` first, then `base`, `components`, `layout`.
- Values come from the maps in `libs/_vars.scss` through `_palette()`, `_size()`, `_font()`, `_duration()`, and `_misc()`.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
