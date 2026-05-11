# Portfolio Website Design Spec — Ilia Duda
Date: 2026-05-11

## Overview
A production-grade personal portfolio for Ilia Duda at iliaduda.com. Aesthetic: Bloomberg Terminal meets Tier 1 investment bank associate page. Dark, premium, precise. Finance-first, engineering-credible. Not a startup founder page, not a rainbow-gradient developer page.

## Tech Stack
- Next.js 15, App Router, TypeScript (strict)
- Tailwind CSS with custom design tokens
- Framer Motion for all animations
- Google Fonts: Syne (display), DM Sans (body), JetBrains Mono (mono)
- Packages: framer-motion, @radix-ui/react-scroll-area, lucide-react, clsx, tailwind-merge

## Design System

### Color Tokens (CSS variables in globals.css + Tailwind config)
```
--bg-0: #070708        (page background)
--bg-1: #0C0C0F        (card background)
--bg-2: #111116        (hover/elevated)
--bg-3: #16161C        (input/tag)
--border-subtle: #1C1C22
--border-default: #252530
--border-highlight: #2F2F3C
--gold: #C8A96E
--gold-muted: #8B6F3F
--gold-faint: rgba(200,169,110,0.08)
--text-primary: #EEEAE3
--text-secondary: #7A7A8C
--text-muted: #4A4A5A
--text-gold: #C8A96E
--green: #5CB87A
--red: #E05C5C
--blue-accent: #5B8DEF
```

### Typography
- Syne 400/600/700/800 — headings/display
- DM Sans 300/400/500 — body
- JetBrains Mono 400/500 — numbers, code, tags, ticker

### Motion Principles
- Entry: `staggerChildren` 0.08s, `fadeInUp` (y: 24→0, opacity: 0→1, duration: 0.6s, ease: [0.25, 0.46, 0.45, 0.94])
- Hover cards: Y-translate -2px, border color → `--border-highlight`, shadow glow `--gold-faint`
- Counter animations: spring-based number count on viewport entry
- Ticker: CSS `@keyframes scroll` infinite, pauses on hover
- Timeline line: SVG pathLength 0→1 on scroll entry
- All durations: 400–700ms. Never longer.

## Architecture

### File Structure
```
src/
  app/
    layout.tsx          — fonts, metadata, CSS vars
    page.tsx            — assembles all sections
    globals.css         — CSS custom properties, base resets
  components/
    layout/
      MarketTicker.tsx  — top fixed bar, simulated live data
      Navigation.tsx    — sticky nav, blur backdrop, active section tracking
      Footer.tsx        — single line
    sections/
      Hero.tsx          — full viewport, Syne 800 name, animated roles
      About.tsx         — two-column: bio + stats grid
      Experience.tsx    — vertical timeline with SVG connector
      Projects.tsx      — 2×2 card grid
      Skills.tsx        — grouped categories with fill bars
      Education.tsx     — two-column compact
      Contact.tsx       — centered email + social links
    ui/
      AnimatedCounter.tsx   — spring number count on viewport entry
      SectionReveal.tsx     — reusable stagger wrapper
      GoldDivider.tsx       — thin horizontal gold line
      Tag.tsx               — monospace tag chip (JetBrains Mono)
  lib/
    utils.ts            — cn() helper (clsx + tailwind-merge)
    ticker-data.ts      — simulated market symbols and drift logic
  hooks/
    useActiveSection.ts — IntersectionObserver for nav highlight
    useCountUp.ts       — counter animation hook
  types/
    index.ts            — shared TypeScript types
```

### Data / Content
All content is static, hardcoded in component files. No CMS, no fetch calls.

**MarketTicker symbols:** SPY, QQQ, BTC-USD, NVDA, VIX, GLD, IWM, TSLA (8 symbols, randomized ±0.2% drift every 3s, green/red color based on sign)

**Hero:** Name "ILIA DUDA", role cycle: ["Quantitative Engineer", "Full-Stack Builder", "Founder"], tagline "Building at the intersection of quantitative finance and modern software.", two CTAs: "View Work" (scrolls to Projects) + "Get in Touch" (scrolls to Contact)

**About stats:** 4 animated counters — "2+" years building, "20+" instruments covered, "3" companies built, "50K+" lines of code

**Experience (4 entries, reverse chron):**
1. Glacier Capital Systems — Quant Software Engineer, Jan 2026–Present (Remote)
2. CloseBooks — Founder & Full-Stack Engineer, 2024–Present (Boston, MA)
3. BCS Bank IBD — Investment Banking Analyst Intern, Jul–Aug 2023 (Moscow, Russia)
4. Monito / Young Enterprise UK — Co-Founder & Financial Director, Sep 2022–Sep 2023 (Bromsgrove, UK)

**Projects (4 cards):**
1. CloseBooks — AI-powered month-end close platform; Next.js 14, Supabase, Anthropic Claude API, Stripe; tags: [TypeScript, Next.js, Supabase, LLM]
2. Glacier Capital Dashboard — Real-time options trade-alert dashboard; Next.js 15, Supabase Realtime, Python/Fly.io; tags: [Python, Next.js, Options, Realtime]
3. Quant Research Stack — Full Python options research stack; scanner, vol surface model, regime detector; tags: [Python, Black-Scholes, Pandas, YAML]
4. Monito — Young Enterprise venture, UK National Company of the Year; tags: [Entrepreneurship, Finance, Strategy]

**Skills (5 groups):**
- Languages: Python, TypeScript, JavaScript, SQL
- Quant & ML: Black-Scholes, Greeks, Vol Surface, Fama-French, CAPM, PyTorch, NLP, LLM Pipelines
- Web & Infra: Next.js 15, React, Supabase, Vercel, Fly.io, Git
- Finance: DCF Modeling, Comparable Company Analysis, Options Strategy, Portfolio Construction
- Mathematics: PDEs, Stochastic Processes, Linear Algebra, Mathematical Statistics

**Education:**
- Northeastern University, B.S. Mathematics and Business Administration, Expected May 2028
- Young Enterprise UK, National Company of the Year, 2022–2023

**Contact:** duda.i@northeastern.edu, LinkedIn (linkedin.com/in/ilia-duda), GitHub (github.com/dudailia)

## Section-by-Section Interaction Spec

### MarketTicker
- Fixed top, z-50, height 32px
- JetBrains Mono, text-xs
- Symbols scroll left infinitely (CSS animation)
- Each symbol: NAME ±X.XX% colored green/red
- Price updates: setInterval 3000ms, ±0.2% random drift
- Hover: pause animation

### Navigation
- Sticky below ticker (top: 32px)
- Links: About, Experience, Projects, Skills, Contact
- Active link highlighted with gold underline (2px solid --gold)
- Backdrop blur, bg-black/60
- Right side: "ILIA DUDA" wordmark (Syne 700)
- Mobile: collapse to hamburger

### Hero
- Full viewport height (100svh)
- Background: --bg-0 with very subtle radial gradient vignette from center
- "ILIA DUDA" — Syne 800, responsive clamp(48px, 8vw, 120px)
- Animated role text below (cycles with typewriter fade, not typing animation)
- Gold divider line below role
- Tagline in DM Sans 300, text-secondary
- Two CTA buttons: primary (gold border + gold text) + secondary (ghost)
- Scroll indicator: small animated chevron down, absolute bottom center

### About
- Two columns: left 60%, right 40%
- Left: bio paragraph (2–3 sentences), then 3 bullet highlights in small text
- Right: 2×2 stats grid, each cell has counter number (Syne 700, gold) + label (DM Sans, text-secondary)
- Section label: "01 — ABOUT" in JetBrains Mono text-muted above heading

### Experience
- Section label: "02 — EXPERIENCE"
- Vertical timeline, left side has SVG line that draws from top to bottom as user scrolls
- Each entry: dot on line, company + role on right, date badge (JetBrains Mono), 2–3 bullet points
- Hover on entry: bg-2 card reveal with subtle border

### Projects
- Section label: "03 — PROJECTS"
- 2×2 grid (2×1 on mobile)
- Each card: dark bg-1, gold top border (2px), project name (Syne 600), description, tag row (JetBrains Mono chips), hover: lift + glow
- "View Project" or "GitHub" link bottom-right (where applicable)

### Skills
- Section label: "04 — SKILLS"
- 5 group columns (wrap on mobile)
- Group header in JetBrains Mono gold
- Items as simple text list, no fill bars (keep it clean and terminal-like)

### Education
- Section label: "05 — EDUCATION"
- Two cards side by side
- Each: institution name (Syne 600), degree/award, dates, relevant coursework (small text, truncated)

### Contact
- Section label: "06 — CONTACT"
- Centered layout, max-width 600px
- Heading: "LET'S WORK TOGETHER"
- Email as large clickable link (gold on hover)
- Row of social icons: LinkedIn, GitHub
- Subtle: "Available for internships and co-ops, May 2026"

### Footer
- Single line, center aligned
- "© 2026 Ilia Duda — Built with Next.js & deployed on Vercel"
- JetBrains Mono, text-muted, text-xs

## Performance Targets
- Lighthouse Performance: 95+
- LCP < 1.5s (no images above fold, pure text)
- No layout shift (fonts preloaded, explicit dimensions)
- Bundle: framer-motion tree-shaken to used features only

## Deployment
- Target: Vercel, iliaduda.com
- No environment variables needed (pure static content)
