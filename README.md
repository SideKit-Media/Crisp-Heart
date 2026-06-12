# Crisp Heart

Marketing site for Crisp Heart — solar-powered compact homes for solo living. A single-page Next.js App Router site with scroll-driven, animated landing sections.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router, Turbopack) |
| Language | TypeScript 5 |
| UI runtime | React 19 |
| Styling | Tailwind CSS v4 (config-as-CSS via `@theme` in `app/globals.css`) |
| Animation | Framer Motion 12, GSAP 3 + `@gsap/react` (ScrollTrigger) |
| Icons | lucide-react (plus custom SVGs in `components/ui/SocialIcons.tsx`) |
| Fonts | `next/font/google` — Cormorant Garamond (display), DM Sans (body), Anton (headlines) |
| Utilities | clsx, tailwind-merge (`cn()` in `lib/utils.ts`) |

All media (images/video/frame sequences) is served locally from `public/` — there are no remote image hosts or external APIs, so **no environment variables are required**.

## Requirements

- Node.js 20+ (Next.js 16 baseline)
- npm (a `package-lock.json` is committed)

## Folder structure

```
crisp-heart/
├── app/
│   ├── globals.css        # Tailwind v4 import + @theme design tokens, base styles
│   ├── layout.tsx         # Root layout: fonts, metadata, Providers, Footer
│   └── page.tsx           # Home route — composes the landing sections
├── components/
│   ├── landing/           # Page sections (HeroSection, StoryFlow, SolarSeriesSection,
│   │                      #   FAQSection, CTAFormSection, and others)
│   ├── layout/            # Footer, Navbar, Providers (MotionConfig wrapper)
│   └── ui/                # Reusable primitives (ScrollExpandMedia, CircularGallery,
│                          #   ParallaxBackground/TiltImage, ExpandingCards, FlowArt,
│                          #   SpiralField, AnimatedSection, SocialIcons)
├── lib/
│   ├── data/              # Static content (properties.ts, blogPosts.ts)
│   └── utils.ts           # cn() class-merge helper
├── public/
│   ├── images/            # PNG art used across sections
│   └── videos/            # Hero video + frame sequence (Frames/)
├── next.config.ts         # Turbopack root + next/image quality settings
├── postcss.config.mjs     # @tailwindcss/postcss
├── eslint.config.mjs      # eslint-config-next
├── tailwind.config.ts
└── tsconfig.json
```

The `@/*` import alias maps to the project root (see `tsconfig.json`).

## Setup

```bash
npm install
npm run dev
```

The dev server runs on [http://localhost:3000](http://localhost:3000). Editing files under `app/` or `components/` hot-reloads the page.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build (run `build` first) |
| `npm run lint` | Run ESLint |

## Build & deploy

```bash
npm run build   # produces the optimized .next/ output
npm run start   # serves it locally on http://localhost:3000
```

The app is a standard Next.js build and deploys to any Node host or platform with first-class Next support (e.g. Vercel). No build-time environment variables are needed.
