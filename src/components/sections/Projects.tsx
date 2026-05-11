'use client'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SectionReveal, itemVariants } from '@/components/ui/SectionReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Tag } from '@/components/ui/Tag'
import { projects } from '@/lib/data'

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionReveal>
          <motion.div variants={itemVariants}>
            <SectionLabel index="03" label="Projects" />
          </motion.div>
          <motion.h2 variants={itemVariants} className="font-display font-bold text-4xl text-[var(--text-primary)] mb-12">
            Selected Work
          </motion.h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <SectionReveal key={project.id}>
              <motion.div
                variants={itemVariants}
                className={`group relative flex flex-col h-full p-7 border bg-[var(--bg-1)] rounded-sm hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300 ${
                  project.highlight
                    ? 'border-[var(--border-default)] hover:border-[var(--border-highlight)]'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-default)]'
                }`}
                style={{ borderTop: `2px solid ${project.highlight ? 'var(--gold)' : 'var(--gold-muted)'}` }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="font-mono text-[10px] text-[var(--text-muted)] tracking-widest uppercase">
                    {project.type}
                  </span>
                  <span className={`font-mono text-[10px] tracking-widest uppercase ${
                    project.status.includes('Live') || project.status.includes('Active')
                      ? 'text-[var(--green)]'
                      : 'text-[var(--text-muted)]'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-xl text-[var(--text-primary)] mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] font-sans leading-relaxed flex-1 mb-4">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-3 mb-4 pb-4 border-b border-[var(--border-subtle)]">
                  {project.metrics.map(m => (
                    <span key={m} className="font-mono text-[10px] text-[var(--text-gold)] tracking-wide">
                      {m}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map(t => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>

                {(project.live || project.github) && (
                  <div className="flex gap-4 mt-auto pt-3 border-t border-[var(--border-subtle)]">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-[var(--text-gold)] font-mono hover:underline"
                      >
                        <ExternalLink size={11} /> Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] font-mono hover:text-[var(--text-primary)] transition-colors"
                      >
                        <ExternalLink size={11} /> GitHub
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
