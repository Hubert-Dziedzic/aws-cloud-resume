# assets

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
Styles, scripts, and fonts for the site: mostly Hyperspace template files plus the site's own additions in `css/main.css` and `js/main.js`.

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `css/` | Stylesheets the pages load (see `css/AGENTS.md`) |
| `js/` | Vendored libraries and site scripts (see `js/AGENTS.md`) |
| `sass/` | Original template Sass, out of sync with the CSS (see `sass/AGENTS.md`) |
| `webfonts/` | Font Awesome font files (see `webfonts/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- **Edit `css/main.css` directly.** The site's own styles exist only there, so compiling `sass/` over it would delete them.
- File names carry no content hash. CloudFront is invalidated on deploy, but a returning visitor's browser may still hold an old copy.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
