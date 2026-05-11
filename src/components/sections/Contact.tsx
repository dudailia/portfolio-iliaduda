'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { personal } from '@/lib/data'

const CONTACT_ROWS = [
  { label: 'Email', value: personal.email, href: `mailto:${personal.email}`, icon: '✉' },
  { label: 'LinkedIn', value: 'linkedin.com/in/ilia-duda', href: personal.linkedin, icon: '↗' },
  { label: 'GitHub', value: 'github.com/dudailia', href: personal.github, icon: '↗' },
]

export function Contact() {
  return (
    <section id="contact" role="region" aria-labelledby="heading-contact" className="py-16 md:py-28 px-5 md:px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-3xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="06" label="Contact" />
          </motion.div>
        </SectionReveal>

        <AnimateIn>
          <h2
            id="heading-contact"
            className="font-display font-extrabold text-[var(--text-primary)] mb-6 leading-tight"
            style={{ fontSize: 'clamp(28px, 5vw, 56px)' }}
          >
            Let&apos;s work together.
          </h2>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <p className="font-sans text-base text-[var(--text-secondary)] leading-relaxed mb-14 max-w-lg">
            I&apos;m actively seeking investment management and quantitative finance co-op roles for July–December 2026.
            Reach out directly.
          </p>
        </AnimateIn>

        <div className="space-y-2">
          {CONTACT_ROWS.map((row, i) => (
            <AnimateIn key={row.label} delay={i * 0.08}>
              <a
                href={row.href}
                target={row.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group relative overflow-hidden flex items-center justify-between p-5 border border-[var(--border-subtle)] rounded-sm transition-all duration-200 hover:bg-[var(--bg-2)] hover:border-[var(--border-highlight)]"
              >
                <div className="flex items-center gap-5">
                  <span className="font-mono text-[var(--text-muted)] text-lg w-6 text-center">{row.icon}</span>
                  <div>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest mb-0.5">
                      {row.label}
                    </p>
                    <p className="font-sans text-[14px] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                      {row.value}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  className="text-[var(--text-muted)] group-hover:text-[var(--text-gold)] group-hover:translate-x-1 transition-all duration-200"
                />
                {/* Animated underline */}
                <span
                  className="absolute bottom-0 left-0 right-0 h-px bg-[var(--gold)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                />
              </a>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
