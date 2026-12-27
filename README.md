# Personal Homepage — Tongzheng Ren

Static academic homepage built with [Astro](https://astro.build), Tailwind CSS v4, MDX, and KaTeX.

## Local Development

```bash
npm install
npm run dev
```

Build and preview locally:

```bash
# Root deployment (e.g., <username>.github.io or custom domain)
npm run build
npm run preview

# Project subpath deployment (e.g., <username>.github.io/homepage)
BASE_PATH=/homepage npm run build
```

## Updating Content

- **Profile, Bio, Experience, Education, Service**: edit `src/data/profile.ts`.
- **Publications**: add or edit structured entries in `src/data/publications.ts`. Set `selected: true` to feature a paper on the home page.
- **Projects**: add or edit MDX files in `src/content/projects/`. Each file supports LaTeX math (`$...$`, `$$...$$`), code blocks, external links, and `featuredPapers` IDs referencing `src/data/publications.ts`.

## Deploying to GitHub Pages

1. Push this repository to GitHub (either `<username>.github.io` for a root site, or any project repository such as `homepage`).
2. In repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` workflow builds and deploys automatically on pushes to `main`:
   - Uses `BASE_PATH=/` when the repository is `<owner>.github.io`, and `BASE_PATH=/<repo>` otherwise.
   - Optionally set a repository variable `SITE_URL` if deploying with a custom domain.
