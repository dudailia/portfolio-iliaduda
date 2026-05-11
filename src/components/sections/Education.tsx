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
