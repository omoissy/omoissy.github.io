# Portfolio site

Personal portfolio: data science, data engineering and LLM evaluation work.

Built with Next.js (static export), Tailwind CSS and Framer Motion. All page content lives in [`content/site.ts`](content/site.ts).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Deploy

- **GitHub Pages:** `.github/workflows/pages.yml` builds and deploys on every push to `main`. In the repo settings, set Pages to "GitHub Actions". The workflow sets `BASE_PATH` automatically: empty for a `omoissy.github.io` repo, `/<repo-name>` for a project page.
- **Vercel:** import the repo with default settings. `BASE_PATH` stays empty, so the site serves from the root.

The resume linked from the site is `public/resume.pdf`.
