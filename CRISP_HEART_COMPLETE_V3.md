# CRISP HEART — Full Website Build Prompt v3.0
## Section-for-Section Elyse Residence Match | Next.js 15 + Framer Motion

> **Build state — read first.**
> All media assets are **already generated and final**, sitting in `/public/videos/`
> (MP4) and `/public/images/` (**PNG**). The hero is a locked-camera, seamless-loop
> breeze video; the 12 images are described in PART 2 with their exact composition,
> aspect ratio, and text/card safe zones. Do **not** regenerate assets, do **not**
> substitute stock or Unsplash, and reference every file by the exact `.png` / `.mp4`
> name given. This revision (v3) also tightens the animation system, adds accessibility
> (`prefers-reduced-motion`, focus states, alt text, reduced-motion video fallback),
> and locks the Elyse-matched motion curves and typography. Everything in PARTS 3–16 is
> the implementation contract — build it exactly.

---

## ════════════════════════════════════════
## PART 0: ELYSE RESIDENCE — FULL FORENSIC ANALYSIS
## ════════════════════════════════════════

### What Was Studied
Source: elyse-residence-dev.webflow.io (Awwwards Honorable Mention, April 2026)
Built by: Phenomenon Studio

### Every Section (In Order)

```
Section 01 │ NAVBAR
           │ Transparent overlay. "ELYSE" tiny italic top-left.
           │ Navigation links centered. Small CTA pill right.
           │ Transitions to dark solid on scroll.

Section 02 │ HERO
           │ 100vh fullscreen. Dramatic dusk/exterior photo background.
           │ Giant "ELYSE" thin italic serif — fills ~70% of viewport width.
           │ Right-side text block: small uppercase descriptor copy.
           │ Bottom: scroll indicator + phone number right-aligned.

Section 03 │ INTRO / BRAND STRIP
           │ Dark background. Interior photo occupies right 55%.
           │ Left: small eyebrow + headline + 2 paragraph body copy.
           │ Photo has subtle parallax (moves slower than scroll).

Section 04 │ STATS
           │ Almost empty. Pure dark background.
           │ Two enormous isolated numbers: "10UK" left, "24/7" right.
           │ Tiny label text below each. Nothing else. Maximum negative space.

Section 05 │ LUMIERE DUPLEX RESIDENCES
           │ Heading top-left in large serif. Small description text.
           │ 3-image grid: 1 large (exterior/wooded) left + 2 stacked right.
           │ Images have caption text (property type, price) overlaid at bottom.
           │ Hover: image scale effect.

Section 06 │ FULL BLEED INTERIOR + SCROLLING TEXT
           │ Edge-to-edge interior photo (bedroom/living area), no container.
           │ Text "LUMIERE DUPLEX RESIDENCES" slides HORIZONTALLY across image.
           │ Driven by scroll position: as you scroll down, text moves left.
           │ Creates a cinematic reveal effect.

Section 07 │ FEATURE GALLERY / AMENITIES
           │ Asymmetric grid: 3 images of different sizes arranged in collage.
           │ "FIND A TASTE OF TRANQUILITY IN BEAUTIFUL..." headline.
           │ Feature list alongside.

Section 08 │ WELLNESS-INSPIRED SPACES
           │ Dark green-black background.
           │ Mixed-weight headline: "WELL" and "NESS" different sizes/weights.
           │ "INSPIRED SPACES" on next line, thin weight.
           │ Full-height image right. Bullet points left.

Section 09 │ CROWN JEWEL / PROPERTY HIGHLIGHT
           │ Full-bleed property image at dark/blue hour.
           │ Text card overlaid at bottom-left: property name, specs, price.
           │ Gradient fade from transparent to dark at bottom.

Section 10 │ FAQ
           │ "YOUR QUESTIONS\nANSWERED" in large light italic serif.
           │ Accordion items with thin divider lines.
           │ Plus/minus icon right-aligned per item.
           │ AnimatePresence for smooth open/close.

Section 11 │ CTA FORM — "ENVISION YOUR LIFE AT ELYSE"
           │ Background: dark photo of property in trees.
           │ Floating card RIGHT-aligned: teal/green card.
           │ Card contains: italic headline + 3 inputs + submit.

Section 12 │ FOOTER
           │ "ELYSE" large italic. 3 columns.
           │ Col 1: nav links. Col 2: services. Col 3: contact + email.
           │ Very dark background. Minimal.
```

### Design DNA Summary
```
Background:    Near-black  (#0d0d0d → #1a1a1a)
Typography:    Serif display italic, VERY LARGE, font-weight 300 (light)
               Body: clean sans, small, white/50 opacity
Body text:     white / 50-60% opacity (never pure white)
Accent:        Teal/dark green for the CTA card
Imagery:       Moody, dusk/evening, high-contrast architectural photography
Spacing:       Extremely generous. Each section breathes.
Animations:    Scroll-triggered reveals, parallax, horizontal text scroll
```

---

## ════════════════════════════════════════
## PART 1: CRISP HEART ADAPTATION STRATEGY
## ════════════════════════════════════════

### What Changes
```
Elyse: pure near-black (#0d0d0d)
Crisp Heart: warm dark forest green (#1B2820) — same dark energy, eco tint

Elyse: generic serif italic (luxury positioning)
Crisp Heart: Cormorant Garamond italic (same family, warmer character)

Elyse: cold teal accent (#2C6B5A or similar)
Crisp Heart: Sage Green #3D6B52 + Solar Amber #E8A458

Elyse: "LUMIERE DUPLEX RESIDENCES"
Crisp Heart: "THE SOLAR SERIES"

Elyse: "WELLNESS-INSPIRED SPACES"
Crisp Heart: "SOLAR-POWERED LIVING" (same mixed-weight treatment)

Elyse: "ENVISION YOUR LIFE AT ELYSE"
Crisp Heart: "ENVISION YOUR LIFE AT CRISP HEART"
```

### What Stays Identical
- Predominantly dark backgrounds across all sections
- Giant light-weight italic serif numbers and headlines
- Fullscreen hero with background media
- Parallax image sections
- Horizontal scrolling text on full-bleed image
- Stats with enormous isolated numbers
- 3-image grid property showcase
- Mixed-weight headline treatment
- FAQ accordion with AnimatePresence
- Right-aligned floating form card
- Minimal transparent navbar → solid on scroll

---

## ════════════════════════════════════════
## PART 2: ASSET INVENTORY (ALREADY GENERATED)
## ════════════════════════════════════════

**STATUS: All assets are generated and finalised.** They live in `/public/videos/`
and `/public/images/` in **PNG** format (the video is MP4). Do NOT regenerate them.
Do NOT swap them for Unsplash/stock. Reference them by the exact filenames below.

This section documents what each asset actually *contains* — its composition,
dominant tones, aspect ratio, and the "safe zone" where text or a card sits on top.
Use this to drive overlay gradients, text colour, object-position, and crop decisions
so nothing important in the image gets covered and all text stays legible.

---

### 🎬 HERO VIDEO — `public/videos/hero-bg.mp4`

A **static-camera, seamless-loop** cinematic shot of a single modern solar-powered home
at golden hour. The camera does **not** move (locked tripod). The only motion is a gentle
breeze through the existing grass, trees, and shrubs — the scene "breathes" but never
changes. First and last frame are identical, so it loops with no visible cut.

- **Dominant tones:** warm amber/gold sky (left), cool blue sky (top), deep navy solar
  panels on the roof, warm interior glow through the glass, green foreground grass.
- **Composition:** house occupies centre-right; warm sunset light enters from the left.
- **Aspect ratio:** 16:9 landscape.
- **Playback:** `autoPlay muted loop playsInline`, `object-cover`, `poster="/images/hero-fallback.png"`.
- **Overlay guidance:** the giant "CRISP HEART" wordmark sits over the upper/centre area
  and the bottom row (scroll cue + phone) sits low. Apply the existing bottom-weighted
  gradient (`rgba(17,26,20,…)`) so white text stays readable against the bright sky.
- **Reduced-motion:** if `prefers-reduced-motion: reduce`, render the poster image
  (`hero-fallback.png`) instead of autoplaying the video (see Part 8 `HeroSection`).

---

### 🖼️ IMAGE ASSETS — `public/images/*.png`

All images are PNG. Each entry lists where it's used, what it shows, its native aspect
ratio, and the overlay/crop guidance for that slot.

---

**`hero-fallback.png`** — Hero video poster / fallback
The exact golden-hour exterior still that matches the hero video's first frame. Used as
the `poster` on the `<video>` tag and shown in full when `prefers-reduced-motion` is set.
- Aspect: 16:9. Dominant: warm amber sky, navy panels, green foreground.
- Must visually match `hero-bg.mp4` so the swap is seamless.

**`intro-interior.png`** — Section 03 (Intro split, image on the right)
Luxury compact living interior: floor-to-ceiling glass on one side revealing a warm,
softly-blurred garden; honey-oak wood, a sage-green accent (sofa/panel), aged-brass
details; warm ambient lamp light, mostly in shadow. Moody and atmospheric.
- Aspect: ~4:3. The right half is the dominant, detailed side (it sits on the right of
  the split). Dark enough that the parallax `scale-[1.12]` crop never reveals a hard edge.

**`series-01.png`** — Section 05 (Solar Series, LARGE left image)
Modern single-storey home exterior at dusk: clean facade, flush navy solar panels on the
roof, framed by mature trees, warm interior glow through the windows against a deep
blue-purple sky, low warm path lighting.
- Aspect: portrait/4:3 (rendered tall in a 560px box). Bottom area is darker → caption
  overlay (type, name, price) sits bottom-left over the existing bottom gradient.

**`series-02.png`** — Section 05 (Solar Series, TOP-RIGHT image)
Compact open-plan living room: low linen sofa, warm oak media unit, a single clear
sage-green accent, large rear windows to a dark garden, a low brass pendant pooling warm
amber light. Sage green is unmistakable in-frame (brand signal).
- Aspect: ~4:3 landscape. Caption overlay bottom-left.

**`series-03.png`** — Section 05 (Solar Series, BOTTOM-RIGHT image)
Private courtyard/terrace at golden hour: geometric slate/sandstone paving in a grid, a
single architectural armchair, restrained structured planting, and — critically — navy
**solar panels visible on the roof edge** at the top of the frame. Long warm raking
shadows.
- Aspect: ~4:3 landscape. Caption overlay bottom-left.

**`fullbleed-interior.png`** — Section 06 (Full-bleed horizontal-scroll text backdrop)
Ultra-wide, intentionally DARK cinematic interior (bedroom/living): deep warm shadow fills
~60–70% of the frame, a narrow central band of warm linen + honey-oak texture, single
low warm light source. Built to sit *behind* large white scrolling text.
- Aspect: **21:9 ultra-wide.** This is the darkest image by design — the white
  horizontal-scroll headline must read across the full width. Keep the `bg-ch-dark/60`
  overlay; do not brighten.

**`feature-solar.png`** — Section 07 (Features collage, portrait tile)
**Solar represented dramatically, not as a flat panel close-up:** the home in near-
silhouette shot into the setting sun, with the **roofline solar panels rim-lit in molten
gold** against a burning amber→crimson→violet sky; faint warm interior glow through the
glass. The gold-edged panel line is the hero detail.
- Aspect: 3:4 portrait. High drama; pairs with the calmer kitchen tile beside it.

**`feature-kitchen.png`** — Section 07 (Features collage, portrait tile)
Premium compact kitchen: matte sage-green flat-front cabinets, warm amber-veined marble
counter, aged-brass pendant as the only light source, near-black surroundings. **Styled
with real materials** — cast-iron pan, single eucalyptus/olive stem in a dark bud vase,
raw stone pestle, aged-brass utensil, folded dark-linen towel. Lived-in but editorial
(max ~6 objects), not a sterile showroom.
- Aspect: 3:4 portrait.

**`feature-exterior.png`** — Section 07 (Features collage, WIDE bottom image)
**Realistic** real-estate drone shot (≈60–70° angle, not top-down) of a genuine-looking
modern home: partial solar array covering ~half the roof, one mature tree casting a
natural uneven shadow, gravel driveway, timber deck, a hint of neighbouring context at
the frame edge. Golden-hour light. Deliberately *not* a perfect CGI/AI look.
- Aspect: wide (~16:7 as cropped in the collage).

**`solar-living.png`** — Section 08 (Solar-Powered Living, image on the right)
Living space with a full floor-to-ceiling glass wall onto a mature, grown-in garden (warm
gold-green daylight beyond the glass); a floor-to-ceiling matte sage-green wall to one
side; a single linen armchair angled to the view; one large designer plant (fiddle-leaf /
olive); honey-oak floor; dark intimate ceiling; thin amber floor-level light strip.
Bright living exterior vs. dark controlled interior — that contrast is the point.
- Aspect: **4:5 portrait** (full height of both the glass wall and the sage wall visible).
  Parallax `scale-[1.12]` safe.

**`highlight-exterior.png`** — Section 09 (Property Highlight, full-bleed) — **HERO-GRADE**
Most cinematic exterior: modern home at **true blue hour** (luminous deep cerulean sky),
warm amber light glowing from every window (lantern-in-the-blue-dark), dark roofline solar
geometry, small warm path-lighting points, framed by edge trees, warm reflected light on
the terrace.
- Aspect: 16:9. **Critical:** the **bottom-left quarter is dark garden/path (not house)** —
  that is where the overlaid text card (tag, "The Maple", specs, ₹62L, CTA) sits. Keep the
  multi-stop transparent→dark gradient so the card reads.

**`cta-bg.png`** — Section 11 (CTA Form background)
**Interior-looking-out at night:** standing deep in a dark luxury living room looking
through a full glass wall to a garden lit by warm ground/uplighting; deep blue-black sky
beyond; the very edge of a single armchair in the foreground; ~85% dark tones; faint warm
garden-light reflection on the oak floor. No people, **no text, no UI baked into the image.**
- Aspect: 16:9. The **right side carries the floating form card**; the left is darker for
  any headline. Keep the `bg-ch-dark/72` overlay so the card and inputs stay legible.

---

### Asset → Section quick map

```
hero-bg.mp4          → 01 Hero (background video, looping)
hero-fallback.png    → 01 Hero (poster + reduced-motion still)
intro-interior.png   → 03 Intro split (right) · About origin story · blog card
series-01.png        → 05 Solar Series (large left) · The Willow
series-02.png        → 05 Solar Series (top right)  · The Cedar
series-03.png        → 05 Solar Series (bottom right)· The Birch
fullbleed-interior.png → 06 Full-bleed scrolling-text backdrop
feature-solar.png    → 07 Features collage (portrait) · blog featured
feature-kitchen.png  → 07 Features collage (portrait)
feature-exterior.png → 07 Features collage (wide bottom)
solar-living.png     → 08 Solar-Powered Living (right) · blog card
highlight-exterior.png → 09 Property Highlight (full-bleed) · About hero · The Maple
cta-bg.png           → 11 CTA Form background
```

### Asset handling rules (apply in code)
- Use `next/image` for every still. Only `hero-fallback.png` (poster) and the
  `highlight-exterior.png` LCP image may take `priority`; everything else stays lazy.
- Keep each PNG reasonably optimised for web. If a file is heavy, generate a `.webp`
  sibling and let `next/image` serve modern formats; the `.png` remains the source.
- Respect each image's safe zone (above) when placing gradients, captions, and cards.
- Never introduce stock photography or placeholder colours — these finalised assets are
  the design.

---


## ════════════════════════════════════════
## PART 3: DESIGN SYSTEM
## ════════════════════════════════════════

### Colors

```typescript
// tailwind.config.ts
colors: {
  'ch': {
    'green': {
      50:  '#f0f7f4',
      100: '#d7ebdf',
      200: '#b0d7c2',
      300: '#7ebca0',
      400: '#55a07f',
      500: '#3D6B52',  // PRIMARY BRAND COLOR
      600: '#2e5340',
      700: '#233f31',
      800: '#192c23',
      900: '#101c17',
    },
    'amber': {
      400: '#f0bb72',
      500: '#E8A458',  // SOLAR ACCENT
      600: '#d08a3a',
    },
    'dark':   '#1B2820',  // main background (warm dark green-black)
    'dark2':  '#111A14',  // deeper dark
    'linen':  '#F7F3EC',  // light sections only
    'cream':  '#FAF8F4',
    'mid':    '#4A5C50',
    'muted':  '#8A9E90',
    'border': '#D4CFBF',
    'text':   '#2C3A30',
  }
}
```

### Typography

```css
/* globals.css */
/* Fonts loaded via next/font/google — see layout.tsx */

:root {
  --font-display: 'Cormorant Garamond', serif;
  --font-body:    'DM Sans', sans-serif;
}

html {
  scroll-behavior: smooth;
  background-color: #1B2820;
  color: #F7F3EC;
}

/* Custom scrollbar */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #1B2820; }
::-webkit-scrollbar-thumb { background: #3D6B52; border-radius: 2px; }

/* Selection */
::selection { background: #3D6B52; color: #F7F3EC; }
```

### Typography Scale
```
Hero display:    clamp(72px, 13.5vw, 196px) Cormorant  font-light italic   (-0.02em)
Section heading: clamp(44px, 6vw, 88px)     Cormorant  font-light italic
Medium heading:  clamp(32px, 4vw, 56px)     Cormorant  font-light italic
Stats number:    clamp(64px, 10vw, 140px)   Cormorant  font-light          (-0.025em)
Eyebrow label:   10–11px  DM Sans  uppercase tracking-[0.18em] font-medium  ch-green-400
Body large:      17px  DM Sans  font-normal  leading-[1.75]  color: white/60
Body default:    15px  DM Sans  font-normal  leading-[1.70]  color: white/50
Body small:      13px  DM Sans
```

### Motion Tokens (use these EXACT curves everywhere — this is what makes it feel Elyse)
```
EASE_OUT_EXPO   = [0.16, 1, 0.3, 1]      // section reveals, parallax settle
EASE_ELYSE      = [0.76, 0, 0.24, 1]     // hero masked line reveals (the signature)
EASE_SOFT       = [0.25, 0.1, 0, 1]      // stats slide-in, accordion height

Section reveal:  opacity 0→1, y 52→0,  duration 0.78s,  EASE_OUT_EXPO,  viewport once, margin -80px
Stagger step:    0.08–0.12s per child
Hero line:       y 140→0 + opacity, duration 1.1s, EASE_ELYSE, masked by overflow-hidden parent
Image hover:     scale 1.00→1.04, duration 0.7s ease-out
Parallax range:  ±6% (intro) / ±8% (full-bleed, solar living) on inner scale-[1.12] layer
Accordion:       height 0↔auto + opacity, duration 0.38s, EASE_SOFT, AnimatePresence initial=false
```

### Accessibility & Motion Safety (REQUIRED — add to globals.css)
```css
/* Respect reduced-motion: kill non-essential animation, keep layout intact */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Visible focus ring for keyboard users (brand-coloured, never removed) */
:focus-visible {
  outline: 2px solid #55a07f;          /* ch-green-400 */
  outline-offset: 3px;
  border-radius: 4px;
}
```
- Every `<Image>` gets a meaningful, specific `alt` (e.g. "The Willow — solar home exterior
  at dusk"), not "image" or the filename.
- The hero `<video>` checks `prefers-reduced-motion` and renders `hero-fallback.png` instead
  of autoplaying when motion is reduced (see Part 8 `HeroSection`).
- Framer Motion components should honour reduced-motion: wrap the app in `<MotionConfig
  reducedMotion="user">` (in `layout.tsx`) so all `motion` transitions auto-simplify.
- Decorative icons get `aria-hidden`; interactive controls get `aria-label` and `aria-expanded`
  (FAQ buttons, mobile menu toggle).

---

## ════════════════════════════════════════
## PART 4: TECH STACK + SETUP
## ════════════════════════════════════════

### Install Commands

```bash
npx create-next-app@latest crisp-heart \
  --typescript --tailwind --eslint --app \
  --src-dir=false --import-alias="@/*"

cd crisp-heart
npm install framer-motion lucide-react clsx tailwind-merge
```

### next.config.ts

```typescript
import type { NextConfig } from 'next';

// All media is local in /public — no remote image hosts needed.
const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'], // next/image will serve modern formats from the PNG sources
  },
};
export default nextConfig;
```

### tailwind.config.ts — COMPLETE FILE

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cormorant)', 'Cormorant Garamond', 'serif'],
        body:    ['var(--font-dm-sans)',    'DM Sans', 'sans-serif'],
      },
      colors: {
        'ch-green': {
          50:  '#f0f7f4',
          100: '#d7ebdf',
          200: '#b0d7c2',
          300: '#7ebca0',
          400: '#55a07f',
          500: '#3D6B52',
          600: '#2e5340',
          700: '#233f31',
          800: '#192c23',
          900: '#101c17',
        },
        'ch-amber': {
          400: '#f0bb72',
          500: '#E8A458',
          600: '#d08a3a',
        },
        'ch-dark':   '#1B2820',
        'ch-dark2':  '#111A14',
        'ch-linen':  '#F7F3EC',
        'ch-cream':  '#FAF8F4',
        'ch-mid':    '#4A5C50',
        'ch-muted':  '#8A9E90',
        'ch-border': '#D4CFBF',
        'ch-text':   '#2C3A30',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
```

---

## ════════════════════════════════════════
## PART 5: FILE STRUCTURE
## ════════════════════════════════════════

```
crisp-heart/
├── public/
│   ├── videos/
│   │   └── hero-bg.mp4
│   └── images/
│       ├── hero-fallback.png
│       ├── intro-interior.png
│       ├── series-01.png
│       ├── series-02.png
│       ├── series-03.png
│       ├── fullbleed-interior.png
│       ├── feature-solar.png
│       ├── feature-kitchen.png
│       ├── feature-exterior.png
│       ├── solar-living.png
│       ├── highlight-exterior.png
│       └── cta-bg.png
│
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/page.tsx
│   ├── shop/page.tsx
│   └── blog/page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── landing/
│   │   ├── HeroSection.tsx
│   │   ├── IntroSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── SolarSeriesSection.tsx
│   │   ├── FullBleedReveal.tsx
│   │   ├── FeaturesGallery.tsx
│   │   ├── SolarLivingSection.tsx
│   │   ├── PropertyHighlight.tsx
│   │   ├── FAQSection.tsx
│   │   └── CTAFormSection.tsx
│   └── ui/
│       ├── AnimatedSection.tsx
│       └── PropertyCard.tsx
│
└── lib/
    ├── data/
    │   ├── properties.ts
    │   └── blogPosts.ts
    └── utils.ts
```

---

## ════════════════════════════════════════
## PART 6: DATA FILES
## ════════════════════════════════════════

### lib/utils.ts

```typescript
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### lib/data/properties.ts

```typescript
export interface Property {
  id: string; name: string; location: string; neighborhood: string;
  city: string; size: string; beds: string; price: string;
  priceNum: number; solarKw: string; tag: string; imageKey: string; featured?: boolean;
}

export const properties: Property[] = [
  { id:'1', name:'The Willow', location:'Baner, Pune', neighborhood:'Baner', city:'Pune',
    size:'650 sq.ft', beds:'Studio', price:'₹48L', priceNum:4800000,
    solarKw:'4.2 kW', tag:'Solar Certified', imageKey:'series-01', featured:true },
  { id:'2', name:'The Cedar', location:'Wakad, Pune', neighborhood:'Wakad', city:'Pune',
    size:'720 sq.ft', beds:'1 BHK', price:'₹55L', priceNum:5500000,
    solarKw:'5.0 kW', tag:'Most Popular', imageKey:'series-02', featured:true },
  { id:'3', name:'The Birch', location:'Hinjewadi, Pune', neighborhood:'Hinjewadi', city:'Pune',
    size:'580 sq.ft', beds:'Studio', price:'₹42L', priceNum:4200000,
    solarKw:'3.8 kW', tag:'Best Value', imageKey:'series-03', featured:true },
  { id:'4', name:'The Maple', location:'Kothrud, Pune', neighborhood:'Kothrud', city:'Pune',
    size:'800 sq.ft', beds:'1 BHK', price:'₹62L', priceNum:6200000,
    solarKw:'5.5 kW', tag:'Featured', imageKey:'highlight-exterior' },
  { id:'5', name:'The Oak', location:'Aundh, Pune', neighborhood:'Aundh', city:'Pune',
    size:'680 sq.ft', beds:'1 BHK', price:'₹58L', priceNum:5800000,
    solarKw:'4.8 kW', tag:'New Listing', imageKey:'intro-interior' },
  { id:'6', name:'The Ash', location:'Viman Nagar, Pune', neighborhood:'Viman Nagar', city:'Pune',
    size:'540 sq.ft', beds:'Studio', price:'₹39L', priceNum:3900000,
    solarKw:'3.5 kW', tag:'Best Value', imageKey:'cta-bg' },
];

export const featuredProperties = properties.filter(p => p.featured);
```

### lib/data/blogPosts.ts

```typescript
export interface BlogPost {
  id: string; title: string; excerpt: string; category: string;
  date: string; readTime: string; imageKey: string; slug: string;
}

export const blogPosts: BlogPost[] = [
  { id:'1', title:'How Solar Panels Cut My Monthly Bills to Zero',
    excerpt:'A real breakdown of 12 months of solar living in our Baner home.',
    category:'Solar Living', date:'June 12, 2025', readTime:'5 min read',
    imageKey:'feature-solar', slug:'solar-panels-zero-bills' },
  { id:'2', title:'5 Things to Check Before Buying a Home Alone',
    excerpt:"Solo buyers have different priorities. Here's the honest checklist.",
    category:'Buying Guide', date:'May 28, 2025', readTime:'7 min read',
    imageKey:'intro-interior', slug:'buying-home-alone' },
  { id:'3', title:'The Rise of Solo Living in Indian Cities',
    excerpt:'Urban India is shifting. The market is finally catching up.',
    category:'Lifestyle', date:'May 10, 2025', readTime:'4 min read',
    imageKey:'solar-living', slug:'solo-living-india' },
];
```

---

## ════════════════════════════════════════
## PART 7: ROOT LAYOUT
## ════════════════════════════════════════

### app/layout.tsx

```typescript
import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import { MotionConfig } from 'framer-motion';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://crispheart.in'),
  title: {
    default: 'Crisp Heart — Solar Homes for Solo Living',
    template: '%s · Crisp Heart',
  },
  description:
    'Solar-powered homes designed for people who live alone. Clean energy, compact design, effortless ownership across India.',
  openGraph: {
    title: 'Crisp Heart — Solar Homes for Solo Living',
    description: 'Solar-powered homes designed for solo living. Zero electricity bills. Across India.',
    type: 'website',
    images: ['/images/highlight-exterior.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="bg-ch-dark text-white antialiased overflow-x-hidden font-body">
        {/* reducedMotion="user" makes every Framer Motion transition honour the OS setting */}
        <MotionConfig reducedMotion="user">
          <Navbar />
          {children}
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
```

> Note: `MotionConfig` is a client boundary in Framer Motion but is safe to render here;
> if your Next version complains, extract `<MotionConfig>…children…</MotionConfig>` into a
> tiny `'use client'` `Providers` component and wrap `{children}` with it.

### app/globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: var(--font-cormorant), 'Cormorant Garamond', serif;
  --font-body: var(--font-dm-sans), 'DM Sans', sans-serif;
}

html { scroll-behavior: smooth; }
body { background-color: #1B2820; }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #1B2820; }
::-webkit-scrollbar-thumb { background: #3D6B52; border-radius: 2px; }
::selection { background: #3D6B52; color: #F7F3EC; }

.font-display { font-family: var(--font-display); }
.font-body    { font-family: var(--font-body); }

/* Keyboard focus ring — brand green, never removed */
:focus-visible {
  outline: 2px solid #55a07f;
  outline-offset: 3px;
  border-radius: 4px;
}

/* Reduced-motion: strip non-essential animation, keep layout intact */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## ════════════════════════════════════════
## PART 8: UI COMPONENTS
## ════════════════════════════════════════

### components/ui/AnimatedSection.tsx

```typescript
'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props { children: ReactNode; className?: string; delay?: number; }

// Section reveal — the workhorse. Uses EASE_OUT_EXPO. Honours reduced-motion.
export default function AnimatedSection({ children, className, delay = 0 }: Props) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 52 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.78, delay, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: '-80px' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

---

## ════════════════════════════════════════
## PART 9: NAVBAR
## ════════════════════════════════════════

### components/layout/Navbar.tsx

**Exact Elyse behavior:**
- Fixed. Starts transparent. After 80px scroll → `bg-ch-dark2/90 backdrop-blur-md`
- Logo: "CRISP HEART" Cormorant italic, small, top-left
- Links: center, DM Sans 12px uppercase
- CTA: pill button right — "Call Now" with phone icon
- Mobile: full-screen overlay with large italic links
- Active link underline indicator

```typescript
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const links = [
  { href: '/',      label: 'Home'  },
  { href: '/about', label: 'About' },
  { href: '/shop',  label: 'Shop'  },
  { href: '/blog',  label: 'Blog'  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = pathname === '/';
  const transparent = isHome && !scrolled;

  return (
    <>
      <nav className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        transparent ? 'bg-transparent' : 'bg-ch-dark2/90 backdrop-blur-md border-b border-white/5'
      )}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14 flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link href="/"
            className="font-display italic text-[18px] lg:text-[20px] tracking-[0.06em] text-white hover:text-ch-green-300 transition-colors duration-300">
            Crisp Heart
          </Link>

          {/* Center links */}
          <div className="hidden md:flex items-center gap-10">
            {links.map(l => (
              <Link key={l.href} href={l.href}
                className={cn(
                  'font-body text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 relative group',
                  pathname === l.href ? 'text-white' : 'text-white/50 hover:text-white'
                )}>
                {l.label}
                <span className={cn(
                  'absolute -bottom-0.5 left-0 h-px bg-ch-green-500 transition-all duration-200',
                  pathname === l.href ? 'w-full' : 'w-0 group-hover:w-full'
                )} />
              </Link>
            ))}
          </div>

          {/* Right: CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <a href="tel:+919876543210"
              className="hidden sm:flex items-center gap-2 bg-ch-green-500/20 border border-ch-green-500/40 hover:bg-ch-green-500 text-white text-[11px] font-body uppercase tracking-[0.12em] px-4 py-2 rounded-full transition-all duration-300">
              <Phone size={12} /> Call Now
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white p-1"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
              {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ch-dark2 flex flex-col items-center justify-center"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <Link href={l.href} onClick={() => setMenuOpen(false)}
                  className="block font-display text-[52px] italic font-light text-white hover:text-ch-green-300 transition-colors py-2 text-center">
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              href="tel:+919876543210"
              className="flex items-center gap-2 bg-ch-green-500 text-white font-body text-[13px] uppercase tracking-[0.12em] px-8 py-3 rounded-full mt-8"
            >
              <Phone size={14} /> +91 98765 43210
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

---

## ════════════════════════════════════════
## PART 10: FOOTER
## ════════════════════════════════════════

### components/layout/Footer.tsx

**Elyse-matched layout:** "ELYSE" → "CRISP HEART" large italic. Three columns. Very dark.

```typescript
import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Twitter, Linkedin } from 'lucide-react';

const col1 = ['Home','About','Shop','Blog','Contact'];
const col2 = ['Solar Homes','Buying Guide','Solar Finance','Sustainability','Careers'];

export default function Footer() {
  return (
    <footer className="bg-ch-dark2 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14 pt-20 pb-12">

        {/* Large brand name — Elyse style */}
        <p className="font-display italic text-white/80 font-light mb-16 leading-none"
           style={{ fontSize: 'clamp(48px, 8vw, 110px)' }}>
          Crisp Heart
        </p>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mb-16">

          {/* Col 1: Navigation */}
          <div>
            <p className="font-body text-[10px] uppercase tracking-[0.18em] text-white/30 mb-5">Navigate</p>
            <div className="flex flex-col gap-2.5">
              {col1.map(l => (
                <Link key={l} href={l === 'Home' ? '/' : `/${l.toLowerCase()}`}
                  className="font-body text-[14px] text-white/50 hover:text-white transition-colors duration-200">
                  {l}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 2: Resources */}
          <div>
            <p className="font-body text-[10px] uppercase tracking-[0.18em] text-white/30 mb-5">Resources</p>
            <div className="flex flex-col gap-2.5">
              {col2.map(l => (
                <span key={l} className="font-body text-[14px] text-white/50">{l}</span>
              ))}
            </div>
          </div>

          {/* Col 3: Contact */}
          <div>
            <p className="font-body text-[10px] uppercase tracking-[0.18em] text-white/30 mb-5">Contact</p>
            <div className="flex flex-col gap-4">
              <a href="tel:+919876543210"
                className="flex items-center gap-3 text-white/50 hover:text-white transition-colors group">
                <Phone size={13} className="text-ch-green-400" />
                <span className="font-body text-[13px]">+91 98765 43210</span>
              </a>
              <a href="mailto:hello@crispheart.in"
                className="flex items-center gap-3 text-white/50 hover:text-white transition-colors">
                <Mail size={13} className="text-ch-green-400" />
                <span className="font-body text-[13px]">hello@crispheart.in</span>
              </a>
              <div className="flex items-start gap-3 text-white/40">
                <MapPin size={13} className="text-ch-green-400 mt-0.5 flex-shrink-0" />
                <span className="font-body text-[13px] leading-relaxed">
                  Baner Road, Pune<br/>Maharashtra 411045
                </span>
              </div>
              {/* Social */}
              <div className="flex gap-3 mt-2">
                {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                  <a key={i} href="#"
                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all">
                    <Icon size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-between gap-3">
          <p className="font-body text-[11px] text-white/20">© 2025 Crisp Heart. All rights reserved.</p>
          <p className="font-body text-[11px] text-white/20">Solar homes for solo lives.</p>
        </div>
      </div>
    </footer>
  );
}
```

---

## ════════════════════════════════════════
## PART 11: LANDING PAGE — ALL 10 SECTIONS
## ════════════════════════════════════════

### app/page.tsx

```typescript
import HeroSection from '@/components/landing/HeroSection';
import IntroSection from '@/components/landing/IntroSection';
import StatsSection from '@/components/landing/StatsSection';
import SolarSeriesSection from '@/components/landing/SolarSeriesSection';
import FullBleedReveal from '@/components/landing/FullBleedReveal';
import FeaturesGallery from '@/components/landing/FeaturesGallery';
import SolarLivingSection from '@/components/landing/SolarLivingSection';
import PropertyHighlight from '@/components/landing/PropertyHighlight';
import FAQSection from '@/components/landing/FAQSection';
import CTAFormSection from '@/components/landing/CTAFormSection';

export default function HomePage() {
  return (
    <main className="bg-ch-dark">
      <HeroSection />
      <IntroSection />
      <StatsSection />
      <SolarSeriesSection />
      <FullBleedReveal />
      <FeaturesGallery />
      <SolarLivingSection />
      <PropertyHighlight />
      <FAQSection />
      <CTAFormSection />
    </main>
  );
}
```

---

### Section 02 — components/landing/HeroSection.tsx

**Elyse match:** Fullscreen, VIDEO background, giant italic serif spanning the width,
right-side descriptor block, phone number bottom-right, scroll indicator bottom-left.

```typescript
'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-screen overflow-hidden bg-ch-dark2">

      {/* ── VIDEO BACKGROUND (still image when reduced-motion) ── */}
      {reduceMotion ? (
        <Image
          src="/images/hero-fallback.png"
          alt="A Crisp Heart solar home at golden hour"
          fill priority
          className="object-cover opacity-55"
        />
      ) : (
        <video
          autoPlay muted loop playsInline
          poster="/images/hero-fallback.png"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      )}

      {/* Gradient overlay — heavier at bottom for text legibility */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(17,26,20,0.35) 0%, rgba(17,26,20,0.15) 40%, rgba(17,26,20,0.75) 100%)' }}
      />

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex flex-col justify-between min-h-screen px-6 lg:px-14 pt-24 pb-10">

        {/* MAIN BRAND NAME — fills the width, Elyse style */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="relative">
            {/* Line 1 */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 140, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
                className="font-display font-light italic text-white leading-[0.88]"
                style={{ fontSize: 'clamp(72px, 13.5vw, 196px)', letterSpacing: '-0.02em' }}
              >
                CRISP
              </motion.h1>
            </div>
            {/* Line 2 */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 140, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.22, ease: [0.76, 0, 0.24, 1] }}
                className="font-display font-light italic text-white leading-[0.88]"
                style={{ fontSize: 'clamp(72px, 13.5vw, 196px)', letterSpacing: '-0.02em' }}
              >
                HEART
              </motion.h1>
            </div>

            {/* Right-side descriptor — Elyse's right text block */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="absolute right-0 top-[50%] -translate-y-1/2 hidden lg:block max-w-[200px] text-right"
            >
              <p className="font-body text-white/50 text-[11px] uppercase tracking-[0.15em] leading-[1.8]">
                SOLAR-POWERED<br/>HOMES BUILT<br/>FOR SOLO LIVING<br/>PUNE, INDIA
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom row — Elyse style: scroll indicator left, phone right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex items-end justify-between"
        >
          {/* Scroll indicator */}
          <div className="flex items-center gap-3">
            <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-1.5 bg-white/60 rounded-full"
              />
            </div>
            <span className="font-body text-[10px] uppercase tracking-[0.2em] text-white/40">
              Scroll
            </span>
          </div>

          {/* Phone number — bottom right like Elyse */}
          <a href="tel:+919876543210"
            className="font-body text-white/50 text-[12px] uppercase tracking-[0.1em] hover:text-white transition-colors duration-200">
            +91 98765 43210
          </a>
        </motion.div>
      </div>
    </section>
  );
}
```

---

### Section 03 — components/landing/IntroSection.tsx

**Elyse match:** Dark bg. Large interior image offset right. Text left with parallax on image.

```typescript
'use client';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function IntroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <section ref={ref} className="bg-ch-dark overflow-hidden py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 lg:gap-20 items-center">

          {/* LEFT: Text */}
          <AnimatedSection className="order-2 lg:order-1">
            <p className="font-body text-[10px] uppercase tracking-[0.2em] text-ch-green-400 mb-6">
              About Crisp Heart
            </p>
            <h2 className="font-display font-light italic text-white leading-[1.06] mb-8"
                style={{ fontSize: 'clamp(36px, 4.5vw, 58px)' }}>
              Built for clarity.<br/>Powered by the sun.
            </h2>
            <p className="font-body text-white/50 text-[15px] leading-[1.8] mb-5 max-w-[380px]">
              Crisp Heart homes are designed for one kind of person: someone who knows exactly
              what they want, values their independence, and refuses to pay for space they
              will never use.
            </p>
            <p className="font-body text-white/50 text-[15px] leading-[1.8] max-w-[380px]">
              Every home runs entirely on solar. Every floor plan is optimised for one.
              Every detail earns its place.
            </p>
          </AnimatedSection>

          {/* RIGHT: Image with parallax */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] order-1 lg:order-2">
            <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.12]">
              <Image src="/images/intro-interior.png" alt="A warm Crisp Heart living interior with a garden view"
                fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </motion.div>
            {/* Dark edges for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-ch-dark/30 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

### Section 04 — components/landing/StatsSection.tsx

**Elyse match:** Enormous isolated numbers on near-black background. ONE stat per row.
Tiny label on the right. Extremely minimal. Maximum negative space.

```typescript
'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
  { display: '47',   label: 'Homes\ndelivered',       delay: 0    },
  { display: '100%', label: 'Solar\npowered',          delay: 0.18 },
  { display: '₹0',   label: 'Average monthly\nbill', delay: 0.36 },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="bg-ch-dark2 border-y border-white/5 py-20 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -48 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: s.delay, ease: [0.25, 0.1, 0, 1] }}
            className="flex items-baseline justify-between border-b border-white/8 py-10 lg:py-14 last:border-b-0"
          >
            {/* The giant number */}
            <span
              className="font-display font-light text-white"
              style={{ fontSize: 'clamp(64px, 10vw, 140px)', letterSpacing: '-0.025em', lineHeight: 1 }}
            >
              {s.display}
            </span>
            {/* Tiny label */}
            <span
              className="font-body text-white/30 text-[11px] uppercase tracking-[0.15em] text-right leading-[1.8]"
              style={{ whiteSpace: 'pre-line' }}
            >
              {s.label}
            </span>
          </motion.div>
        ))}
        {/* "As of 2025" — Elyse has this small footnote */}
        <motion.p
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="font-body text-white/20 text-[11px] uppercase tracking-[0.15em] mt-8"
        >
          As of 2025
        </motion.p>
      </div>
    </section>
  );
}
```

---

### Section 05 — components/landing/SolarSeriesSection.tsx

**Elyse match (Lumiere Duplex):** Heading top-left. Description text. 3-image grid:
1 large image left + 2 stacked right. Each image has caption overlay. Hover scale.

```typescript
'use client';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import AnimatedSection from '@/components/ui/AnimatedSection';

const series = [
  { title:'The Willow',  type:'Studio · 650 sq.ft', price:'₹48L', img:'/images/series-01.png', tag:'From ₹48L' },
  { title:'The Cedar',   type:'1 BHK · 720 sq.ft',  price:'₹55L', img:'/images/series-02.png', tag:'Popular'  },
  { title:'The Birch',   type:'Studio · 580 sq.ft',  price:'₹42L', img:'/images/series-03.png', tag:'Value'   },
];

export default function SolarSeriesSection() {
  return (
    <section className="bg-ch-dark py-20 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">

        {/* Top: Heading + Description (Elyse layout) */}
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-10 lg:mb-14">
          <AnimatedSection>
            <p className="font-body text-[10px] uppercase tracking-[0.18em] text-ch-green-400 mb-5">
              Properties
            </p>
            <h2 className="font-display font-light italic text-white leading-[1.0]"
                style={{ fontSize: 'clamp(40px, 5.5vw, 78px)' }}>
              The Solar<br/>Series
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.12} className="lg:pb-2">
            <p className="font-body text-white/45 text-[14px] lg:text-[15px] leading-[1.75] mb-6 max-w-sm">
              Three compact, solar-certified homes. One design principle: give you exactly
              what you need, with nothing wasted and nothing missing.
            </p>
            <Link href="/shop"
              className="inline-flex items-center gap-1.5 font-body text-[12px] uppercase tracking-[0.12em] text-ch-green-400 hover:text-white transition-colors">
              View all homes <ArrowUpRight size={14} />
            </Link>
          </AnimatedSection>
        </div>

        {/* Image grid: large left + 2 stacked right */}
        <div className="grid lg:grid-cols-[1.45fr_1fr] gap-3 lg:gap-4">

          {/* Large left */}
          <AnimatedSection>
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-[420px] lg:h-[560px]">
              <Image src={series[0].img} alt={`${series[0].title} — solar home`} fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ch-dark2/90 via-ch-dark2/20 to-transparent" />
              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 p-6 lg:p-8">
                <span className="block font-body text-[10px] uppercase tracking-[0.16em] text-ch-green-400 mb-2">
                  {series[0].type}
                </span>
                <h3 className="font-display text-white font-light italic text-[28px] lg:text-[36px]">
                  {series[0].title}
                </h3>
                <p className="font-display text-ch-amber-400 font-light text-[22px] mt-0.5">
                  {series[0].price}
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* 2 stacked right */}
          <div className="grid grid-rows-2 gap-3 lg:gap-4">
            {series.slice(1).map((p, i) => (
              <AnimatedSection key={p.title} delay={0.12 + i * 0.1}>
                <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-[200px] lg:h-auto lg:min-h-[268px]">
                  <Image src={p.img} alt={`${p.title} — solar home`} fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ch-dark2/85 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5 lg:p-6">
                    <span className="block font-body text-[10px] uppercase tracking-[0.12em] text-ch-green-400 mb-1.5">
                      {p.type}
                    </span>
                    <h3 className="font-display text-white font-light italic text-[22px] lg:text-[26px]">
                      {p.title}
                    </h3>
                    <p className="font-display text-ch-amber-400 font-light text-[18px] lg:text-[20px] mt-0.5">
                      {p.price}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

### Section 06 — components/landing/FullBleedReveal.tsx

**Elyse match (signature section):** Full edge-to-edge image. As you scroll through the section,
large text slides HORIZONTALLY across the image from right to left. No container padding.
This is the most distinctive Elyse animation.

```typescript
'use client';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const repeatedText = [
  'SOLAR HOMES', '·', 'SOLO LIVING', '·',
  'CLEAN ENERGY', '·', 'CRISP HEART', '·',
  'SOLAR HOMES', '·', 'SOLO LIVING', '·',
  'CLEAN ENERGY', '·',
];

export default function FullBleedReveal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Image parallax: slow vertical drift
  const imageY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  // Text slides left as you scroll into the section
  const textX = useTransform(scrollYProgress, [0, 1], ['5%', '-50%']);

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ height: '85vh' }}>

      {/* Full-bleed image with parallax — NO container padding */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.18]">
        <Image src="/images/fullbleed-interior.png"
          alt="Crisp Heart interior at night, warm and dim"
          fill priority={false} sizes="100vw"
          className="object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-ch-dark/60" />
      </motion.div>

      {/* Horizontal scrolling text — Elyse's signature move */}
      <div className="absolute inset-0 flex items-center overflow-hidden">
        <motion.div
          style={{ x: textX }}
          className="flex items-center gap-6 lg:gap-10 whitespace-nowrap pl-8"
        >
          {repeatedText.map((word, i) => (
            <span
              key={i}
              className={word === '·'
                ? 'text-ch-amber-500 text-4xl lg:text-5xl'
                : 'font-display font-light italic text-white'}
              style={word !== '·' ? {
                fontSize: 'clamp(44px, 7.5vw, 104px)',
                letterSpacing: '-0.02em',
              } : {}}
            >
              {word}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
```

---

### Section 07 — components/landing/FeaturesGallery.tsx

**Elyse match:** Asymmetric image collage with feature copy alongside. Dark background.
3 images in a collage grid: 2 portrait left + 1 wide bottom spanning.

```typescript
'use client';
import Image from 'next/image';
import { Sun, Zap, Shield, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/ui/AnimatedSection';

const features = [
  { icon: Sun,    label: 'Full Solar Setup',    desc: 'Panels, inverter, and battery storage included.' },
  { icon: Zap,    label: 'Zero Electricity',    desc: 'Average monthly bill: ₹0. Not a typo.'           },
  { icon: Shield, label: '10-Year Warranty',    desc: 'Full coverage on all solar infrastructure.'       },
  { icon: Home,   label: 'Solo-First Design',   desc: 'Every sq.ft optimised for one person.'           },
];

export default function FeaturesGallery() {
  return (
    <section className="bg-ch-dark2 py-20 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">

        {/* Eyebrow */}
        <AnimatedSection className="mb-12 lg:mb-16">
          <p className="font-body text-[10px] uppercase tracking-[0.18em] text-ch-green-400">
            What's Included
          </p>
        </AnimatedSection>

        {/* Asymmetric grid: images left + text right */}
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">

          {/* Image collage — 2 portrait + 1 wide */}
          <div className="grid grid-cols-2 gap-3">
            <AnimatedSection className="col-span-1">
              <div className="rounded-xl overflow-hidden aspect-[3/4]">
                <Image src="/images/feature-solar.png" alt="A solar home silhouetted against a burning sunset, panels rim-lit in gold"
                  width={400} height={533} className="w-full h-full object-cover" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1} className="col-span-1 pt-10">
              <div className="rounded-xl overflow-hidden aspect-[3/4]">
                <Image src="/images/feature-kitchen.png" alt="A premium kitchen with sage-green cabinets and a marble counter under warm light"
                  width={400} height={533} className="w-full h-full object-cover" />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.18} className="col-span-2">
              <div className="rounded-xl overflow-hidden aspect-[16/7]">
                <Image src="/images/feature-exterior.png" alt="Aerial view of a solar home among mature trees at golden hour"
                  width={800} height={350} className="w-full h-full object-cover" />
              </div>
            </AnimatedSection>
          </div>

          {/* Text + features */}
          <AnimatedSection delay={0.15}>
            <h2 className="font-display font-light italic text-white leading-[1.05] mb-10"
                style={{ fontSize: 'clamp(34px, 4vw, 56px)' }}>
              Everything you need.<br/>Nothing you don't.
            </h2>
            <div className="space-y-7">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.65 }}
                  className="flex items-start gap-5 pb-7 border-b border-white/7 last:border-0 last:pb-0"
                >
                  <div className="w-10 h-10 rounded-xl bg-ch-green-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <f.icon size={17} className="text-ch-green-400" />
                  </div>
                  <div>
                    <p className="font-body text-white text-[14px] font-medium mb-1">{f.label}</p>
                    <p className="font-body text-white/45 text-[13px] leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
```

---

### Section 08 — components/landing/SolarLivingSection.tsx

**Elyse match (Wellness-Inspired Spaces):**
Mixed-weight headline: "SOLAR-" thin, "POWERED" bold/heavy, "LIVING" thin again.
Full-height image right. Bullet points left. Dark green-black background.

```typescript
'use client';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

const bullets = [
  'Average ₹0 monthly electricity bill',
  'Battery backup for nights and cloudy days',
  'Grid export — earn money from excess power',
  'Solar monitoring app included',
  '10-year full infrastructure warranty',
];

export default function SolarLivingSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section ref={ref} className="bg-ch-dark overflow-hidden py-20 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">

          {/* LEFT: Mixed-weight headline + bullets */}
          <AnimatedSection>
            {/* Elyse-style mixed weight: thin / bold / thin */}
            <h2 className="font-display text-white leading-[0.92] mb-10"
                style={{ fontSize: 'clamp(52px, 7.5vw, 100px)' }}>
              <span className="block" style={{ fontWeight: 300, fontStyle: 'italic' }}>SOLAR-</span>
              <span className="block" style={{ fontWeight: 600, fontStyle: 'italic' }}>POWERED</span>
              <span className="block" style={{ fontWeight: 300, fontStyle: 'italic' }}>LIVING</span>
            </h2>
            <p className="font-body text-white/45 text-[15px] leading-[1.8] mb-8 max-w-[380px]">
              When your home generates its own energy, everything changes. No more watching
              the meter. No more peak-hour anxiety. Clean, quiet power — as standard.
            </p>
            <div className="space-y-3">
              {bullets.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-ch-amber-500 flex-shrink-0" />
                  <span className="font-body text-white/55 text-[13px] lg:text-[14px]">{b}</span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* RIGHT: Image with parallax */}
          <AnimatedSection delay={0.2}>
            <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/5' }}>
              <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.12]">
                <Image src="/images/solar-living.png" alt="A sunlit living space with a sage-green wall and garden view"
                  fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
```

---

### Section 09 — components/landing/PropertyHighlight.tsx

**Elyse match (Crown Jewel Penthouse):** Full-bleed property photo at dark hour.
Gradient fade at bottom. Content overlay at bottom-left with property name, specs, price, CTA.

```typescript
'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function PropertyHighlight() {
  return (
    <section className="bg-ch-dark">
      <div className="relative min-h-[90vh] lg:min-h-screen overflow-hidden">

        {/* Full-bleed background image (LCP for this section) */}
        <Image src="/images/highlight-exterior.png"
          alt="The Maple — solar home exterior at blue hour"
          fill priority sizes="100vw"
          className="object-cover"
        />

        {/* Multi-stop gradient: transparent top → dark bottom */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 0%, transparent 35%, rgba(17,26,20,0.7) 65%, rgba(17,26,20,0.96) 100%)' }}
        />

        {/* Content at bottom-left */}
        <div className="absolute bottom-0 left-0 right-0 max-w-[1400px] mx-auto px-6 lg:px-14 pb-16 lg:pb-24">
          <AnimatedSection>
            {/* Tag */}
            <span className="inline-block bg-ch-amber-500 text-white font-body text-[10px] font-medium uppercase tracking-[0.14em] px-3 py-1.5 rounded-full mb-6">
              Featured Listing
            </span>

            {/* Property name — Elyse "Crown Jewel" style */}
            <h2 className="font-display text-white font-light italic leading-[1.0] mb-4"
                style={{ fontSize: 'clamp(44px, 7vw, 96px)' }}>
              The Maple
            </h2>
            <p className="font-body text-white/50 text-[14px] lg:text-[15px] leading-relaxed mb-8 max-w-[420px]">
              Our most considered home. 800 sq.ft in Kothrud — Pune's most connected
              neighbourhood. 5.5kW solar installation. Everything included.
            </p>

            {/* Specs row */}
            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { icon: MapPin, label: 'Kothrud, Pune' },
                { icon: Zap,    label: '5.5 kW Solar'  },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={13} className="text-ch-green-400" />
                  <span className="font-body text-white/55 text-[13px]">{label}</span>
                </div>
              ))}
            </div>

            {/* Price + CTA */}
            <div className="flex items-center gap-8">
              <span className="font-display text-white font-light"
                    style={{ fontSize: 'clamp(36px, 4.5vw, 56px)' }}>
                ₹62L
              </span>
              <Link href="/shop"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white border border-white/20 hover:border-white text-white hover:text-ch-dark font-body font-medium text-[12px] uppercase tracking-[0.1em] px-7 py-3 rounded-full transition-all duration-300">
                View Details <ArrowRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
```

---

### Section 10 — components/landing/FAQSection.tsx

**Elyse match:** "YOUR QUESTIONS\nANSWERED" in enormous light italic serif.
Accordion items with thin dividers. AnimatePresence for smooth collapse.

```typescript
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';

const faqs = [
  {
    q: 'How does the solar system actually work?',
    a: 'Every Crisp Heart home ships with solar panels, an inverter, and a battery pack — fully installed. The system generates power during daylight hours, stores excess in the battery, and keeps your home running through the night. For most residents, the monthly electricity bill is ₹0.',
  },
  {
    q: 'Are these homes designed only for one person?',
    a: "Yes, intentionally. Our floor plans are specifically sized for solo living — compact without feeling small. Every square foot is there for a reason. You can absolutely have guests, but you'll never pay for space you don't need.",
  },
  {
    q: 'What is included in the listed price?',
    a: 'The listed price includes the home, full solar installation (panels, inverter, battery), all fittings and fixtures, a one-year maintenance contract, and complete legal documentation support. No hidden fees.',
  },
  {
    q: 'Which cities are Crisp Heart homes available in?',
    a: 'We currently have the largest portfolio in Pune, with properties across Baner, Wakad, Hinjewadi, Kothrud, Aundh, and Viman Nagar. We operate in 12 cities across India. Call us for availability in your city.',
  },
  {
    q: 'Can I visit a property before committing?',
    a: 'Yes — we run weekend open homes for every listing. Call us on +91 98765 43210 to book. We strongly recommend visiting in person. Bring questions. We will have answers.',
  },
  {
    q: 'How do I get started?',
    a: "Call us. That's it. +91 98765 43210. Monday to Saturday, 9am to 6pm. A real person picks up.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-ch-dark py-20 lg:py-32">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-14">

        {/* Heading — Elyse style */}
        <AnimatedSection className="mb-16 lg:mb-20">
          <h2 className="font-display font-light italic text-white leading-[1.0]"
              style={{ fontSize: 'clamp(44px, 7.5vw, 100px)' }}>
            Your questions<br/>answered.
          </h2>
        </AnimatedSection>

        {/* Accordion */}
        <div>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.6 }}
              className="border-b border-white/10"
            >
              {/* Question row */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                className="w-full flex items-center justify-between py-6 lg:py-7 text-left group"
              >
                <span className="font-body text-[15px] lg:text-[16px] text-white/65 group-hover:text-white transition-colors duration-200 pr-8 leading-relaxed">
                  {faq.q}
                </span>
                <div className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center flex-shrink-0 transition-colors duration-200 group-hover:border-white/30">
                  {open === i
                    ? <Minus size={13} className="text-ch-green-400" aria-hidden />
                    : <Plus  size={13} className="text-white/40"     aria-hidden />
                  }
                </div>
              </button>

              {/* Answer — AnimatePresence for smooth collapse */}
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.25, 0.1, 0, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p className="font-body text-[14px] lg:text-[15px] text-white/45 leading-[1.8] pb-7 max-w-[680px]">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

### Section 11 — components/landing/CTAFormSection.tsx

**Elyse match:** Dark background photo. RIGHT-aligned card (teal in Elyse → ch-dark2/green border for us).
"ENVISION YOUR LIFE AT ELYSE" italic headline → "ENVISION YOUR LIFE AT CRISP HEART".
Form: name, email, phone. Submit. Success state.

```typescript
'use client';
import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function CTAFormSection() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [key]: e.target.value }));

  const inputClass = "w-full bg-white/5 border border-white/12 hover:border-white/25 focus:border-ch-green-500/60 rounded-xl px-5 py-3.5 text-white placeholder:text-white/25 font-body text-[13px] outline-none transition-colors duration-200";

  return (
    <section className="relative min-h-[85vh] flex items-center py-20 overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0">
        <Image src="/images/cta-bg.png" alt="A Crisp Heart living room looking out to the garden at night"
          fill priority={false} sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ch-dark/72" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-14 w-full">
        {/* RIGHT-aligned card — exact Elyse layout */}
        <div className="flex justify-end">
          <AnimatedSection className="w-full max-w-[420px]">
            <div className="bg-ch-dark2/88 backdrop-blur-md rounded-2xl p-7 lg:p-9 border border-white/8">

              {!submitted ? (
                <>
                  <p className="font-body text-[10px] uppercase tracking-[0.18em] text-ch-green-400 mb-5">
                    Get in touch
                  </p>
                  {/* Headline — italic like Elyse */}
                  <h2 className="font-display font-light italic text-white leading-[1.08] mb-8"
                      style={{ fontSize: 'clamp(26px, 3.2vw, 40px)' }}>
                    Envision your life<br/>at Crisp Heart.
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    {[
                      { key:'name',  ph:'Your name',      type:'text'  },
                      { key:'email', ph:'Email address',   type:'email' },
                      { key:'phone', ph:'Phone number',    type:'tel'   },
                    ].map(({ key, ph, type }) => (
                      <input key={key} type={type} required
                        placeholder={ph} value={form[key as keyof typeof form]}
                        onChange={handleChange(key)}
                        className={inputClass}
                      />
                    ))}
                    <textarea placeholder="Tell us about your dream home..."
                      value={form.message} onChange={handleChange('message')}
                      rows={3} className={`${inputClass} resize-none`}
                    />
                    <button type="submit"
                      className="w-full bg-ch-green-500 hover:bg-ch-green-600 text-white font-body font-medium text-[13px] uppercase tracking-[0.1em] py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:shadow-lg mt-1">
                      <Send size={14} /> Send Enquiry
                    </button>
                  </form>

                  <p className="font-body text-white/25 text-[11px] text-center mt-5">
                    Or call us directly:{' '}
                    <a href="tel:+919876543210" className="text-ch-green-400 hover:text-ch-green-300 transition-colors">
                      +91 98765 43210
                    </a>
                  </p>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <CheckCircle size={40} className="text-ch-green-400 mx-auto mb-5" />
                  <h3 className="font-display text-white text-[30px] italic font-light mb-3">
                    We'll be in touch.
                  </h3>
                  <p className="font-body text-white/45 text-[14px]">
                    Expect a call within 24 hours.
                  </p>
                </motion.div>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
```

---

## ════════════════════════════════════════
## PART 12: ABOUT PAGE
## ════════════════════════════════════════

### app/about/page.tsx

Build these 5 sections in sequence:

**Section 1 — Dark Hero**
- `bg-ch-dark2`, `min-h-[65vh]`, `flex items-end`
- Background: `highlight-exterior.png` at `opacity-25`
- Padding: `pb-16 pt-32 lg:pt-44`
- Eyebrow: "WHO WE ARE" — ch-green-400, small uppercase
- Headline: "Building homes that work as hard as you do." — Cormorant 68px light italic white
- Sub: "A Pune-based real estate company with one focus: solar homes for solo living."

**Section 2 — Origin Story (2-col)**
- `bg-ch-dark`, `py-24`
- Left: `intro-interior.png` image, full height, rounded-2xl, aspect 4/3
- Right: 3 paragraphs copy (use brand story from brief)
  - "We started Crisp Heart because we kept meeting the same person: ready to own, but finding every product built for someone else."
  - "Two bedrooms when you need one. Massive electricity bills. A buying process designed for couples. None of it felt right."
  - "So we built something different. Compact, solar-powered, and designed around one person's actual life."

**Section 3 — Values (3 cards)**
- `bg-ch-dark2`, `py-24`
- Grid of 3 cards, each: `bg-white/4 rounded-2xl p-8 border border-white/8`
- Same 3 values (Solar First, Designed for One, Zero Friction)
- Large "01" "02" "03" in Cormorant, title in DM Sans bold, expanded description

**Section 4 — Numbers (green band)**
- `bg-ch-green-500`, `py-20`
- Same 4 stats, white text, Cormorant display numbers
- Different color breaks up the all-dark page

**Section 5 — CTA Form** (import and reuse `<CTAFormSection />`)

---

## ════════════════════════════════════════
## PART 13: SHOP PAGE
## ════════════════════════════════════════

### app/shop/page.tsx

**Section 1 — Header**
- `bg-ch-dark2`, `py-20 pt-36`
- Eyebrow: "PROPERTIES"
- Headline: "Find your home." — Cormorant 68px italic
- Sub: "Solar-certified homes across India. Built for solo living."

**Section 2 — Filter Bar**
Create `components/shop/FilterBar.tsx`:
- `bg-white/5 border border-white/10 rounded-2xl p-4`
- Filters: Beds (All / Studio / 1 BHK), Sort (Default / Price ↑ / Price ↓)
- Toggle pill style: selected = `bg-ch-green-500 text-white`, unselected = `border border-white/20 text-white/50`
- Pass filter state via props

**Section 3 — Properties Grid**
- `bg-ch-dark`, `py-16`
- All 6 properties in 3-col desktop, 2-col tablet, 1-col mobile
- Each card: PropertyCard component (dark version — bg-white/5 border border-white/10)
- Apply filters dynamically
- Show count: "6 properties found"

**Section 4** — Reuse `<CTAFormSection />`

### PropertyCard (dark variant) — components/ui/PropertyCard.tsx

```typescript
'use client';
import Image from 'next/image';
import { MapPin, Zap, ArrowUpRight } from 'lucide-react';
import { Property } from '@/lib/data/properties';
import { cn } from '@/lib/utils';

interface Props { property: Property; className?: string; }

// Map imageKey to local path
const imgPath = (key: string) => `/images/${key}.png`;

export default function PropertyCard({ property, className }: Props) {
  return (
    <div className={cn(
      'group bg-white/4 border border-white/8 rounded-2xl overflow-hidden cursor-pointer',
      'transition-all duration-300 hover:border-ch-green-500/40 hover:bg-white/6 hover:-translate-y-1',
      className
    )}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={imgPath(property.imageKey)} alt={`${property.name} — solar home in ${property.location}`}
          fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.05]" />
        <div className="absolute top-3 left-3">
          <span className="bg-ch-amber-500 text-white text-[10px] font-body font-medium uppercase tracking-[0.1em] px-3 py-1.5 rounded-full">
            {property.tag}
          </span>
        </div>
      </div>
      <div className="p-5 lg:p-6">
        <h3 className="font-display text-[22px] font-medium italic text-white group-hover:text-ch-green-300 transition-colors">
          {property.name}
        </h3>
        <div className="flex items-center gap-1.5 mt-1 mb-4">
          <MapPin size={12} className="text-white/30" />
          <span className="font-body text-[12px] text-white/40">{property.location}</span>
          <span className="text-white/20 mx-1">·</span>
          <span className="font-body text-[12px] text-white/40">{property.size}</span>
        </div>
        <div className="h-px bg-white/8 mb-4" />
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1 mb-0.5">
              <Zap size={11} className="text-ch-amber-500" />
              <span className="font-body text-[11px] text-white/35">{property.solarKw} Solar</span>
            </div>
            <span className="font-display text-[26px] font-light text-ch-green-400">{property.price}</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-white/8 group-hover:bg-ch-green-500 flex items-center justify-center text-white/40 group-hover:text-white transition-all duration-300">
            <ArrowUpRight size={16} />
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## ════════════════════════════════════════
## PART 14: BLOG PAGE
## ════════════════════════════════════════

### app/blog/page.tsx

**Section 1 — Hero**
- `bg-ch-dark2`, `py-24 pt-40`
- Headline: "The Crisp Heart\nJournal" — Cormorant 72px italic white
- Sub: "Solar living, solo homebuying, and the future of compact homes." — white/45

**Section 2 — Featured Article (full row)**
- `bg-ch-dark`, `py-20`
- 2-col: large image left (60%), text right (40%)
- Image: `/images/feature-solar.png`, rounded-2xl
- Right: category tag, large Cormorant headline, excerpt, date, "Read Article →"

**Section 3 — Articles Grid**
- `bg-ch-dark2`, `py-16`
- 3 blog cards, each:
  - Image: aspect 16/9, rounded-xl, hover scale
  - Category tag: small pill ch-green-500/15 text ch-green-400
  - Title: Cormorant 22px italic white
  - Excerpt: DM Sans 13px white/45
  - Date: DM Sans 11px white/30

**Section 4 — Newsletter CTA**
- `bg-ch-dark`, `py-20`, centered, max-w-lg
- Headline: "Get solar living tips\nin your inbox" — Cormorant 38px italic
- Row: email input + Subscribe button
- Input: `bg-white/5 border border-white/15 rounded-full px-6 py-3 text-white placeholder:text-white/30`
- Button: `bg-ch-green-500 text-white rounded-full px-7 py-3`

---

## ════════════════════════════════════════
## PART 15: QUALITY CHECKLIST
## ════════════════════════════════════════

Run through every item before considering the build complete.

### Assets
- [ ] `hero-bg.mp4` in `/public/videos/` (looping, locked-camera breeze clip, < 15MB)
- [ ] All 12 images present in `/public/images/` as **`.png`**, each web-optimised
- [ ] `hero-fallback.png` used as `poster` on the `<video>` AND as the reduced-motion still
- [ ] Every filename referenced in code matches PART 2 exactly (all `.png`, no `.jpg`)
- [ ] No Unsplash / stock / placeholder images anywhere

### Hero Section
- [ ] Video plays autoPlay muted loop playsInline; swaps to `hero-fallback.png` under reduced-motion
- [ ] "CRISP HEART" renders at ~13.5vw, light italic Cormorant, masked line reveal
- [ ] Right-side descriptor block visible on lg screens
- [ ] Scroll indicator with bouncing dot animation
- [ ] Phone number bottom-right as `<a href="tel:...">`

### Animations (match Motion Tokens in PART 3)
- [ ] Hero text reveals use `y: 140 → 0` with `ease: [0.76, 0, 0.24, 1]`, masked by `overflow-hidden`
- [ ] Section reveals use `y: 52 → 0`, `0.78s`, `ease: [0.16, 1, 0.3, 1]`, `viewport once`
- [ ] FullBleedReveal text scrolls horizontally via `useScroll` + `useTransform`
- [ ] StatsSection numbers animate in from left on viewport entry
- [ ] Parallax on Intro, FullBleed, and SolarLiving images (±6–8% on inner scale layer)
- [ ] FAQSection uses `AnimatePresence` for smooth height animation
- [ ] All property images have `group-hover:scale-[1.04]` zoom
- [ ] SolarSeriesSection images have gradient overlay at bottom

### Accessibility
- [ ] `<MotionConfig reducedMotion="user">` wraps the app; `prefers-reduced-motion` CSS block present
- [ ] Every `<Image>` has a specific, descriptive `alt`
- [ ] `:focus-visible` ring present and never removed
- [ ] FAQ buttons have `aria-expanded` + `aria-controls`; answer has matching `id`
- [ ] Mobile menu toggle has `aria-label` + `aria-expanded`; decorative icons `aria-hidden`
- [ ] Colour contrast: body text uses white/50–65% — verify against dark bg for AA on key copy

### Typography
- [ ] Cormorant Garamond loaded via `next/font/google` (no FOUT)
- [ ] DM Sans loaded via `next/font/google`
- [ ] No hardcoded `<style>` font imports in globals.css

### Functionality
- [ ] FAQ accordion opens one at a time
- [ ] Contact form shows success state after submit
- [ ] Shop page filters work (beds, sort)
- [ ] Navbar transparent on home hero, solid elsewhere + on scroll
- [ ] Mobile menu opens/closes with AnimatePresence
- [ ] Active nav link has underline indicator

### Performance
- [ ] Only `hero-fallback.png` (poster) and `highlight-exterior.png` (LCP) use `priority`
- [ ] All other images are lazy (no `priority`)
- [ ] All `whileInView` animations use `viewport={{ once: true }}`
- [ ] `'use client'` present on every component using hooks or motion
- [ ] No `console.log` statements

### Code
- [ ] TypeScript strict — no `any` types
- [ ] All props interfaces defined
- [ ] `cn()` utility used for conditional classes
- [ ] `next.config.ts` has no unused remote image hosts

---

## ════════════════════════════════════════
## PART 16: SECTION RECAP
## ════════════════════════════════════════

```
Landing Page — 10 sections (this numbering is authoritative):
┌────────────────────────────────────────────────────────────────────────────┐
│ 01  HERO           Looping breeze video + "CRISP HEART" giant italic serif    │
│                    → hero-bg.mp4 (poster/reduced-motion: hero-fallback.png)   │
│ 02  INTRO          Dark split: interior image right + brand copy, parallax    │
│                    → intro-interior.png                                       │
│ 03  STATS          Enormous isolated numbers: 47, 100%, ₹0 (slide-in)         │
│ 04  SOLAR SERIES   3-image grid: The Willow / Cedar / Birch, caption + hover  │
│                    → series-01.png (large), series-02.png, series-03.png      │
│ 05  FULL BLEED     21:9 dark image + horizontal scrolling text (parallax)     │
│                    → fullbleed-interior.png                                   │
│ 06  FEATURES       Asymmetric collage + feature list                          │
│                    → feature-solar.png, feature-kitchen.png, feature-exterior │
│ 07  SOLAR LIVING   Mixed-weight italic heading + 4:5 parallax image           │
│                    → solar-living.png                                         │
│ 08  HIGHLIGHT      Full-bleed blue-hour: The Maple, card bottom-left          │
│                    → highlight-exterior.png                                   │
│ 09  FAQ            Accordion: "Your questions answered." (AnimatePresence)    │
│ 10  CTA FORM       Bg image + RIGHT-aligned floating glass card               │
│                    → cta-bg.png                                               │
└────────────────────────────────────────────────────────────────────────────┘
+ Navbar (transparent on home hero → solid on scroll) + Footer wrapping everything

NOTE: Some component-file headers in PART 11 carry Elyse's original section numbers
(e.g. "Section 06 — FullBleedReveal"). Those are historical references to the Elyse
source. The numbering in THIS recap (01–10) is the one that matches app/page.tsx order.

3 Additional Pages: About, Shop, Blog — each ends by reusing <CTAFormSection />.
```

---

**BUILD THIS EXACTLY AS SPECIFIED.**
**Every section. Every animation. Every component.**
**The result should be indistinguishable from a custom Webflow build,
but faster, more precise, and fully owned.**
