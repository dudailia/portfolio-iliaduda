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
          {/* Timeline track */}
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
