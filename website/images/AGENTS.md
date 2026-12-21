# images

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
Images referenced by the HTML pages. Background art used by the stylesheet is in `../assets/css/images/`.

## Key Files

| File | Used by |
|------|---------|
| `terminal.png` | Favicon on every page |
| `og-cover.png` | Link preview image (1200x630) in the Open Graph tags of every page |
| `pic01.jpg` | About section of `index.html` |
| `hackyeah.jpg` | Participant badge in `hackathon-hackyeah.html` |
| `ugotit-wykres.png` | Results chart in `hackathon-ugotit.html` |
| `ugotit-punkty.png` | Score breakdown in `hackathon-ugotit.html` |

## For AI Agents

### Working In This Directory
- Images are served as committed, with no resizing step. Compress them first and strip metadata, since the files are public.
- In `.spotlights` sections, `main.js` hides the `<img>` and shows it as a cropped background; `data-position` sets the focal point.
- Before deleting an image, search the HTML and CSS for its file name.

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
