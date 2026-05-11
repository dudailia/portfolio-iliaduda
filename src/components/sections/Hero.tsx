'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { personal } from '@/lib/data'

const ROLES = ['Quantitative Finance', 'AI Engineering', 'Full-Stack Builder']

const STATS = [
  { value: '$4T+', label: 'Assets at Target Employer' },
  { value: '20+',  label: 'Instruments Tracked' },
  { value: '3',    label: 'Production Systems Built' },
  { value: '2',    label: 'Countries, Real Finance Exp.' },
]

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setRoleIndex(i => (i + 1) % ROLES.length), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex flex-col justify-between min-h-[100svh] px-6 overflow-hidden"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(238,234,227,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Blurred gold ellipse bottom-left */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-200px',
          left: '-200px',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'rgba(200, 169, 110, 0.03)',
          filter: 'blur(120px)',
        }}
      />

      {/* Top area — name, title, tagline, CTAs */}
      <div className="relative z-10 flex flex-col items-start justify-center flex-1 max-w-7xl mx-auto w-full pt-16 pb-8">

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-8 px-3.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-full"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-pulse" />
          <span className="font-mono text-[11px] text-[var(--text-secondary)] tracking-widest">
            {personal.seeking}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="font-display font-extrabold text-[var(--text-primary)] leading-none mb-5"
          style={{
            fontSize: 'clamp(52px, 8vw, 96px)',
            letterSpacing: '-0.03em',
          }}
        >
          ILIA DUDA
        </motion.h1>

        {/* Title line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="font-mono text-[var(--text-secondary)] mb-6"
          style={{ fontSize: '13px', letterSpacing: '0.1em' }}
        >
          Quantitative Finance&nbsp;&nbsp;·&nbsp;&nbsp;AI Engineering&nbsp;&nbsp;·&nbsp;&nbsp;Boston, MA
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="font-sans font-light text-[var(--text-secondary)] leading-relaxed mb-10"
          style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', maxWidth: '520px' }}
        >
          {personal.tagline}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 text-sm font-sans font-medium rounded-sm transition-all duration-200"
            style={{
              backgroundColor: 'var(--gold)',
              color: '#070708',
            }}
            onMouseEnter={e => (e.currentTarget.style.filter = 'brightness(1.1)')}
            onMouseLeave={e => (e.currentTarget.style.filter = '')}
          >
            View Resume
          </a>
          <a
            href="#contact"
            className="px-7 py-3 border border-[var(--gold)] text-[var(--text-gold)] text-sm font-sans font-medium rounded-sm transition-all duration-200 hover:bg-[var(--bg-2)]"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Stats row — bottom 40% */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative z-10 max-w-7xl mx-auto w-full border-t border-[var(--border-subtle)] py-10 mb-4"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-2 px-6 py-2 ${
                i < STATS.length - 1 ? 'md:border-r border-[var(--border-subtle)]' : ''
              }`}
            >
              <span
                className="font-display font-extrabold text-[var(--text-gold)]"
                style={{ fontSize: 'clamp(28px, 4vw, 42px)', lineHeight: 1, letterSpacing: '-0.02em' }}
              >
                {stat.value}
              </span>
              <span className="font-sans text-xs text-[var(--text-secondary)] leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator — pulsing line */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-[var(--text-muted)]" />
        <div className="w-px h-2 bg-[var(--text-muted)]" />
      </motion.div>
    </section>
  )
}
