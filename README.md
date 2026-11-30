# khushir11.github.io

Personal portfolio of **Khushi Rai**: B.Tech Computer Science and Engineering (Software Engineering), SRM Institute of Science and Technology, class of 2027.

Live at **https://khushir11.github.io/**

It's a static site in plain HTML, CSS and JavaScript, with no build step and no framework. GitHub Pages serves it straight from the `main` branch.

## Structure

```
index.html          Page markup, SEO metadata, inline SVG icons
style.css           Design tokens (dark/light), layout, components, responsive rules
script.js           Project and certification data, case-study dialog, live GitHub stats, theme and nav
MY-RESUME.pdf       Current resume (linked from the hero and contact sections)
assets/
  projects/         Real screenshots of Sleep360 and RecallIQ
  certificates/     Certificate images shown in the lightbox
  fonts/            Self-hosted Newsreader and Hanken Grotesk (SIL Open Font License)
  *.pdf             Certificate PDFs
  profile.jpg       Portrait
robots.txt, sitemap.xml, .nojekyll
```

## Editing content

- **Projects:** edit the `PROJECTS` array at the top of `script.js`. Each project has a summary, highlights, problem, implementation notes, tech list, links and screenshots. Featured projects appear in the order they're listed.
- **Certifications:** edit the `CERTIFICATIONS` array in `script.js`.
- **Resume:** replace `MY-RESUME.pdf` and keep the same file name.
- **About, skills, experience, education, contact:** edit `index.html` directly.

## GitHub section

The stats come from the public GitHub REST API on each visit and are cached for 30 minutes in `sessionStorage`. The contribution graph is an image from `ghchart.rshah.org`. If either service is unavailable, the section shows a short message and a link to the GitHub profile instead of made-up numbers.

## Run locally

```bash
python -m http.server 8080
# open http://localhost:8080
```

## Deploy

Push to `main`. In **Settings → Pages**, set the source to *Deploy from a branch*, choose `main` and `/ (root)`.
