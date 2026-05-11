'use client'
import { motion } from 'framer-motion'
import { personal } from '@/lib/data'
import { useCountUp } from '@/hooks/useCountUp'

// Page load delays (ms)
const D = { name: 0.5, subtitle: 0.7, tagline: 0.9, buttons: 1.1, stats: 1.3 }

// Stats config — counters start at 1300ms
const STATS = [
  { target: 4,  duration: 1500, suffix: 'T+', label: 'Assets at Target Employer' },
  { target: 20, duration: 1200, suffix: '+',  label: 'Instruments Tracked' },
  { target: 3,  duration: 800,  suffix: '',   label: 'Production Systems Built' },
  { target: 2,  duration: 600,  suffix: '',   label: 'Countries, Real Finance Exp.' },
]

function fade(delay: number) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }
}

export function Hero() {
  const c0 = useCountUp(STATS[0].target, STATS[0].duration, 1300)
  const c1 = useCountUp(STATS[1].target, STATS[1].duration, 1300)
  const c2 = useCountUp(STATS[2].target, STATS[2].duration, 1300)
  const c3 = useCountUp(STATS[3].target, STATS[3].duration, 1300)
  const counters = [c0, c1, c2, c3]

  return (
    <section
      id="hero"
      role="region"
      aria-label="Introduction"
      className="relative flex flex-col justify-between min-h-[100svh] px-5 md:px-6 overflow-hidden"
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(238,234,227,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Gold ellipse glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-200px', left: '-200px',
          width: '800px', height: '800px',
          borderRadius: '50%',
          background: 'rgba(200,169,110,0.03)',
          filter: 'blur(120px)',
        }}
      />

      {/* Top: name + CTAs */}
      <div className="relative z-10 flex flex-col items-start justify-center flex-1 max-w-7xl mx-auto w-full pt-16 pb-8">

        {/* Availability badge */}
        <motion.div {...fade(D.name - 0.1)} className="flex items-center gap-2 mb-8 px-3.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-pulse" />
          <span className="font-mono text-[11px] text-[var(--text-secondary)] tracking-widest">
            {personal.seeking}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fade(D.name)}
          className="font-display font-extrabold text-[var(--text-primary)] leading-none mb-5"
          style={{ fontSize: 'clamp(40px, 10vw, 96px)', letterSpacing: '-0.03em' }}
        >
          ILIA DUDA
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...fade(D.subtitle)}
          className="font-mono text-[var(--text-secondary)] mb-6"
          style={{ fontSize: '13px', letterSpacing: '0.1em' }}
        >
          Quantitative Finance&nbsp;&nbsp;·&nbsp;&nbsp;AI Engineering&nbsp;&nbsp;·&nbsp;&nbsp;Boston, MA
        </motion.p>

        {/* Tagline */}
        <motion.p
          {...fade(D.tagline)}
          className="font-sans font-light text-[var(--text-secondary)] leading-relaxed mb-10"
          style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', maxWidth: '520px' }}
        >
          {personal.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div {...fade(D.buttons)} className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
          <a
            href="/resume.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center justify-center px-7 py-3 text-sm font-sans font-medium rounded-sm transition-all duration-200 hover:brightness-110"
            style={{ backgroundColor: 'var(--gold)', color: '#070708' }}
          >
            View Resume
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto text-center px-7 py-3 border border-[var(--gold)] text-[var(--text-gold)] text-sm font-sans font-medium rounded-sm transition-all duration-200 hover:bg-[var(--bg-2)]"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: D.stats }}
        className="relative z-10 max-w-7xl mx-auto w-full border-t border-[var(--border-subtle)] py-10 mb-4"
        role="list"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              role="listitem"
              className={`flex flex-col gap-2 px-6 py-2 ${i < STATS.length - 1 ? 'md:border-r border-[var(--border-subtle)]' : ''}`}
            >
              <div ref={counters[i].ref}>
                <span
                  className="font-display font-extrabold text-[var(--text-gold)] tabular-nums"
                  style={{ fontSize: 'clamp(28px, 4vw, 42px)', lineHeight: 1, letterSpacing: '-0.02em' }}
                >
                  {counters[i].count}{stat.suffix}
                </span>
              </div>
              <span className="font-sans text-xs text-[var(--text-secondary)] leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut', delay: 1.5 }}
      >
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-[var(--text-muted)]" />
        <div className="w-px h-2 bg-[var(--text-muted)]" />
      </motion.div>
    </section>
  )
}
