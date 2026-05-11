'use client'
import { motion } from 'framer-motion'
import { ExternalLink, Code2 } from 'lucide-react'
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
                        <Code2 size={11} /> GitHub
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
