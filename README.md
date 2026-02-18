# 📖 Warm Storybook — Álbum Clássico

A digital baby journal that transforms growth metrics and fleeting moments into a timeless, heirloom-quality storybook. Built with Angular 19.

> *"Reimagining the cold, data-driven tracking app as a warm narrative of a child's first years."*

![Angular](https://img.shields.io/badge/Angular-19-DD0031?style=flat-square&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![License](https://img.shields.io/badge/License-Private-blue?style=flat-square)

---

## ✨ Features

| Screen | Description |
|--------|-------------|
| **The Cover** | Magazine-style dashboard with hero portrait, chapter heading, handwritten vital stats, and navigation ribbons |
| **The Chronicle** | Vertical timeline with dotted "stitch" line, drop-cap storytelling, polaroid photo frames, and milestone badges |
| **New Memory** | Distraction-free split-screen editor with drag-and-drop photo upload, milestone toggle, and polaroid previews |
| **Growth Chart** | Hand-drawn canvas chart with notebook-lined measurement log and inline data entry form |
| **Milestone Gallery** | Polaroid grid with pen-stroke filter bar and CSS 3D card flip to reveal descriptions |

## 🎨 Design Direction

**Digital Heirloom** — Warm, tactile aesthetic mimicking high-quality paper stock, serif typography, and scrapbook-style layouts. Inspired by *Kinfolk Magazine*, *Artifact Uprising* photo books, and classic library archives.

- **Palette:** Leather brown, aged paper, dried wheat, soft charcoal
- **Typography:** Playfair Display · Lora · Caveat · Lato
- **Effects:** Paper grain texture, lifted shadows, double-border photo frames, micro-animations

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- npm 9+

### Installation

```bash
git clone <repository-url>
cd warm-storybook
npm install
```

### Development Server

```bash
npx ng serve
```

Navigate to `http://localhost:4200/`. The app will auto-reload on file changes.

### Production Build

```bash
npx ng build
```

Build artifacts are stored in the `dist/` directory.

---

## 📁 Project Structure

```
src/
├── index.html                          # Google Fonts + Material Icons
├── styles.css                          # Design tokens + global styles
└── app/
    ├── app.ts / app.html / app.css     # Root layout + sidebar navigation
    ├── app.routes.ts                   # Lazy-loaded routing
    ├── models/
    │   └── data.models.ts              # TypeScript interfaces
    ├── services/
    │   └── data.service.ts             # In-memory data service + mock data
    └── pages/
        ├── cover/                      # The Cover (Dashboard)
        ├── chronicle/                  # The Chronicle (Timeline)
        ├── new-memory/                 # New Memory (Entry Creator)
        ├── growth/                     # Growth Chart (Measurements)
        └── milestones/                 # Milestone Gallery
```

---

## 📚 Documentation

- [**DOCUMENTATION.md**](./DOCUMENTATION.md) — Detailed implementation reference
- [**MVP_ROADMAP.md**](./MVP_ROADMAP.md) — Gap analysis & launch roadmap

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Angular 19 (standalone components) |
| Language | TypeScript 5.7 |
| Styling | Vanilla CSS with custom properties |
| Charts | HTML5 Canvas (custom hand-drawn renderer) |
| Fonts | Google Fonts (Playfair Display, Lora, Caveat, Lato) |
| Icons | Material Icons Outlined |
| Data | In-memory service with mock data |
