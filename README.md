# HR AI SaaS Platform (MVP)

An interactive, single-page HR control center that demonstrates the MVP workflows requested for law and medical practices: people directory + RBAC, AI-assisted recruiting, onboarding + document management, time + leave tracking, and compliance reporting. The UI ships with curated mock data so the flows can be demoed instantly and is optimized for Netlify deployment.

## Tech Stack

- React 19 + TypeScript (Vite)
- Lightweight CSS (no runtime dependencies) tailored for responsive dashboards
- Netlify-ready configuration (`netlify.toml` and SPA redirects)

## Available Modules

1. **People Directory** – search, add profiles, RBAC tiers, license/cert tracking, org snapshot.
2. **AI Recruiting Assistant** – requisition cards, AI ranking list, resume parsing drop zone, offer package generator stub.
3. **Onboarding & Document Mgmt** – checklist toggles, secure document repository, e-sign timeline.
4. **Time Tracking & Leave** – geo-fenced clock actions, punch log, PTO form + queue, scheduling narrative.
5. **Compliance & Reporting** – license expiration queue, audit log, starter analytics tiles with CSV hinting.

All interactions are stateful so stakeholders can simulate adding profiles, shortlisting candidates, toggling onboarding tasks, exporting time summaries, etc.

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` to explore the dashboard. Run `npm run build` to produce the optimized bundle in `dist/`.

## Deploying to Netlify

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Netlify, **New site from Git**, select the repo, and keep:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Deploy. The included `netlify.toml` and `public/_redirects` ensure SPA-friendly routing and build defaults.

You can also deploy locally via the Netlify CLI:

```bash
npm install
npm run build
npx netlify deploy --prod
```

Point `netlify deploy` at the generated `dist/` folder when prompted.
