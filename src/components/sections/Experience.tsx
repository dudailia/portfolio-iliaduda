'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Tag } from '@/components/ui/Tag'
import { experience } from '@/lib/data'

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
          <motion.div variants={itemVariants}>
            <SectionLabel index="02" label="Experience" />
          </motion.div>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-16">
            Work History
          </motion.h2>
        </SectionReveal>

        <div ref={containerRef} className="relative">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-[var(--border-subtle)] hidden md:block overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[var(--gold)] to-[var(--gold-muted)] origin-top"
              style={{ scaleY: lineScaleY, height: '100%' }}
            />
          </div>

          <div className="space-y-10 md:pl-10">
            {experience.map((exp) => (
              <SectionReveal key={exp.id}>
                <motion.div variants={itemVariants} className="relative group">
                  <div className="absolute -left-[2.875rem] top-2 w-2 h-2 rounded-full border border-[var(--gold)] bg-[var(--bg-0)] hidden md:block group-hover:bg-[var(--gold)] transition-colors duration-300" />

                  <div className={`p-7 rounded-sm border transition-all duration-300 ${
                    exp.current
                      ? 'border-[var(--border-subtle)] bg-[var(--bg-0)]'
                      : 'border-transparent group-hover:border-[var(--border-subtle)] group-hover:bg-[var(--bg-2)]'
                  }`}>
                    {/* Incoming badge for State Street */}
                    {exp.id === 'state-street' && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 mb-4 border border-[var(--gold-muted)] bg-[var(--gold-faint)] rounded-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-pulse" />
                        <span className="font-mono text-[10px] text-[var(--text-gold)] tracking-widest uppercase">Incoming · July 2026</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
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

                    <ul className="space-y-2.5 mb-5">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex gap-3 text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                          <span className="text-[var(--border-highlight)] mt-1.5 shrink-0">—</span>
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map(tag => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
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
