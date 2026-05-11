'use client'
import { motion } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { education, certifications } from '@/lib/data'

export function Education() {
  return (
    <section id="education" role="region" aria-labelledby="heading-education" className="py-16 md:py-28 px-5 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="05" label="Education" />
          </motion.div>
          <motion.h2 id="heading-education" variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-12">
            Education
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12">
          {/* Left: degrees */}
          <div className="space-y-5">
            {education.map((edu, i) => (
              <AnimateIn key={edu.institution} delay={i * 0.1} direction="left">
                <div className="p-6 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm hover:border-[var(--border-default)] transition-colors duration-200">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-display font-semibold text-[16px] text-[var(--text-primary)] leading-snug">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-[10px] text-[var(--text-muted)] shrink-0 mt-1">
                      {edu.period}
                    </span>
                  </div>
                  <p className="font-sans text-[14px] text-[var(--text-gold)] mb-1">{edu.degree}</p>
                  <p className="font-mono text-[10px] text-[var(--text-muted)] mb-4">
                    {edu.location}{edu.note ? ` · ${edu.note}` : ''}
                  </p>
                  {edu.courses.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {edu.courses.map(course => (
                        <span
                          key={course}
                          className="px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] border border-[var(--border-subtle)] bg-[var(--bg-3)] rounded"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>

          {/* Right: certifications */}
          <AnimateIn delay={0.15}>
            <div>
              <p className="font-mono text-[10px] text-[var(--text-gold)] tracking-[0.2em] mb-6 uppercase">
                Certifications
              </p>
              <div className="space-y-3">
                {certifications.map(cert => (
                  <div
                    key={cert.name}
                    className="flex items-start gap-3 p-4 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm"
                  >
                    {/* Gold checkmark */}
                    <span className="font-mono text-[var(--text-gold)] text-sm mt-0.5 shrink-0">✓</span>
                    <div>
                      <p className="font-sans text-[14px] text-[var(--text-secondary)]">{cert.name}</p>
                      <p className="font-mono text-[10px] text-[var(--text-muted)] mt-0.5">{cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
