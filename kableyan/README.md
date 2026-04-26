# KABLEYAN – Sustainable Energy App

A full-featured Next.js web app replicating the Kableyan mobile UI design, ready for Vercel deployment.

## Features

- **Splash Screen** → auto-transitions to Login
- **Login / Sign Up** – form validation, interactive fields
- **Home Dashboard** – credits, stats, bill impact, quick actions
- **Submit Plastic Waste** – select type, enter quantity, live credit estimate
  - **Drop at Kiosk** → opens real camera scanner (QR scan simulation)
  - **Schedule Pickup** → date/time picker modal
- **Transaction History** – filter by All / Bottles / Other Plastics / Pending, tap for details
- **Kiosks** – interactive SVG map with pinned kiosks, search, filter, tap for details
- **Profile** – stats, achievements, settings, sign out

## Deploy to Vercel

### Option 1 – Vercel CLI
```bash
npm i -g vercel
cd kableyan
vercel
```

### Option 2 – GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo → Deploy

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Tech Stack

- **Next.js 14** (Pages Router)
- **React 18**
- **CSS Variables** design system
- **Google Fonts** – Outfit + DM Sans
- Camera API for QR scanner
- SVG map for kiosk locations
