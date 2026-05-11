'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '@/hooks/useActiveSection'

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
]

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(NAV_LINKS.map(l => l.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`sticky top-7 z-40 h-14 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-0)]/80 backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 md:px-6 h-full flex items-center justify-between">
          <a
            href="#"
            className="font-display font-bold text-[13px] tracking-widest text-[var(--text-primary)] uppercase hover:text-[var(--text-gold)] transition-colors duration-200"
          >
            Ilia Duda
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-sm transition-all duration-200 relative py-1 ${
                  active === link.id
                    ? 'text-[var(--text-gold)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
                {active === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-[var(--gold)]" />
                )}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-3.5 py-1.5 text-[11px] font-mono border border-[var(--gold)] text-[var(--text-gold)] rounded-sm tracking-widest uppercase hover:bg-[var(--gold)] hover:text-[#070708] transition-all duration-200"
            >
              Resume ↓
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-[var(--text-gold)] p-1"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center md:hidden"
            style={{
              backgroundColor: 'rgba(5,5,7,0.98)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* Close button */}
            <button
              className="absolute top-5 right-5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors p-2"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={1.5} />
            </button>

            {/* Links */}
            <nav className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 + 0.1, duration: 0.35 }}
                  className={`font-display font-semibold text-center transition-colors duration-200 ${
                    active === link.id ? 'text-[var(--text-gold)]' : 'text-[var(--text-primary)] hover:text-[var(--text-gold)]'
                  }`}
                  style={{ fontSize: '32px' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}

              {/* Resume link */}
              <motion.a
                href="/resume.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.06 + 0.1, duration: 0.35 }}
                className="mt-4 px-6 py-2.5 border border-[var(--gold)] text-[var(--text-gold)] font-mono text-[12px] rounded-sm tracking-widest uppercase"
                onClick={() => setMobileOpen(false)}
              >
                Resume ↓
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
