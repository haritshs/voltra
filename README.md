# Voltra — Smart Building Energy Dashboard

A 7-page energy management dashboard for commercial buildings, designed in Figma and built with React, TypeScript and Tailwind CSS.

**[Live demo →](https://voltra-five.vercel.app)** · Designed and built by Harits Suseno

![Voltra Energy Center](docs/screenshots/overview.webp)

## Pages

| | |
| --- | --- |
| ![Floors](docs/screenshots/floors.webp) **Floors** — 24-floor load stack, live floor plan and hourly load vs baseline | ![Devices](docs/screenshots/devices.webp) **Devices** — fleet health, filterable device table and live detail panel |
| ![Alerts](docs/screenshots/alerts.webp) **Alerts** — inbox grouped by severity, alert lifecycle and activity history | ![Reports](docs/screenshots/reports.webp) **Reports** — monthly summary, 12-month trend and CSV / PDF export |
| ![Automations](docs/screenshots/automations.webp) **Automations** — flow builder with zoom and an animated test run | ![Settings](docs/screenshots/settings.webp) **Settings** — building profile, tariffs and team roles with live validation |

## Highlights

- **Charts built from scratch in SVG** — gauge, Sankey energy flow, donut, hourly bars and trend lines, no chart library
- **Connected UI state** — filters, selections and on/off switches stay in sync across cards
- **Alert lifecycle** — open → acknowledged → resolved, with notes and an activity timeline
- **Flow builder** — data-driven nodes and connectors, zoom controls and a step-by-step test run
- **Real exports** — CSV download, print-to-PDF and copy-link
- **Form UX** — live validation, unsaved-change count, discard and a leave-page warning
- **Design tokens** — Figma colours, radii and type mapped 1:1 to Tailwind v4 theme variables

## Tech stack

React · TypeScript · Vite · Tailwind CSS v4 · React Router · Lucide icons · Vercel

## Process

1. **Concept** — explored the dashboard direction with pen.dev
2. **Design** — rebuilt every page in Figma at 1920 × 1080 with a shared component library and Lexend type
3. **Motion** — prototyped camera-style motion previews for social media
4. **Build** — translated design tokens to Tailwind and built each page as typed, data-driven React components

## Project structure

```
src/
├── components/   ui (Card, Button, Switch…) and layouts (TopNav, PageHeader, AppShell)
├── features/     one folder per page: overview, floors, devices, alerts, reports, automations, settings
├── data/         mock data for each page
├── types/        shared TypeScript types
├── lib/          helpers (cn, format, chart, download)
└── pages/        route components
```

## Run locally

```bash
git clone https://github.com/haritshs/voltra.git
cd voltra
npm install
npm run dev
```

Open http://localhost:5173. Best viewed at 1920 × 1080.

> All data in this project is mock data for demonstration purposes.

## Contact

**Harits Haru Suseno** — UI/UX Designer, Indonesia

[Email](mailto:harits.hs@gmail.com)