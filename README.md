# Portfolio

A Next.js portfolio, exported as a static site and deployed to GitHub Pages at
[shwethaa-rajagopalan.github.io](https://shwethaa-rajagopalan.github.io).

## Local development

```bash
npm run dev
```

## Add or edit projects

Add project details in `app/projects.ts`. Each project gets a static detail page
at `/projects/<slug>`. The `/about` page contains resume information including
experience, skills, certifications, and education. Update the profile and
contact details in `app/page.tsx` and `app/about/page.tsx` as needed.

## Deploy

Pushing to `main` builds the static site and deploys it to GitHub Pages through
the workflow in `.github/workflows/deploy.yml`. To preview the production export
locally, run:

```bash
npm run build
npx serve out
```
