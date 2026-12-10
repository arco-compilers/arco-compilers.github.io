# ARCO Lab Website

Source repository for **[arco-compilers.github.io](https://arco-compilers.github.io/)** — the website of **ARCO Lab** (*Agentic Rigorous Compiler Optimizations*) at the Cheriton School of Computer Science, University of Waterloo.

## Local Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check && astro build -> dist/
npm run preview   # preview built static site
```

## Updating Content

Lab content lives in structured YAML files under `src/data/` so updates require no HTML/CSS edits:

| File | What it controls |
|---|---|
| `src/data/publications.yaml` | Peer-reviewed papers, preprints, pipeline tags, links, and BibTeX |
| `src/data/tools.yaml` | Interactive browser apps, research artifacts, and program reducers |
| `src/data/people.yaml` | Lab members (uses GitHub avatars by default; override with `avatar: /avatars/<file>` in `public/avatars/`) |
| `src/data/pipeline.yaml` | The 6-stage ARCO research loop and code specimens |
| `src/data/news.yaml` | Recent updates shown on the homepage |

Site-wide metadata, navigation, contact details, and analytics live in `src/config/site.ts`.

## Deployment

Pushes to `main` automatically run `.github/workflows/pages.yml`, which type-checks, builds `dist/`, and deploys to GitHub Pages (configure repository Settings → Pages → Source: **GitHub Actions**).
