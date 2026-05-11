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
