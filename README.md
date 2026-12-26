# The Arco Compiler Project Website

Source repository for **[arco-compilers.github.io](https://arco-compilers.github.io/)** — the website of **The Arco Compiler Project** (*Agentic Rigorous Compiler Optimizations*).

## Local Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check && astro build -> dist/
npm run preview   # preview built static site
```

## Updating Content

Project content lives in structured YAML files under `src/data/` so updates require no HTML/CSS edits:

| File | What it controls |
|---|---|
| `src/data/publications.yaml` | Peer-reviewed papers, preprints, pipeline tags, links, and BibTeX |
| `src/data/tools.yaml` | Interactive browser apps, research artifacts, and program reducers |
| `src/data/people.yaml` | Contributors and maintainers (uses GitHub avatars by default; override with `avatar: /avatars/<file>` in `public/avatars/`) |
| `src/data/pipeline.yaml` | The ARCO compiler loop stages and linked tools/papers |
| `src/data/news.yaml` | Recent updates shown on the homepage |

Site-wide metadata, navigation, contact details, and analytics live in `src/config/site.ts`.

## Deployment

Pushes to `main` automatically run `.github/workflows/pages.yml`, which type-checks, builds `dist/`, and deploys to GitHub Pages (configure repository Settings → Pages → Source: **GitHub Actions**).
