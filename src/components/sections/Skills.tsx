'use client'
import { motion } from 'framer-motion'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AnimateIn } from '@/components/ui/AnimateIn'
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(([category, items], i) => (
            <AnimateIn key={category} delay={i * 0.08}>
              <div className="p-6 border border-[var(--border-subtle)] bg-[var(--bg-0)] rounded-sm h-full">
                <p className="font-display font-semibold text-[14px] text-[var(--text-gold)] tracking-wider uppercase mb-5">
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map(item => (
                    <span
                      key={item}
                      className="px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] border border-[var(--border-default)] bg-[var(--bg-3)] rounded cursor-default transition-all duration-150 hover:border-[var(--gold)] hover:text-[var(--text-gold)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
