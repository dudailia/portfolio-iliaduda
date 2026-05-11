'use client'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { projects } from '@/lib/data'

export function Projects() {
  return (
    <section id="projects" role="region" aria-labelledby="heading-projects" className="py-16 md:py-28 px-5 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="03" label="Projects" />
          </motion.div>
          <motion.h2 id="heading-projects" variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-12">
            Selected Work
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <AnimateIn key={project.id} delay={i * 0.08}>
              <div
                className="group relative flex flex-col h-full p-7 border border-[var(--border-subtle)] bg-[var(--bg-1)] rounded-sm cursor-default transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  borderTop: project.highlight
                    ? '1px solid transparent'
                    : '1px solid var(--border-subtle)',
                  backgroundImage: project.highlight
                    ? 'linear-gradient(var(--bg-1), var(--bg-1)), linear-gradient(90deg, transparent, var(--gold), transparent)'
                    : undefined,
                  backgroundOrigin: project.highlight ? 'border-box' : undefined,
                  backgroundClip: project.highlight ? 'padding-box, border-box' : undefined,
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const x = e.clientX - rect.left
                  const y = e.clientY - rect.top
                  e.currentTarget.style.background = `radial-gradient(300px circle at ${x}px ${y}px, rgba(200,169,110,0.04), transparent 70%), var(--bg-1)`
                  const el = e.currentTarget
                  el.style.borderColor = 'var(--gold)'
                  el.style.boxShadow = '0 8px 32px rgba(200,169,110,0.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'var(--bg-1)'
                  const el = e.currentTarget
                  el.style.borderColor = 'var(--border-subtle)'
                  el.style.boxShadow = ''
                }}
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="font-mono text-[10px] text-[var(--text-muted)] tracking-widest uppercase">
                    {project.type}
                  </span>
                  <span className={`flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase ${
                    project.status.includes('Live') || project.status.includes('Active')
                      ? 'text-[var(--green)]'
                      : 'text-[var(--text-muted)]'
                  }`}>
                    {(project.status.includes('Live') || project.status.includes('Active')) && (
                      <span className="w-1 h-1 rounded-full bg-[var(--green)] animate-pulse" />
                    )}
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-[16px] text-[var(--text-primary)] mb-3 leading-snug">
                  {project.title}
                </h3>

                <p className="font-sans text-[14px] text-[var(--text-secondary)] leading-relaxed flex-1 mb-4" style={{ lineHeight: 1.6 }}>
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.metrics.map(m => (
                    <span
                      key={m}
                      className="px-2.5 py-1 font-mono text-[11px] text-[var(--text-gold)] border border-[var(--gold-muted)] rounded-sm"
                      style={{ backgroundColor: 'var(--gold-faint)' }}
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map(t => (
                    <span
                      key={t}
                      className="px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] border border-[var(--border-subtle)] bg-[var(--bg-3)] rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {(project.live || project.github) && (
                  <div className="flex gap-4 pt-3 border-t border-[var(--border-subtle)]">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-[12px] text-[var(--text-gold)] font-mono hover:underline"
                      >
                        <ExternalLink size={11} /> Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)] font-mono hover:text-[var(--text-primary)] transition-colors"
                      >
                        <ExternalLink size={11} /> GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  )
}
