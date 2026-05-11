'use client'
import { motion } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { education, certifications } from '@/lib/data'

export function Education() {
  return (
    <section id="education" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="05" label="Education" />
          </motion.div>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-12">
            Education
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {education.map((edu) => (
            <SectionReveal key={edu.institution}>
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
                <p className="font-mono text-[10px] text-[var(--text-muted)] mb-5">{edu.location}{edu.note ? ` · ${edu.note}` : ''}</p>
                {edu.courses.length > 0 && (
                  <p className="text-xs text-[var(--text-muted)] font-sans leading-relaxed">
                    {edu.courses.join(' · ')}
                  </p>
                )}
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* Certifications */}
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <p className="font-mono text-[10px] text-[var(--text-gold)] tracking-[0.2em] mb-5 uppercase">
              Certifications
            </p>
            <div className="flex flex-wrap gap-3">
              {certifications.map(cert => (
                <div
                  key={cert.name}
                  className="px-4 py-2.5 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm"
                >
                  <p className="text-sm text-[var(--text-secondary)] font-sans">{cert.name}</p>
                  <p className="font-mono text-[10px] text-[var(--text-muted)] mt-0.5">{cert.year}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  )
}
