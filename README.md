# Red Bull — Landing Page Concept

A single-page, animation-heavy landing page concept for the Red Bull energy drink brand, built with React 19, Vite, and Tailwind CSS v4. It includes a custom WebGL background, scroll-driven reveal animations, an accessible flavor carousel, flip cards, an events countdown/accordion, and full on-page SEO.

> **Disclaimer:** This is an unofficial, non-commercial fan/concept project created for demonstration purposes. It is not affiliated with, endorsed by, or produced on behalf of Red Bull GmbH.

## Features

- **Animated WebGL background** — a domain-warped FBM noise shader rendered on `<canvas>`, with adaptive resolution scaling and a frame-rate cap for lower-end devices.
- **Scroll-linked reveals** — a single shared `IntersectionObserver` drives fade/slide-in animations across every section, replacing the far more expensive one-observer-per-element pattern.
- **Flavor carousel** (`Drinks`) — keyboard, touch-swipe, and autoplay navigation with pause-on-hover/focus and full `prefers-reduced-motion` support.
- **Flip cards** (`Athletes`) — one card open at a time, keyboard-accessible, 3D CSS transform.
- **Event countdown + accordion** (`Events`) — a live countdown to the next event and expandable details for the rest of the calendar.
- **Sticky header** with scroll-spy active-state highlighting and a mobile slide-in menu.
- **SEO out of the box** — descriptive meta tags, Open Graph/Twitter Card previews, JSON-LD structured data, `robots.txt`, `sitemap.xml`, and a web app manifest.

## Tech stack

| Purpose            | Tool                                      |
| ------------------ | ------------------------------------------ |
| UI framework       | [React 19](https://react.dev)              |
| Build tool         | [Vite](https://vite.dev)                   |
| Styling            | [Tailwind CSS v4](https://tailwindcss.com) |
| Icons              | [lucide-react](https://lucide.dev)         |
| Class name utils   | `clsx` + `tailwind-merge`                  |
| Linting            | [oxlint](https://oxc.rs)                   |

## Project structure

```
src/
├── components/       One React component per file
│   └── ui/            Small reusable pieces (cards, slides, icons, list items)
├── hooks/             Reusable React hooks (useInView, useParallax, useScrollProgress, useCountdown)
├── utils/             Framework-agnostic helper functions (cn, clamp, observe, scroll, images, dateFormat)
├── constants/         Tunable technical constants and the WebGL shader source
├── data/              Editable page content (nav links, flavors, athletes, events, media)
├── index.css          Global styles, Tailwind theme, and keyframe animations
├── main.jsx           App entry point
└── App.jsx            Top-level page composition

public/                Static assets served as-is (favicon, manifest, robots.txt, sitemap.xml)
```

To change page copy or imagery, edit `src/data/data.js` — no component code needs to change for typical content updates.

## Getting started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the Vite dev server with hot module reloading.

### Production build

```bash
npm run build
```

Outputs a static build to `dist/`.

### Preview the production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Before deploying

- `index.html`, `public/robots.txt`, and `public/sitemap.xml` currently point at a placeholder domain (`redbull-concept.example`). Replace it with your real deployment domain before going live.
- Review the disclaimer above — this project must not be presented as an official Red Bull property.

## License

Private, non-commercial concept project. No license is granted for commercial use or redistribution.
