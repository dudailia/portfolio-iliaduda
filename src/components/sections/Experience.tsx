'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { experience } from '@/lib/data'

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 15%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" role="region" aria-labelledby="heading-experience" className="py-16 md:py-28 px-5 md:px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="02" label="Experience" />
          </motion.div>
          <motion.h2 id="heading-experience" variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-16">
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

          <div className="space-y-6 md:pl-10">
            {experience.map((exp, i) => (
              <AnimateIn key={exp.id} delay={i * 0.15} direction="right">
                <div className="relative group">
                  {/* Timeline dot */}
                  <div className="absolute -left-[2.875rem] top-4 w-2 h-2 rounded-full border border-[var(--gold)] bg-[var(--bg-0)] hidden md:block group-hover:bg-[var(--gold)] transition-colors duration-300" />

                  <div className={`p-4 md:p-7 rounded-sm border transition-all duration-200 ${
                    exp.current && exp.id === 'state-street'
                      ? 'border-[var(--border-default)] bg-[var(--bg-0)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-1)] hover:border-[var(--border-highlight)] hover:bg-[var(--bg-2)]'
                  }`}>

                    {/* Incoming badge */}
                    {exp.id === 'state-street' && (
                      <div className="flex items-center gap-1.5 mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-pulse" />
                        <span className="font-mono text-[10px] text-[var(--green)] tracking-widest uppercase">
                          Incoming · July 2026
                        </span>
                      </div>
                    )}

                    {/* Top row */}
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        {exp.current && exp.id !== 'state-street' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-pulse shrink-0" />
                        )}
                        <h3 className="font-display font-semibold text-[16px] text-[var(--text-primary)]">
                          {exp.company}
                        </h3>
                      </div>
                      <span className="font-mono text-[12px] text-[var(--text-secondary)] shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    {/* Role + location */}
                    <div className="flex flex-wrap items-center gap-4 mb-5">
                      <p
                        className="font-sans text-[14px] text-[var(--text-gold)]"
                        style={{ fontStyle: 'italic' }}
                      >
                        {exp.role}
                      </p>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">{exp.location}</span>
                    </div>

                    {/* Bullets with gold bar */}
                    <ul className="space-y-2.5 mb-5">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex gap-3 text-[14px] text-[var(--text-secondary)] font-sans leading-relaxed">
                          <span
                            className="shrink-0 mt-2"
                            style={{
                              width: '2px',
                              height: '10px',
                              backgroundColor: 'var(--gold-muted)',
                              borderRadius: '1px',
                              display: 'inline-block',
                            }}
                          />
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] border border-[var(--border-subtle)] bg-[var(--bg-3)] rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
