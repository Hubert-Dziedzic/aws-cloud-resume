# css

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
The stylesheets loaded by every page. `main.css` is the working source, not a build artifact.

## Key Files

| File | Description |
|------|-------------|
| `main.css` | Template styles, then the site's own styles from `.projects-grid` (about line 4051) to the end |
| `noscript.css` | Makes animated content visible when JavaScript is off |
| `fontawesome-all.min.css` | Font Awesome Free 5.15.4, imported by `main.css`; do not edit |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `images/` | Stylesheet background art (see `images/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- Add new styles in the custom part at the end of `main.css`, next to related rules, rather than editing template rules.
- The custom part covers the hero, mobile menu, projects, skills, experience and education, and certifications. It uses plain CSS with 4-space indentation and some Polish comments; the template part uses tabs.
- Colors are literal values. Accent text is `#ffe3f0`, icons are `#ff9ecb`, and `#b74e91` is only for decoration because it is unreadable as text here. Borders and surfaces use translucent white.
- Template breakpoints are 1680, 1280, 980, 736, 480, and 360px. Custom rules use 1280px, 980px, and 736px.

### Testing Requirements
Check the affected page at desktop, tablet, and phone widths. Shared cards such as `.project-card` and `.experience-card` also appear on `hackathon-hackyeah.html`.

## Dependencies

### Internal
- `../webfonts/` - fonts referenced by `fontawesome-all.min.css`
- `../sass/` - origin of the template part only

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
