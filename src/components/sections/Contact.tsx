'use client'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { GoldDivider } from '@/components/ui/GoldDivider'

export function Contact() {
  return (
    <section id="contact" className="py-28 px-6 bg-[var(--bg-1)]">
      <div className="mx-auto max-w-lg text-center">
        <SectionReveal>
          <motion.p variants={itemVariants} className="font-mono text-[10px] text-[var(--text-muted)] tracking-[0.25em] mb-4 uppercase">
            06 — Contact
          </motion.p>

          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-4">
            Let&apos;s Work Together
          </motion.h2>

          <motion.div variants={itemVariants}>
            <GoldDivider className="my-7" />
          </motion.div>

          <motion.p variants={itemVariants} className="text-sm text-[var(--text-secondary)] font-sans mb-8 leading-relaxed">
            Available for internships and co-ops starting May 2026.<br />
            Open to quant finance, fintech, and full-stack engineering roles.
          </motion.p>

          <motion.a
            variants={itemVariants}
            href="mailto:duda.i@northeastern.edu"
            className="block text-lg font-display font-semibold text-[var(--text-secondary)] hover:text-[var(--text-gold)] transition-colors duration-200 mb-10 tracking-wide"
          >
            duda.i@northeastern.edu
          </motion.a>

          <motion.div variants={itemVariants} className="flex justify-center gap-8">
            <a
              href="https://linkedin.com/in/ilia-duda"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-sans transition-colors duration-200"
            >
              <ExternalLink size={14} />
              LinkedIn
            </a>
            <a
              href="https://github.com/dudailia"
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
