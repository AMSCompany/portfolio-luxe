# AGENTS.md — Project Architecture Guide

## What This Is

A Next.js 14 (App Router) single-page luxury agency website for Sami Akhtar. All content lives in one scrollable page with anchor-link navigation.

## Directory Structure

```
/
├── app/
│   ├── layout.tsx      # Root layout — loads Google Fonts via next/font/google
│   ├── page.tsx        # Entry point — imports all section components
│   └── globals.css     # CSS variables, global styles, mughal-bg-overlay, gold gradient utilities
├── components/
│   ├── Navbar.tsx      # Fixed top nav, transparent → frosted on scroll, mobile hamburger
│   ├── Hero.tsx        # Full-screen hero, animated mandala SVG, word-by-word headline reveal
│   ├── Stats.tsx       # Three expertise cards (Python/JS, Bespoke Design, HE2B student)
│   ├── Services.tsx    # Asymmetric 3-col grid: Bakeries, Restaurants, Hair Salons
│   ├── Skills.tsx      # Python featured large + 4 secondary skill cards with animated bars
│   └── Footer.tsx      # CTA block + brand footer, mailto links
├── tailwind.config.js  # Custom colors: obsidian, gold, emerald, cream
├── next.config.js
└── netlify.toml
```

## Design Tokens (tailwind.config.js)

| Token | Value | Use |
|---|---|---|
| `obsidian` | `#0C0C0E` | Page background |
| `obsidian-card` | `#17171C` | Card backgrounds |
| `gold.DEFAULT` | `#C8A86B` | Primary accent, borders, icons |
| `gold.light` | `#E2C98A` | Gradient highlight end |
| `gold.dim` | `#8A7348` | Gradient shadow end |
| `emerald.DEFAULT` | `#2D6A4F` | Secondary accent |
| `cream.DEFAULT` | `#F2EBD9` | Body text |

## Fonts (via `next/font/google`)

- `--font-cinzel` → Cinzel — uppercase headings, nav links, CTAs
- `--font-cormorant` → Cormorant Garamond — italic subtext, quotes
- `--font-dmsans` → DM Sans — body copy

## Key Patterns

- **All animated components** have `'use client'` directive at top
- **Scroll animations** use `useInView` from framer-motion with `once: true`
- **Mughal background pattern** is a CSS `background-image` data URI (SVG polygon, 80×80 tile, ~9% opacity) applied via `.mughal-bg-overlay` fixed div in `page.tsx`
- **Card styles** use the `.card-base` CSS class (defined in `globals.css`) — obsidian-card bg, gold top border, radial glow pseudo-element
- **Mandala SVG** is built from pure SVG polygons/circles in `Hero.tsx`, animated with framer-motion rotate

## Navigation

All in-page anchor links use smooth scroll via `element.scrollIntoView({ behavior: 'smooth' })`. Section IDs: `#services`, `#expertise`, `#stack`, `#contact`.

## Non-obvious Decisions

- The mandala outer ring counter-rotates to the inner ring — creating a Yin/Yang-like tension that feels alive without being jarring (60s vs 120s cycle)
- Services grid uses `lg:grid-cols-[1fr_1.4fr_1fr]` with the center card offset `-mt-6 mb-6` to break the flat grid feel
- The Mughal tile is a genuine 8-pointed Islamic star (calculated using R=32, r=13 on an 80×80 grid)
- No image dependencies — all decorative elements are inline SVG
