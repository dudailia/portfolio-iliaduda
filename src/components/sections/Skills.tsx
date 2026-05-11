'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { skills } from '@/lib/data'

interface SkillCategoryProps {
  category: string
  items: string[]
  categoryIndex: number
}

function SkillCategory({ category, items, categoryIndex }: SkillCategoryProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <AnimateIn delay={categoryIndex * 0.08}>
      <div className="p-6 border border-[var(--border-subtle)] bg-[var(--bg-0)] rounded-sm h-full">
        <p className="font-display font-semibold text-[14px] text-[var(--text-gold)] tracking-wider uppercase mb-5">
          {category}
        </p>
        <div ref={ref} className="flex flex-wrap gap-2">
          {items.map((item, tagIndex) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{
                duration: 0.25,
                delay: tagIndex * 0.02,
                ease: 'easeOut',
              }}
              className="px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] border border-[var(--border-default)] bg-[var(--bg-3)] rounded cursor-default transition-colors duration-150 hover:border-[var(--gold)] hover:text-[var(--text-gold)]"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </div>
    </AnimateIn>
  )
}

export function Skills() {
  const categories = Object.entries(skills)

  return (
    <section id="skills" role="region" aria-labelledby="heading-skills" className="py-16 md:py-28 px-5 md:px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="04" label="Skills" />
          </motion.div>
          <motion.h2 id="heading-skills" variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-14">
            Expertise
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(([category, items], i) => (
            <SkillCategory key={category} category={category} items={items} categoryIndex={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
