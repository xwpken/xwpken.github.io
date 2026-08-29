# Weipeng Xu — personal website

Personal academic website built with Jekyll and the al-folio theme.

## Local preview

Start the website with Docker:

```bash
docker compose up
```

Open <http://localhost:8080>. Markdown, YAML, Liquid, JavaScript, and SCSS changes are normally rebuilt automatically.

If `_plugins/plain_notes_generator.rb` is changed, restart the server:

```bash
docker compose restart jekyll
```

Before deployment, run a clean production build:

```bash
docker compose exec -T jekyll sh -lc 'JEKYLL_ENV=production bundle exec jekyll build --destination /tmp/site-check'
```

Stop the local server with:

```bash
docker compose down
```

## Main content

| Content | Location |
| --- | --- |
| Homepage biography | `_pages/about.md` |
| Profile photo | `assets/img/avatar.jpg` |
| Contact and social links | `_data/socials.yml` |
| CV | `_pages/cv.md` and `assets/pdf/cv.pdf` |
| Publications | `_bibliography/papers.bib` |
| Projects | `_projects/` and `assets/img/` |
| Technical notes | `_notes/` |
| News page, currently disabled | `_pages/news.md` |

## Homepage

Edit the biography in `_pages/about.md` and replace `assets/img/avatar.jpg` to update the profile photo. Contact links such as email, GitHub, Google Scholar, ResearchGate, and LinkedIn are configured in `_data/socials.yml`.

The homepage project section displays projects whose Markdown file contains:

```yaml
featured: true
```

## CV

The CV page embeds `assets/pdf/cv.pdf`. To update it, replace that PDF while keeping the same filename; no HTML or structured CV data needs to be edited.

The CV navigation item is controlled by `_pages/cv.md`:

```yaml
nav: true
nav_order: 1
```

## Publications and citations

Add and edit publications in `_bibliography/papers.bib`. A typical entry uses fields such as:

```bibtex
@article{paper_key,
  title={Paper title},
  author={Author One and Author Two},
  journal={Journal name},
  year={2026},
  doi={https://doi.org/...},
  url={https://doi.org/...},
  abbr={Journal},
  selected={true},
  bibtex_show={true},
  google_scholar_id={PUBLICATION_ID}
}
```

`google_scholar_id` is the ID of the individual publication, not the author profile ID. It is the value after `citation_for_view=wNQmcPEAAAAJ:` in that publication's Google Scholar URL.

The author profile ID is configured in `_data/socials.yml`. `.github/workflows/update-citations.yml` updates `_data/citations.yml` every Monday, Wednesday, and Friday. Citation counts appear as Scholar badges beside publications that have a `google_scholar_id`.

## Projects

Each project is one Markdown file under `_projects/`. Put its local image or GIF in `assets/img/` and reference it from the project file:

```yaml
---
layout: page
title: Project name
description: Short project description
category: software
img: /assets/img/project-image.png
importance: 50
featured: false
redirect: https://github.com/user/repository
---
```

Projects are sorted by ascending `importance`; smaller numbers appear first. A project without `importance` receives the default value `9999` and appears at the end.

Set `featured: true` to show a project on the homepage. The Projects page shows every project regardless of `featured`.

Optional image adjustments can be added to an individual project:

```yaml
media_scale: 1.1
media_offset_y: -0.1rem
```

`media_scale` changes the displayed size. A negative `media_offset_y` moves the image upward, and a positive value moves it downward.

Jekyll automatically creates responsive WebP versions of project images. After replacing an image with the same filename, wait for the rebuild to finish and hard-refresh the browser if the old image is still cached.

## Technical notes

Notes are maintained as plain Markdown or Jupyter Notebook files under `_notes/`. Markdown files do not need front matter; use the first level-one heading as the page title:

```markdown
# Note title

Write the note here.
```

No numeric filename prefix is required. Use a short descriptive filename such as `newton-method.md`. Previous and Next links are generated automatically between files in the same directory.

The directory structure determines the URL and the breadcrumb shown above each page. For example:

```text
_notes/fem/nonlinear/newton-method.md
```

becomes:

```text
/notes/fem/nonlinear/newton-method/
```

When creating a new notes directory, also add an `index.md` overview so its breadcrumb link has a valid destination. Images and other assets can be stored beside a note and referenced with ordinary relative paths:

```markdown
![Description](images/example.png)
```

Use standard Markdown math syntax:

```markdown
Inline math: $E = mc^2$

$$
\boldsymbol{K}\boldsymbol{u}=\boldsymbol{f}
$$
```

Leave blank lines around headings, lists, blockquotes, tables, and display equations. Jupyter Notebook files are rendered automatically but their code cells are not executed during the website build.

Notes are included in the site search automatically.

## News

News support is retained but disabled. To enable it:

1. Create `_news/` and add news entries as Markdown files.
2. Remove `_pages/news.md` from the `exclude` list in `_config.yml`.
3. Change `nav: false` to `nav: true` in `_pages/news.md`.

## Navigation

Navigation labels and order are configured in the front matter of files under `_pages/`. `nav: true` displays a page, and a smaller `nav_order` places it earlier.

The Notes navigation entry is generated by `_plugins/plain_notes_generator.rb` rather than a file under `_pages/`.

## Deployment

`.github/workflows/deploy.yml` builds and deploys the site to GitHub Pages when relevant website files are pushed to `main` or `master`. The workflow can also be started manually from the GitHub Actions page.

Before pushing a large content or layout change, verify the affected pages at <http://localhost:8080> and run the production build command shown above.

Do not edit `_site/` or `.jekyll-cache/`. They are generated locally, ignored by Git, and recreated automatically.
