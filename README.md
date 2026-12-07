# Portfolio — nehith.dev

Personal portfolio site. React + TypeScript + Tailwind, built with Vite and deployed as a static site to GitHub Pages.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5000
npm run build    # outputs to dist/
npm run check    # type check
```

## Layout

```
client/
  index.html            page shell, meta tags, fonts
  public/               copied as-is into the site
    CNAME               custom domain (nehith.dev)
    resume.pdf          served at /resume.pdf
    attached_assets/    images used by the site
  src/
    pages/              Portfolio (home), BlogPost, not-found
    components/         page sections (Hero, Projects, Experience, ...)
      animations/       ScrollReveal
      ui/               shadcn/ui primitives
    hooks/, lib/        small helpers
docs/                   design guidelines
.github/workflows/      deploy to GitHub Pages on push to main
```

## Deploy

Pushing to `main` builds the site and publishes `dist/` to GitHub Pages. `index.html` is copied to `404.html` so blog links like `/blog/...` work on direct visits.

To update the CV, replace `client/public/resume.pdf`.
