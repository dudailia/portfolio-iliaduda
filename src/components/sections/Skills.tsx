'use client'
import { motion } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { skills } from '@/lib/data'

export function Skills() {
  const categories = Object.entries(skills)

  return (
    <section id="skills" className="py-28 px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="04" label="Skills" />
          </motion.div>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-14">
            Expertise
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {categories.map(([category, items], i) => (
            <SectionReveal key={category}>
              <motion.div variants={itemVariants}>
                <p className="font-mono text-[10px] text-[var(--text-gold)] tracking-[0.2em] mb-5 uppercase">
                  {category}
                </p>
                <ul className="space-y-2.5">
                  {items.map(item => (
                    <li
                      key={item}
                      className="text-sm text-[var(--text-secondary)] font-sans leading-snug hover:text-[var(--text-primary)] transition-colors duration-150 cursor-default"
                    >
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
