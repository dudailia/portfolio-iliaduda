'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AnimateIn } from '@/components/ui/AnimateIn'

const BIO = [
  "I'm a second-year Mathematics and Business Administration student at Northeastern University, targeting roles at the intersection of quantitative finance and AI. I think carefully about markets and build the tools to act on that thinking.",
  "My work spans both sides of the desk. I spent the summer of 2023 writing daily market briefings at BCS Bank's investment banking division — OFZ bonds, MOEX equity flows, Bank of Russia policy. Today I'm sole engineer at Glacier Capital Systems, where I built a live options trading infrastructure stack from scratch. In July I join State Street Global Advisors as an investment management co-op supporting the Chief Investment Strategist.",
  "Outside of markets, I founded CloseBooks — an AI-powered bookkeeping automation platform for CPA firms built on the Anthropic Claude API. I believe the next decade of finance will be built by people who can do both: understand the math and ship the code.",
]

export function About() {
  return (
    <section id="about" role="region" aria-labelledby="heading-about" className="py-16 md:py-28 px-5 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="01" label="About" />
          </motion.div>
          <motion.h2 id="heading-about" variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-14">
            Background
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 md:gap-14 items-start">
          {/* Left: photo + info card */}
          <AnimateIn direction="left">
            <div className="flex flex-col gap-4 mx-auto max-w-[240px] md:max-w-none md:mx-0">
              {/* Photo container */}
              <div
                className="relative w-full overflow-hidden"
                style={{
                  borderRadius: '6px',
                  border: '1px solid rgba(200,169,110,0.3)',
                  backgroundColor: '#111116',
                  aspectRatio: '4/5',
                }}
              >
                <Image
                  src="/headshot.jpg"
                  alt="Ilia Duda — Quantitative Finance Engineer"
                  fill
                  className="object-cover object-top"
                  style={{
                    mixBlendMode: 'multiply',
                    filter: 'contrast(1.05)',
                  }}
                  onError={(e) => {
                    // Hide broken image — placeholder not yet uploaded
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
                {/* Placeholder when no image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-bold text-5xl text-[var(--border-highlight)]">ID</span>
                </div>
              </div>

              {/* Info card */}
              <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest">Location</span>
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">Boston, MA</span>
                </div>
                <div className="h-px bg-[var(--border-subtle)]" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest">Email</span>
                  <a
                    href="mailto:duda.i@northeastern.edu"
                    className="font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-gold)] transition-colors"
                  >
                    duda.i@neu.edu
                  </a>
                </div>
              </div>
            </div>
          </AnimateIn>

          {/* Right: bio paragraphs */}
          <div className="space-y-6">
            {BIO.map((para, i) => (
              <AnimateIn key={i} delay={i * 0.12}>
                <p className="font-sans text-base text-[var(--text-secondary)] leading-relaxed">
                  {para}
                </p>
              </AnimateIn>
            ))}

            {/* Mini stats row */}
            <AnimateIn delay={0.4}>
              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[var(--border-subtle)]">
                {[
                  "Northeastern University '28",
                  'Boston, MA',
                  'English & Russian',
                ].map((item, i) => (
                  <span key={i} className="font-mono text-[11px] text-[var(--text-muted)]">
                    {item}
                  </span>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  )
}
