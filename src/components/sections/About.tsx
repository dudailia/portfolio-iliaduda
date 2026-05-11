'use client'
import { motion } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { GoldDivider } from '@/components/ui/GoldDivider'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { personal } from '@/lib/data'

const STATS = [
  { target: 2, suffix: '+', label: 'Years Building' },
  { target: 20, suffix: '+', label: 'Instruments Covered' },
  { target: 3, suffix: '', label: 'Companies Built' },
  { target: 50, suffix: 'K+', label: 'Lines of Code' },
]

const BULLETS = [
  'Incoming Investment Management Co-op at State Street Global Advisors ($4.4T AUM), supporting the Chief Investment Strategist team — July 2026.',
  'Sole engineer at Glacier Capital Systems — built the full Python quant research stack from scratch, covering 20+ instruments.',
  'Founded CloseBooks, an AI-powered accounting automation platform; in active partnership conversations with Boston-area CPA firms.',
]

export function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="01" label="About" />
          </motion.div>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-14">
            Background
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16 items-start">
          <SectionReveal className="space-y-6">
            <motion.p variants={itemVariants} className="font-sans text-base text-[var(--text-secondary)] leading-relaxed">
              I'm a Mathematics and Business Administration student at Northeastern University (Class of 2028)
              focused on quantitative finance and AI engineering. I build production software at the intersection
              of complex financial systems and modern software infrastructure.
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
            <motion.p variants={itemVariants} className="font-mono text-[10px] text-[var(--text-muted)] tracking-widest uppercase pt-2">
              {personal.seeking}
            </motion.p>
          </SectionReveal>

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
