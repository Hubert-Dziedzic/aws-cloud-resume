# website

**Parent context:** `../AGENTS.md`
**Generated:** 2026-12-21 · **Updated:** 2026-12-21

## Purpose
The static portfolio site, drawn as a metro map: colored lines run through the page and sections are stops on them. This directory is synced to the S3 bucket as is, without `AGENTS.md` files; nothing is built.

## Key Files

| File | Description |
|------|-------------|
| `index.html` | Main page: hero with the map of this website, projects, experience, education, skills, certifications, contact form |
| `hackathon-hackyeah.html` | HackYeah 2026 / CloudLookout detail page |
| `hackathon-ugotit.html` | UGOT.IT hackathon results page |
| `robots.txt`, `sitemap.xml` | Crawler files; add new pages to the sitemap |

## Subdirectories

| Directory | Purpose |
|-----------|---------|
| `assets/` | CSS, JavaScript, and font (see `assets/AGENTS.md`) |
| `images/` | Page images and favicon (see `images/AGENTS.md`) |

## For AI Agents

### Working In This Directory
- **Everything here is published** except `AGENTS.md` files, which the deploy workflow excludes. Never put secrets, drafts, or private notes in this tree.
- Pages share no templating. A change to the head, header, or footer must be repeated in each page.
- The header menu of `index.html` links to `#projects`, `#experience`, `#education`, `#skills`, `#certs`, and `#contact`. The hackathon pages link to `index.html#projects`.
- The hero map exists twice: `.map.wide` from 1000px and `.map.slim` below. Change both, and their `aria-label` texts.
- The map describes the real architecture. Update it when the infrastructure changes.
- In the years diagram (`.years`), dates live in `data-from` and `data-to`; without `data-to` a job is current. `site.js` turns them into positions. The inline `left` and `width` are only the fallback without JavaScript.
- Each page has its own title, description, canonical URL, and Open Graph tags. Update them with the content.
- The contact form posts to Formspree, not to the project's Lambda.

### Testing Requirements
Serve on port 3000, the only local origin the API's CORS rules allow:

```bash
python3 -m http.server 3000 --directory website
```

Check widths of 360, 390, 760, 1000, and 1440px. Every page calls the live counter API, so local viewing raises the real visit count; block the request in the browser when testing repeatedly.

### Common Patterns
- Hackathon pages use `<main class="sub">` with `prose`, `card`, `tags`, `stats`, and `pair`; `index.html` uses `pan` panels with a `flow` or `lab` diagram.
- `<i class="halt">` draws a stop on the line at the left edge.
- Text must keep a contrast ratio of at least 4.5:1.

## Dependencies

### Internal
- `terraform/lambda.tf` - visitor counter API
- `.github/workflows/front-end-cicd.yml` - deployment

### External
- Formspree (contact form), Credly and OpenEDG (certificate verification links)

## Manual Notes

Notes under this heading are written by humans and preserved on regeneration.
