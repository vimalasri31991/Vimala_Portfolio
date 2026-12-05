# Vimala Sri Nimmalapudi — Developer Portfolio

Personal developer portfolio built with React, TypeScript, Vite, Tailwind CSS, and Lucide React.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Free Deployment

### Option 1: Vercel (Fastest)
1. Push this repository to GitHub.
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New Project**.
3. Select the portfolio repository — Vercel automatically detects Vite (`npm run build`, output directory `dist`).
4. Click **Deploy** to get a public `.vercel.app` URL.

### Option 2: GitHub Pages
1. Push this repository to GitHub on the `main` branch.
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The included workflow in `.github/workflows/deploy.yml` builds and publishes `dist/` automatically on every push to `main`.
