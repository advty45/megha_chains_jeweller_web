# MEGHA CHAINS & JEWELLERS — Website

A complete, standalone HTML, CSS, and vanilla JavaScript website for **Megha Chains & Jewellers** (Chowk Sarafa, Kanpur · Est. 2017). Runs independently on any local machine, Node.js server (`server.mjs`), Render, Vercel, or static host such as GitHub Pages.

## Features Included

- **Interactive Hero & Draggable Lala Character**: Horizontal drag, arrow buttons, keyboard arrow navigation, and scroll parallax.
- **Categories & Curated Collections**: Rings, Jewellery Sets, Gold Chains, and Bangles with Instagram Reels showcase video controls.
- **Searchable & Filterable Catalogue**: Real-time SKU/keyword search, multi-attribute filter panel, wishlist toggle, and multi-view Product Detail Modal.
- **360° Interactive Jewellery Viewer**: Orbital drag, step arrows, range scrubber, auto-rotation toggle, and scroll-linked spin.
- **Transparent Billing Preview & FAQ**: Scroll-triggered animated bill receipt with replay control and expandable FAQs.
- **Multi-Page Navigation**: `index.html` plus standalone subpages inside `html/`.

## Project Structure to Upload to GitHub

Every file **and folder** below (except `node_modules/`, `dist/`, `.env`, `.aistudio/`, and `downloads/`) must be pushed together so CSS, JS, images, videos, and subpages load cleanly:

```text
megha-chains-jewellers/
├── index.html
├── export.html
├── server.mjs
├── package.json
├── package-lock.json
├── metadata.json
├── README.md
├── .env.example
├── .gitignore
├── css/
│   ├── variables.css
│   ├── animations.css
│   └── styles.css
├── js/
│   ├── data.js
│   ├── icons.js
│   ├── components.js
│   └── main.js
├── html/
│   ├── collections.html
│   ├── catalogue.html
│   ├── experience-360.html
│   ├── about.html
│   └── showroom.html
├── assets/
│   ├── images/            # Brand logo, showroom photos, product images, Lala 3D portrait
│   └── videos/            # Showroom & Instagram Reel MP4 videos
└── scripts/
    ├── build.mjs
    └── lint.mjs
```

> **Important GitHub Upload Note:** Do **not** upload only root files through GitHub's file picker—selecting files inside the root folder skips `css/`, `js/`, `html/`, `assets/`, and `scripts/`, leaving raw unstyled HTML. Always drag the folders themselves into GitHub (`Add file -> Upload files`) or push the entire folder from terminal using `git push`.

## Prerequisites

- **Node.js 22.x** (pinned in `package.json` under `"engines"`)

## Environment Setup

This static website has zero front-end API keys. If you run optional server configuration locally:

```bash
cp .env.example .env
```

Available variables in `.env`:

- `PORT` — HTTP port (defaults to `3000`; Render sets this automatically).
- `NODE_ENV` — `production` or `development`.
- Any private keys (for example `GEMINI_API_KEY`) must only live in `.env` or your hosting dashboard's Environment Variables and never inside `js/*.js`.

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:3000` (health check: `http://localhost:3000/health`).

Validation and static bundle commands:

```bash
npm run lint
npm run build
```

## Deploy to Render

1. Connect your GitHub repository as a **Web Service** on Render.
2. **Build Command**: `npm install` (or `npm run lint && npm run build`)
3. **Start Command**: `npm start`
4. **Health Check Path**: `/health`
5. **Environment Variables**: `NODE_ENV=production` (Render injects `PORT` automatically).

## Deploy to Vercel

Option A (Static / Build Output — recommended on Vercel):
1. Connect your GitHub repository on Vercel.
2. **Framework Preset**: `Other`
3. **Build Command**: `npm run build`
4. **Output Directory**: `dist`

Option B (Root Static Serving): Leave Build Command empty and Output Directory empty (`.`) so `index.html`, `css/`, `js/`, `html/`, and `assets/` are served directly.

## Deploy to GitHub Pages (Static)

1. Push the complete repository (including `assets/`, `css/`, `html/`, `js/`) to `main`.
2. In your GitHub repo go to **Settings -> Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`, **Branch** to `main`, and **Folder** to `/ (root)`.
4. Save and wait 1–2 minutes; all relative asset paths (`css/...`, `../css/...`) resolve cleanly under `https://<username>.github.io/<repo-name>/`.
