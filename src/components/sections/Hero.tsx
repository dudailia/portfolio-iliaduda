'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { GoldDivider } from '@/components/ui/GoldDivider'
import { personal } from '@/lib/data'

const ROLES = ['Quantitative Finance', 'AI Engineering', 'Full-Stack Builder']

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex(i => (i + 1) % ROLES.length)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-[100svh] px-6 text-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 50% 40%, rgba(200,169,110,0.05) 0%, transparent 70%), var(--bg-0)',
      }}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative flex flex-col items-center gap-5 z-10"
      >
        {/* Pre-title label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-[0.4em]"
        >
          Portfolio · {personal.location}
        </motion.p>

        {/* Name */}
        <h1
          className="font-display font-extrabold tracking-tight text-[var(--text-primary)] leading-none"
          style={{ fontSize: 'clamp(52px, 9vw, 128px)' }}
        >
          ILIA DUDA
        </h1>

        {/* Animated role cycling */}
        <div className="h-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="font-mono text-xs tracking-[0.3em] text-[var(--text-gold)] uppercase"
            >
              {ROLES[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <GoldDivider className="w-20 my-1" />

        <p className="max-w-md font-sans font-light text-base text-[var(--text-secondary)] leading-relaxed">
          {personal.tagline}
        </p>

        <div className="flex gap-4 mt-3">
          <a
            href="#projects"
            className="px-7 py-2.5 border border-[var(--gold)] text-[var(--text-gold)] text-sm font-sans font-medium rounded-sm transition-all duration-200 hover:bg-[var(--gold-faint)] hover:shadow-[0_0_20px_var(--gold-faint)]"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-7 py-2.5 border border-[var(--border-default)] text-[var(--text-secondary)] text-sm font-sans font-medium rounded-sm transition-all duration-200 hover:border-[var(--border-highlight)] hover:text-[var(--text-primary)]"
          >
            Get in Touch
          </a>
        </div>

        {/* Seeking badge */}
        <div className="mt-2 px-4 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm">
          <span className="font-mono text-[10px] text-[var(--text-muted)] tracking-widest uppercase">
            {personal.seeking}
          </span>
        </div>
      </motion.div>
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 7, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <ChevronDown size={18} className="text-[var(--text-muted)]" />
      </motion.div>
    </section>
  )
}
