# libs

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
Sass variables and helpers used by all other partials. Apart from the vendored helper files, these define the template's design values.

## Key Files

| File | Description |
|------|-------------|
| `_vars.scss` | Maps `$misc`, `$duration`, `$size`, `$font`, `$palette` |
| `_functions.scss` | Map accessors `_palette()`, `_size()`, `_font()`, `_duration()`, `_misc()`, plus `val()` and `remove-nth()` |
| `_mixins.scss` | `icon` and `padding` mixins, `svg-url()` function |
| `_breakpoints.scss` | `breakpoints` setup and `breakpoint('<=medium')` media query mixins |
| `_html-grid.scss` | `html-grid` mixin that generates the 12-column `.row` classes |
| `_vendor.scss` | `vendor` and `keyframes` prefixing mixins |

## For AI Agents

### Working In This Directory
- These values do not reach the live CSS; see `../AGENTS.md`. Use `_vars.scss` to look up the meaning of a color or size in `main.css`.
- `_breakpoints.scss`, `_html-grid.scss`, and `_vendor.scss` are third-party (@ajlkn, MIT). Leave them unmodified.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
