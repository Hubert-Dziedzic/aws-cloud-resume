# website

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
The static portfolio site, built on the HTML5 UP "Hyperspace" template. This directory is synced to the S3 bucket as is, without `AGENTS.md` files; nothing is built.

## Key Files

| File | Description |
|------|-------------|
| `index.html` | Main page with sidebar navigation: intro, about, projects, skills, experience and education, certifications, contact form |
| `hackathon-hackyeah.html` | HackYeah 2026 / CloudLookout detail page |
| `hackathon-ugotit.html` | UGOT.IT hackathon results page |
| `robots.txt`, `sitemap.xml` | Crawler files; add new pages to the sitemap |
| `LICENSE.txt`, `README.txt` | Template license and credits |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `assets/` | CSS, JavaScript, Sass, and fonts (see `assets/AGENTS.md`) |
| `images/` | Page images and favicon (see `images/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- **Everything here is published** except `AGENTS.md` files, which the deploy workflow excludes. Never put secrets, drafts, or private notes in this tree.
- Keep the footer credit to HTML5 UP; the CCA 3.0 license requires it.
- Pages share no templating. A change to the header, footer, or script list must be repeated in each page.
- Section IDs in `index.html` (`intro`, `one`, `projects`, `two`, `certifications`, `three`) are targets for the sidebar, the mobile menu, and for links such as `index.html#certifications` on the hackathon pages.
- Keep the script order: jQuery, scrollex, scrolly, browser, breakpoints, util, main.
- `main.css?v=2` and `main.js?v=2` bypass copies that browsers stored before the deploy set `Cache-Control`. Later edits do not need a new number.
- Each page has its own title, description, canonical URL, and Open Graph tags. Update them with the content.
- `index.html` has two menus: `#sidebar`, and `#mobile-nav` at 736px and below.
- The contact form posts to Formspree, not to the project's Lambda.

### Testing Requirements
Serve on port 3000, the only local origin the API's CORS rules allow:

```bash
python3 -m http.server 3000 --directory website
```

Check the desktop layout and widths below 1280px, 980px, and 736px. Every page that loads `main.js` calls the live counter API, so local viewing raises the real visit count; block the request in the browser when testing repeatedly.

### Common Patterns
- Interior pages use `<header id="header">` plus `<section id="main" class="wrapper">`; `index.html` uses `<section id="sidebar">`.
- Cards use `project-card`, `experience-card`, `education-card`, and `cert-card`; labels use `tech-tag` and `tech-pill`.
- Text must keep a contrast ratio of at least 4.5:1. Use `#ffe3f0` for accent text and `#ff9ecb` for icons; `#b74e91` is only for decoration.
- Icons are Font Awesome 5 classes, such as `icon solid fa-award` or `icon brands fa-aws`.

## Dependencies

### Internal
- `terraform/lambda.tf` - visitor counter API
- `.github/workflows/front-end-cicd.yml` - deployment

### External
- Formspree (contact form), Credly and OpenEDG (certificate verification links)

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
