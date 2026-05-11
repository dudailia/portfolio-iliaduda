# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-grade personal portfolio for Ilia Duda at iliaduda.com — Bloomberg Terminal aesthetic, Next.js 15 App Router, full Framer Motion animation system.

**Architecture:** Single-page Next.js 15 app, all sections server components except animated/interactive pieces which are `'use client'`. Framer Motion `useInView` stagger system for entry animations, CSS ticker animation, SVG scroll-driven timeline line.

**Tech Stack:** Next.js 15, TypeScript (strict), Tailwind CSS v4, Framer Motion, lucide-react, clsx, tailwind-merge

---

## Task 1: Project scaffold + git init

**Files:**
- Create: `/Users/iliaduda/Desktop/portfolio-iliaduda/` (Next.js project)

- [ ] **Step 1: Initialize Next.js in the project directory**

```bash
cd /Users/iliaduda/Desktop/portfolio-iliaduda
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*" --yes
```

Expected: Next.js 15 project created. If prompted about non-empty directory, confirm yes.

- [ ] **Step 2: Install additional packages**

```bash
cd /Users/iliaduda/Desktop/portfolio-iliaduda
npm install framer-motion lucide-react clsx tailwind-merge @radix-ui/react-scroll-area
```

- [ ] **Step 3: Create directory structure**

```bash
mkdir -p src/{app,components/{layout,sections,ui},lib,hooks,types}
```

Wait — `create-next-app` with `--no-src-dir` puts files at root. Re-check the output. If it created `app/` at root, the paths below use `app/` not `src/app/`. Adjust all paths accordingly throughout this plan.

Actually use `--src-dir` to get `src/`:
```bash
cd /Users/iliaduda/Desktop/portfolio-iliaduda
npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*" --yes
```

- [ ] **Step 4: Remove boilerplate**

Delete `src/app/page.tsx` contents (keep file), clear `src/app/globals.css` (keep file).

- [ ] **Step 5: Git init and first commit**

```bash
cd /Users/iliaduda/Desktop/portfolio-iliaduda
git init
git add .
git commit -m "feat: scaffold Next.js 15 portfolio"
```

---

## Task 2: Design system — globals.css + Tailwind config

**Files:**
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts` (v3) OR handle inline in globals.css (v4)

- [ ] **Step 1: Write globals.css**

Replace the entire contents of `src/app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg-0: #070708;
  --bg-1: #0C0C0F;
  --bg-2: #111116;
  --bg-3: #16161C;
  --border-subtle: #1C1C22;
  --border-default: #252530;
  --border-highlight: #2F2F3C;
  --gold: #C8A96E;
  --gold-muted: #8B6F3F;
  --gold-faint: rgba(200, 169, 110, 0.08);
  --text-primary: #EEEAE3;
  --text-secondary: #7A7A8C;
  --text-muted: #4A4A5A;
  --text-gold: #C8A96E;
  --green: #5CB87A;
  --red: #E05C5C;
  --blue-accent: #5B8DEF;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  background-color: var(--bg-0);
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-0); }
::-webkit-scrollbar-thumb { background: var(--border-default); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--border-highlight); }

::selection { background: var(--gold-faint); color: var(--text-gold); }
```

- [ ] **Step 2: Write tailwind.config.ts**

Replace the entire contents of `tailwind.config.ts`:

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'sans-serif'],
        display: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      animation: {
        ticker: 'ticker 35s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
```

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css tailwind.config.ts
git commit -m "feat: design system CSS variables and Tailwind config"
```

---

## Task 3: layout.tsx — fonts, metadata, shell

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Write layout.tsx**

```tsx
import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ilia Duda — Quantitative Engineer & Builder',
  description: 'Building at the intersection of quantitative finance and modern software.',
  metadataBase: new URL('https://iliaduda.com'),
  openGraph: {
    title: 'Ilia Duda — Quantitative Engineer & Builder',
    description: 'Building at the intersection of quantitative finance and modern software.',
    url: 'https://iliaduda.com',
    siteName: 'Ilia Duda',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[var(--bg-0)] text-[var(--text-primary)] antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
```

Note: MarketTicker and Navigation are added in Task 6 once they exist.

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: layout with Google Fonts and metadata"
```

---

## Task 4: Core utilities, types, and hooks

**Files:**
- Create: `src/lib/utils.ts`
- Create: `src/types/index.ts`
- Create: `src/hooks/useActiveSection.ts`
- Create: `src/hooks/useCountUp.ts`

- [ ] **Step 1: Create src/lib/utils.ts**

```ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 2: Create src/types/index.ts**

```ts
export interface TickerItem {
  symbol: string
  change: number
}

export interface ExperienceEntry {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
}

export interface ProjectEntry {
  name: string
  description: string
  tags: string[]
  link: string | null
  github: string | null
  status: string
}

export interface StatItem {
  target: number
  suffix: string
  label: string
}
```

- [ ] **Step 3: Create src/hooks/useActiveSection.ts**

```ts
'use client'
import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: string[]): string | null {
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach(o => o.disconnect())
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return activeSection
}
```

- [ ] **Step 4: Create src/hooks/useCountUp.ts**

```ts
'use client'
import { useEffect, useRef, useState } from 'react'

export function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [started, target, duration])

  return { count, ref }
}
```

- [ ] **Step 5: Commit**

```bash
git add src/lib/utils.ts src/types/index.ts src/hooks/useActiveSection.ts src/hooks/useCountUp.ts
git commit -m "feat: utilities, types, and custom hooks"
```

---

## Task 5: Shared UI primitives

**Files:**
- Create: `src/components/ui/Tag.tsx`
- Create: `src/components/ui/GoldDivider.tsx`
- Create: `src/components/ui/SectionReveal.tsx`
- Create: `src/components/ui/AnimatedCounter.tsx`

- [ ] **Step 1: Create Tag.tsx**

```tsx
import { cn } from '@/lib/utils'

interface TagProps {
  children: React.ReactNode
  className?: string
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-block px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--bg-3)] text-[var(--text-secondary)] border border-[var(--border-subtle)]',
        className
      )}
    >
      {children}
    </span>
  )
}
```

- [ ] **Step 2: Create GoldDivider.tsx**

```tsx
import { cn } from '@/lib/utils'

export function GoldDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn('h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-60', className)}
    />
  )
}
```

- [ ] **Step 3: Create SectionReveal.tsx**

```tsx
'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

export const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
}

interface SectionRevealProps {
  children: React.ReactNode
  className?: string
}

export function SectionReveal({ children, className }: SectionRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 4: Create AnimatedCounter.tsx**

```tsx
'use client'
import { useCountUp } from '@/hooks/useCountUp'

interface AnimatedCounterProps {
  target: number
  suffix?: string
  label: string
}

export function AnimatedCounter({ target, suffix = '', label }: AnimatedCounterProps) {
  const { count, ref } = useCountUp(target)

  return (
    <div ref={ref} className="flex flex-col gap-1">
      <span className="font-display font-bold text-3xl text-[var(--text-gold)] tabular-nums leading-none">
        {count}{suffix}
      </span>
      <span className="text-xs text-[var(--text-secondary)] font-sans mt-1">{label}</span>
    </div>
  )
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/
git commit -m "feat: shared UI primitives (Tag, GoldDivider, SectionReveal, AnimatedCounter)"
```

---

## Task 6: Layout components — MarketTicker, Navigation, Footer

**Files:**
- Create: `src/components/layout/MarketTicker.tsx`
- Create: `src/components/layout/Navigation.tsx`
- Create: `src/components/layout/Footer.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create MarketTicker.tsx**

```tsx
'use client'
import { useEffect, useState } from 'react'
import type { TickerItem } from '@/types'

const SYMBOLS = ['SPY', 'QQQ', 'BTC-USD', 'NVDA', 'VIX', 'GLD', 'IWM', 'TSLA']

function randomDrift(): number {
  return (Math.random() - 0.5) * 0.4
}

export function MarketTicker() {
  const [items, setItems] = useState<TickerItem[]>(() =>
    SYMBOLS.map(symbol => ({ symbol, change: randomDrift() }))
  )

  useEffect(() => {
    const id = setInterval(() => {
      setItems(prev =>
        prev.map(item => ({
          ...item,
          change: Math.max(-9.99, Math.min(9.99, item.change + randomDrift())),
        }))
      )
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const displayItems = [...items, ...items]

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-8 border-b border-[var(--border-subtle)] bg-[var(--bg-0)]/95 backdrop-blur-sm overflow-hidden flex items-center">
      <div
        className="flex items-center gap-10 animate-ticker hover:[animation-play-state:paused] whitespace-nowrap"
        style={{ width: 'max-content' }}
      >
        {displayItems.map((item, i) => (
          <span key={i} className="flex items-center gap-1.5 font-mono text-[11px]">
            <span className="text-[var(--text-muted)] tracking-wider">{item.symbol}</span>
            <span
              className={item.change >= 0 ? 'text-[var(--green)]' : 'text-[var(--red)]'}
            >
              {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create Navigation.tsx**

```tsx
'use client'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '@/hooks/useActiveSection'

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
]

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const active = useActiveSection(NAV_LINKS.map(l => l.id))

  return (
    <nav className="sticky top-8 z-40 h-14 border-b border-[var(--border-subtle)] bg-black/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 h-full flex items-center justify-between">
        <a
          href="#"
          className="font-display font-bold text-sm tracking-[0.2em] text-[var(--text-primary)] uppercase hover:text-[var(--text-gold)] transition-colors duration-200"
        >
          Ilia Duda
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-sm transition-all duration-200 relative py-1 ${
                active === link.id
                  ? 'text-[var(--text-gold)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {link.label}
              {active === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-px bg-[var(--gold)]" />
              )}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[var(--bg-1)] border-b border-[var(--border-subtle)] py-2">
          {NAV_LINKS.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="block px-6 py-3 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-2)] transition-colors duration-150"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
```

- [ ] **Step 3: Create Footer.tsx**

```tsx
export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[var(--border-subtle)]">
      <p className="text-center font-mono text-xs text-[var(--text-muted)]">
        © 2026 Ilia Duda — Built with Next.js & deployed on Vercel
      </p>
    </footer>
  )
}
```

- [ ] **Step 4: Wire layout.tsx — add MarketTicker + Navigation**

Replace `src/app/layout.tsx` body content:

```tsx
import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { MarketTicker } from '@/components/layout/MarketTicker'
import { Navigation } from '@/components/layout/Navigation'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ilia Duda — Quantitative Engineer & Builder',
  description: 'Building at the intersection of quantitative finance and modern software.',
  metadataBase: new URL('https://iliaduda.com'),
  openGraph: {
    title: 'Ilia Duda — Quantitative Engineer & Builder',
    description: 'Building at the intersection of quantitative finance and modern software.',
    url: 'https://iliaduda.com',
    siteName: 'Ilia Duda',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[var(--bg-0)] text-[var(--text-primary)] antialiased font-sans">
        <MarketTicker />
        <div className="pt-8">
          <Navigation />
          {children}
        </div>
      </body>
    </html>
  )
}
```

- [ ] **Step 5: Run dev server and verify ticker scrolls, nav renders**

```bash
npm run dev
```

Open http://localhost:3000. Check: fixed gold ticker at top, sticky nav below it, both dark-themed.

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/ src/app/layout.tsx
git commit -m "feat: MarketTicker, Navigation, Footer layout components"
```

---

## Task 7: Hero section

**Files:**
- Create: `src/components/sections/Hero.tsx`

- [ ] **Step 1: Create Hero.tsx**

```tsx
'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { GoldDivider } from '@/components/ui/GoldDivider'

const ROLES = ['Quantitative Engineer', 'Full-Stack Builder', 'Founder']

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex(i => (i + 1) % ROLES.length)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-[100svh] px-6 text-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 50% 40%, rgba(200,169,110,0.05) 0%, transparent 70%), var(--bg-0)',
      }}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative flex flex-col items-center gap-5 z-10"
      >
        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-[0.4em]"
        >
          Portfolio
        </motion.p>

        {/* Name */}
        <h1
          className="font-display font-extrabold tracking-tight text-[var(--text-primary)] leading-none"
          style={{ fontSize: 'clamp(52px, 9vw, 128px)' }}
        >
          ILIA DUDA
        </h1>

        {/* Animated role */}
        <div className="h-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="font-mono text-xs tracking-[0.3em] text-[var(--text-gold)] uppercase"
            >
              {ROLES[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <GoldDivider className="w-20 my-1" />

        {/* Tagline */}
        <p className="max-w-md font-sans font-light text-base text-[var(--text-secondary)] leading-relaxed">
          Building at the intersection of quantitative finance and modern software.
        </p>

        {/* CTAs */}
        <div className="flex gap-4 mt-3">
          <a
            href="#projects"
            className="px-7 py-2.5 border border-[var(--gold)] text-[var(--text-gold)] text-sm font-sans font-medium rounded-sm transition-all duration-200 hover:bg-[var(--gold-faint)] hover:shadow-[0_0_20px_var(--gold-faint)]"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-7 py-2.5 border border-[var(--border-default)] text-[var(--text-secondary)] text-sm font-sans font-medium rounded-sm transition-all duration-200 hover:border-[var(--border-highlight)] hover:text-[var(--text-primary)]"
          >
            Get in Touch
          </a>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <ChevronDown size={18} className="text-[var(--text-muted)]" />
      </motion.div>
    </section>
  )
}
```

- [ ] **Step 2: Add Hero to page.tsx**

```tsx
import { Hero } from '@/components/sections/Hero'
import { Footer } from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Footer />
    </main>
  )
}
```

- [ ] **Step 3: Verify in browser**

Run `npm run dev`. Open http://localhost:3000. Confirm: large ILIA DUDA text, role cycling (check after 3s), gold divider, two CTA buttons, chevron bouncing at bottom.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Hero.tsx src/app/page.tsx
git commit -m "feat: Hero section with animated role cycling and CTA"
```

---

## Task 8: About section

**Files:**
- Create: `src/components/sections/About.tsx`

- [ ] **Step 1: Create About.tsx**

```tsx
'use client'
import { motion } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { GoldDivider } from '@/components/ui/GoldDivider'

const STATS = [
  { target: 2, suffix: '+', label: 'Years Building' },
  { target: 20, suffix: '+', label: 'Instruments Covered' },
  { target: 3, suffix: '', label: 'Companies Built' },
  { target: 50, suffix: 'K+', label: 'Lines of Code' },
]

const BULLETS = [
  'Sole engineer at Glacier Capital Systems — built the full Python quant research stack from scratch, covering 20+ instruments.',
  'Founded CloseBooks, an AI-powered accounting automation platform (Next.js, Supabase, Claude API) in active partnership conversations with Boston-area CPA firms.',
  'Co-founded Monito (Young Enterprise UK) — won UK National Company of the Year, advanced to European Finals.',
]

export function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.p variants={itemVariants} className="font-mono text-[10px] text-[var(--text-muted)] tracking-[0.25em] mb-4 uppercase">
            01 — About
          </motion.p>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-14">
            Background
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16 items-start">
          {/* Left: bio */}
          <SectionReveal className="space-y-6">
            <motion.p variants={itemVariants} className="font-sans text-base text-[var(--text-secondary)] leading-relaxed">
              I'm a Mathematics and Business Administration student at Northeastern University (Class of 2028)
              focused on quantitative finance and full-stack engineering. I build production software that sits
              at the intersection of complex financial systems and modern web infrastructure.
            </motion.p>
            <motion.div variants={itemVariants}>
              <GoldDivider />
            </motion.div>
            <ul className="space-y-4">
              {BULLETS.map((bullet, i) => (
                <motion.li
                  key={i}
                  variants={itemVariants}
                  className="flex gap-3 text-sm text-[var(--text-secondary)] font-sans leading-relaxed"
                >
                  <span className="text-[var(--gold)] mt-0.5 shrink-0 text-xs">▸</span>
                  {bullet}
                </motion.li>
              ))}
            </ul>
          </SectionReveal>

          {/* Right: stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <SectionReveal key={i}>
                <motion.div
                  variants={itemVariants}
                  className="p-6 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm hover:border-[var(--border-default)] transition-colors duration-200"
                >
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} label={stat.label} />
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to page.tsx**

```tsx
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Footer } from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Footer />
    </main>
  )
}
```

- [ ] **Step 3: Verify in browser**

Scroll down past Hero. Confirm: two-column layout, bio on left, 4 stat cards on right with number counting animation on scroll entry.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/About.tsx src/app/page.tsx
git commit -m "feat: About section with animated stat counters"
```

---

## Task 9: Experience section

**Files:**
- Create: `src/components/sections/Experience.tsx`

- [ ] **Step 1: Create Experience.tsx**

```tsx
'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'

const EXPERIENCE = [
  {
    company: 'Glacier Capital Systems',
    role: 'Quantitative Software Engineer',
    period: 'Jan 2026 – Present',
    location: 'Remote',
    bullets: [
      'Sole engineer for a proprietary options trading firm; built the full Python research stack — market scanner, multi-factor scoring engine, vol surface model, regime detector, and news sentiment parser covering 20+ instruments.',
      'Designed a two-component options strategy engine: short-dated premium collection (0–10 DTE, ~10% OTM) and longer-dated directional positions (20–90 DTE, delta 0.30–0.60); enforced hard risk gates at the position-sizer level.',
      'Replaced a brittle cron + email pipeline with a real-time trade-alert dashboard (Next.js 15, Supabase Realtime, Python worker on Fly.io) scanning candidates every 5 minutes during market hours.',
    ],
  },
  {
    company: 'CloseBooks',
    role: 'Founder & Full-Stack Engineer',
    period: '2024 – Present',
    location: 'Boston, MA',
    bullets: [
      'Founded and built an AI-powered month-end close automation platform for CPA and bookkeeping firms; deployed multi-tenant Next.js 14 / Supabase app on Vercel with Stripe-billed three-tier subscription pricing.',
      'Engineered an LLM transaction categorization pipeline (Anthropic Claude API) that auto-maps bank statement line items to a client chart of accounts, reducing manual reconciliation to flagged exceptions only.',
      'Running ICP-targeted outreach to Boston-area CPA firms; in active partnership conversations with a practicing bookkeeping firm in Canton, MA.',
    ],
  },
  {
    company: 'BCS Bank, Investment Banking Division',
    role: 'Investment Banking Analyst Intern',
    period: 'Jul 2023 – Aug 2023',
    location: 'Moscow, Russia',
    bullets: [
      'Covered Russian energy (Lukoil, Novatek, Tatneft), metals (Severstal, Mechel), and banking sectors; built DCF, comparable company, and sensitivity models supporting client-facing equity research.',
      'Wrote daily market briefings on OFZ bond movements, oil and gas equity flows, and MOEX index activity, translating macro signals into desk-relevant takeaways.',
    ],
  },
  {
    company: 'Monito / Young Enterprise UK',
    role: 'Co-Founder & Financial Director',
    period: 'Sep 2022 – Sep 2023',
    location: 'Bromsgrove, UK',
    bullets: [
      'Co-founded a Young Enterprise student venture; team won UK National Company of the Year and advanced to the European Finals — the top program-wide outcome in Young Enterprise UK history.',
      'Led the finance function (budgeting, pricing strategy, P&L) and coordinated a five-person team through regional and national competition rounds.',
    ],
  },
]

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 15%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="py-28 px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.p variants={itemVariants} className="font-mono text-[10px] text-[var(--text-muted)] tracking-[0.25em] mb-4 uppercase">
            02 — Experience
          </motion.p>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-16">
            Work History
          </motion.h2>
        </SectionReveal>

        <div ref={containerRef} className="relative">
          {/* Timeline track — desktop only */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-[var(--border-subtle)] hidden md:block overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[var(--gold)] to-[var(--gold-muted)] origin-top"
              style={{ scaleY: lineScaleY, height: '100%' }}
            />
          </div>

          <div className="space-y-12 md:pl-10">
            {EXPERIENCE.map((exp, i) => (
              <SectionReveal key={i}>
                <motion.div variants={itemVariants} className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[2.875rem] top-2 w-2 h-2 rounded-full border border-[var(--gold)] bg-[var(--bg-0)] hidden md:block group-hover:bg-[var(--gold)] transition-colors duration-300" />

                  <div className="p-7 rounded-sm border border-transparent group-hover:border-[var(--border-subtle)] group-hover:bg-[var(--bg-2)] transition-all duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                      <div>
                        <h3 className="font-display font-semibold text-xl text-[var(--text-primary)]">
                          {exp.company}
                        </h3>
                        <p className="text-sm text-[var(--text-gold)] font-sans mt-1">{exp.role}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-mono text-[11px] text-[var(--text-muted)] block">{exp.period}</span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)] block mt-0.5">{exp.location}</span>
                      </div>
                    </div>
                    <ul className="space-y-2.5">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex gap-3 text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                          <span className="text-[var(--border-highlight)] mt-1.5 shrink-0">—</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to page.tsx**

Add `<Experience />` after `<About />`.

- [ ] **Step 3: Verify in browser**

Scroll through Experience. Confirm: gold timeline line draws down as you scroll, dot turns gold on hover, card bg reveals on hover, content enters with stagger.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Experience.tsx src/app/page.tsx
git commit -m "feat: Experience section with scroll-driven timeline"
```

---

## Task 10: Projects section

**Files:**
- Create: `src/components/sections/Projects.tsx`

- [ ] **Step 1: Create Projects.tsx**

```tsx
'use client'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { Tag } from '@/components/ui/Tag'

const PROJECTS = [
  {
    name: 'CloseBooks',
    description:
      'AI-powered month-end close automation platform for CPA and bookkeeping firms. LLM-based transaction categorization pipeline (Claude API) maps bank statement line items to chart of accounts, reducing manual reconciliation to flagged exceptions.',
    tags: ['TypeScript', 'Next.js', 'Supabase', 'Claude API', 'Stripe'],
    link: null,
    github: null,
    status: 'Live · Boston, MA',
  },
  {
    name: 'Glacier Capital Dashboard',
    description:
      'Real-time options trade-alert dashboard that rescans 20+ instruments every 5 minutes during market hours, pushing diff-based events via Supabase Realtime to the principal across devices. Replaces a brittle cron + email pipeline.',
    tags: ['Python', 'Next.js 15', 'Supabase', 'Options', 'Fly.io'],
    link: null,
    github: null,
    status: 'Production · Remote',
  },
  {
    name: 'Quant Research Stack',
    description:
      'Full Python options research stack: market scanner, multi-factor scoring engine, options chain analyzer, volatility surface model, regime detector, and news sentiment parser. All strategy parameters externalized to YAML for analyst tuning.',
    tags: ['Python', 'Black-Scholes', 'Pandas', 'NumPy', 'YAML'],
    link: null,
    github: 'github.com/dudailia',
    status: 'Active · Glacier Capital',
  },
  {
    name: 'Monito',
    description:
      'Young Enterprise UK student venture. Won UK National Company of the Year and advanced to European Finals — the top program-wide outcome in Young Enterprise UK history. Led finance function: budgeting, pricing, P&L.',
    tags: ['Entrepreneurship', 'Finance', 'Strategy', 'Leadership'],
    link: null,
    github: null,
    status: '2022–2023 · UK',
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.p variants={itemVariants} className="font-mono text-[10px] text-[var(--text-muted)] tracking-[0.25em] mb-4 uppercase">
            03 — Projects
          </motion.p>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-12">
            Selected Work
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => (
            <SectionReveal key={i}>
              <motion.div
                variants={itemVariants}
                className="group relative flex flex-col h-full p-7 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm hover:border-[var(--border-highlight)] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300"
                style={{ borderTop: '2px solid var(--gold-muted)' }}
              >
                <span className="font-mono text-[10px] text-[var(--text-muted)] tracking-widest mb-4 uppercase">
                  {project.status}
                </span>

                <h3 className="font-display font-semibold text-xl text-[var(--text-primary)] mb-3">
                  {project.name}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed flex-1 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map(tag => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                {(project.link || project.github) && (
                  <div className="flex gap-4 pt-3 border-t border-[var(--border-subtle)]">
                    {project.link && (
                      <a
                        href={`https://${project.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-[var(--text-gold)] font-mono hover:underline"
                      >
                        <ExternalLink size={11} /> Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={`https://${project.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] font-mono hover:text-[var(--text-primary)] transition-colors"
                      >
                        <Github size={11} /> GitHub
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add to page.tsx**

Add `<Projects />` after `<Experience />`.

- [ ] **Step 3: Verify in browser**

Confirm: 2×2 card grid, gold top border on each card, tags render in monospace, hover lifts and shows highlight border.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Projects.tsx src/app/page.tsx
git commit -m "feat: Projects section with card grid"
```

---

## Task 11: Skills + Education sections

**Files:**
- Create: `src/components/sections/Skills.tsx`
- Create: `src/components/sections/Education.tsx`

- [ ] **Step 1: Create Skills.tsx**

```tsx
'use client'
import { motion } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'

const SKILL_GROUPS = [
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    category: 'Quant & ML',
    items: ['Black-Scholes', 'Greeks', 'Vol Surface', 'Fama-French', 'CAPM', 'PyTorch', 'NLP', 'LLM Pipelines'],
  },
  {
    category: 'Web & Infra',
    items: ['Next.js 15', 'React', 'Supabase', 'Vercel', 'Fly.io', 'Git'],
  },
  {
    category: 'Finance',
    items: ['DCF Modeling', 'Comp Analysis', 'Options Strategy', 'Portfolio Construction'],
  },
  {
    category: 'Mathematics',
    items: ['PDEs', 'Stochastic Processes', 'Linear Algebra', 'Mathematical Statistics'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-28 px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.p variants={itemVariants} className="font-mono text-[10px] text-[var(--text-muted)] tracking-[0.25em] mb-4 uppercase">
            04 — Skills
          </motion.p>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-14">
            Expertise
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          {SKILL_GROUPS.map((group, i) => (
            <SectionReveal key={i}>
              <motion.div variants={itemVariants}>
                <p className="font-mono text-[10px] text-[var(--text-gold)] tracking-[0.2em] mb-5 uppercase">
                  {group.category}
                </p>
                <ul className="space-y-2.5">
                  {group.items.map(item => (
                    <li key={item} className="text-sm text-[var(--text-secondary)] font-sans leading-snug hover:text-[var(--text-primary)] transition-colors duration-150 cursor-default">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create Education.tsx**

```tsx
'use client'
import { motion } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'

const EDUCATION = [
  {
    institution: 'Northeastern University',
    degree: 'B.S. Mathematics and Business Administration',
    period: 'Expected May 2028',
    location: 'Boston, MA',
    details:
      'Probability & Statistical Theory · PDEs · Linear Algebra · Stochastic Processes · Mathematical Statistics · Investments · Corporate Finance · Blockchain Applications in Finance',
  },
  {
    institution: 'Young Enterprise UK',
    degree: 'National Company of the Year',
    period: '2022 – 2023',
    location: 'Bromsgrove, UK',
    details:
      'Led finance function for Monito. UK National Company of the Year — advanced to European Finals, the top program-wide outcome in Young Enterprise UK.',
  },
]

export function Education() {
  return (
    <section id="education" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.p variants={itemVariants} className="font-mono text-[10px] text-[var(--text-muted)] tracking-[0.25em] mb-4 uppercase">
            05 — Education
          </motion.p>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-12">
            Education
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION.map((edu, i) => (
            <SectionReveal key={i}>
              <motion.div
                variants={itemVariants}
                className="p-7 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm hover:border-[var(--border-default)] transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-display font-semibold text-lg text-[var(--text-primary)]">
                    {edu.institution}
                  </h3>
                  <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0 mt-1">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-gold)] font-sans mb-1">{edu.degree}</p>
                <p className="font-mono text-[10px] text-[var(--text-muted)] mb-5">{edu.location}</p>
                <p className="text-xs text-[var(--text-muted)] font-sans leading-relaxed">{edu.details}</p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Add both to page.tsx**

Add `<Skills />` after `<Projects />`, `<Education />` after `<Skills />`.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Skills.tsx src/components/sections/Education.tsx src/app/page.tsx
git commit -m "feat: Skills and Education sections"
```

---

## Task 12: Contact + Footer, final page assembly

**Files:**
- Create: `src/components/sections/Contact.tsx`
- Modify: `src/app/page.tsx` (final assembly)

- [ ] **Step 1: Create Contact.tsx**

```tsx
'use client'
import { motion } from 'framer-motion'
import { Linkedin, Github } from 'lucide-react'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { GoldDivider } from '@/components/ui/GoldDivider'

export function Contact() {
  return (
    <section id="contact" className="py-28 px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-lg text-center">
        <SectionReveal>
          <motion.p variants={itemVariants} className="font-mono text-[10px] text-[var(--text-muted)] tracking-[0.25em] mb-4 uppercase">
            06 — Contact
          </motion.p>

          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-4">
            Let's Work Together
          </motion.h2>

          <motion.div variants={itemVariants}>
            <GoldDivider className="my-7" />
          </motion.div>

          <motion.p variants={itemVariants} className="text-sm text-[var(--text-secondary)] font-sans mb-8 leading-relaxed">
            Available for internships and co-ops starting May 2026.<br />
            Open to quant finance, fintech, and full-stack engineering roles.
          </motion.p>

          <motion.a
            variants={itemVariants}
            href="mailto:duda.i@northeastern.edu"
            className="block text-lg font-display font-semibold text-[var(--text-secondary)] hover:text-[var(--text-gold)] transition-colors duration-200 mb-10 tracking-wide"
          >
            duda.i@northeastern.edu
          </motion.a>

          <motion.div variants={itemVariants} className="flex justify-center gap-8">
            <a
              href="https://linkedin.com/in/ilia-duda"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-sans transition-colors duration-200"
            >
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a
              href="https://github.com/dudailia"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-sans transition-colors duration-200"
            >
              <Github size={15} />
              GitHub
            </a>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Write final page.tsx**

```tsx
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Experience } from '@/components/sections/Experience'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { Education } from '@/components/sections/Education'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
```

- [ ] **Step 3: Full end-to-end browser check**

Run `npm run dev`. Scroll through the entire page:
- Ticker at top scrolling continuously
- Nav sticks, active section highlights in gold
- Hero: name, roles cycle, chevron bounces
- About: bio + counters animate on entry
- Experience: timeline line draws, dots pulse, cards reveal
- Projects: cards lift on hover, tags render
- Skills: groups stagger in
- Education: cards enter
- Contact: email turns gold on hover, social links present
- Footer: single line at bottom

Fix any visual regressions before committing.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Contact.tsx src/app/page.tsx
git commit -m "feat: Contact section and complete page assembly"
```

---

## Task 13: Polish — TypeScript strict check + build verification

**Files:** No new files. Fix any type errors surfaced by strict mode.

- [ ] **Step 1: Run TypeScript strict check**

```bash
npx tsc --noEmit
```

Fix any errors. Common issues:
- `useRef<HTMLDivElement>(null)` — ensure ref types match element
- `motion.div` variants need `as const` on ease arrays (already included in SectionReveal)
- `AnimatePresence` needs `mode="wait"` (already included in Hero)

- [ ] **Step 2: Production build**

```bash
npm run build
```

Expected: successful build with no errors. If any import errors, fix them.

- [ ] **Step 3: Test production build locally**

```bash
npm start
```

Open http://localhost:3000. Full scroll-through again. Confirm no hydration errors in console.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: production build verified, portfolio complete"
```

---

## Spec Coverage Check

| Spec requirement | Covered in task |
|---|---|
| MarketTicker fixed top, z-50, 32px height | Task 6 |
| 8 symbols, ±0.2% drift, 3s interval | Task 6 |
| Hover pauses ticker | Task 6 (hover:[animation-play-state:paused]) |
| Navigation sticky top:32px | Task 6 |
| Active section gold underline | Task 6 (useActiveSection hook) |
| Mobile hamburger | Task 6 |
| Hero 100svh, Syne 800, clamp font | Task 7 |
| Role cycling AnimatePresence | Task 7 |
| Radial gradient bg | Task 7 |
| Two CTAs | Task 7 |
| Bouncing chevron | Task 7 |
| About 01 label, two-column | Task 8 |
| 4 animated counters | Task 8 (AnimatedCounter + useCountUp) |
| Experience 02 label, SVG line | Task 9 (useScroll + scaleY) |
| 4 experience entries | Task 9 |
| Hover bg-2 card reveal | Task 9 |
| Projects 03 label, 2×2 grid | Task 10 |
| Gold top border on cards | Task 10 (borderTop inline style) |
| Tag chips, JetBrains Mono | Task 5 (Tag component) |
| Hover lift + glow | Task 10 |
| Skills 04 label, 5 groups | Task 11 |
| Terminal-style list, no fill bars | Task 11 |
| Education 05 label, two cards | Task 11 |
| Contact 06 label, centered | Task 12 |
| Email gold on hover | Task 12 |
| LinkedIn + GitHub social links | Task 12 |
| Footer single line, JetBrains Mono | Task 6 |
| CSS variables design system | Task 2 |
| Syne/DM Sans/JetBrains Mono fonts | Task 3 |
| staggerChildren 0.08s, fadeInUp | Task 5 (SectionReveal) |
| TypeScript strict, no errors | Task 13 |
| Production build passes | Task 13 |
