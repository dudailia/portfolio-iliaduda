'use client'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GoldDivider } from '@/components/ui/GoldDivider'
import { personal } from '@/lib/data'

export function Contact() {
  return (
    <section id="contact" className="py-28 px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-lg text-center">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="06" label="Contact" className="justify-center" />
          </motion.div>

          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-4">
            Let&apos;s Work Together
          </motion.h2>

          <motion.div variants={itemVariants}>
            <GoldDivider className="my-7" />
          </motion.div>

          <motion.p variants={itemVariants} className="text-sm text-[var(--text-secondary)] font-sans mb-8 leading-relaxed">
            {personal.seeking}.<br />
            Open to quant finance, fintech, and full-stack engineering roles.
          </motion.p>

          <motion.a
            variants={itemVariants}
            href={`mailto:${personal.email}`}
            className="block text-lg font-display font-semibold text-[var(--text-secondary)] hover:text-[var(--text-gold)] transition-colors duration-200 mb-10 tracking-wide"
          >
            {personal.email}
          </motion.a>

          <motion.div variants={itemVariants} className="flex justify-center gap-8">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-sans transition-colors duration-200"
            >
              <ExternalLink size={14} />
              LinkedIn
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-sans transition-colors duration-200"
            >
              <ExternalLink size={14} />
              GitHub
            </a>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  )
}
