'use client'
import { useState } from 'react'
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
  const active = useActiveSection(NAV_LINKS.map(l => l.id))

  return (
    <nav className="sticky top-8 z-40 h-14 border-b border-[var(--border-subtle)] bg-[var(--bg-0)]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 h-full flex items-center justify-between">
        <a
          href="#"
          className="font-display font-bold text-sm tracking-[0.2em] text-[var(--text-primary)] uppercase hover:text-[var(--text-gold)] transition-colors duration-200"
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
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[var(--bg-1)] border-b border-[var(--border-subtle)] py-2">
          {NAV_LINKS.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="block px-6 py-3 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-2)] transition-colors duration-150"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
