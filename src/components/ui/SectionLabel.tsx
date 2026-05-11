import { cn } from '@/lib/utils'

interface SectionLabelProps {
  index: string
  label: string
  className?: string
}

export function SectionLabel({ index, label, className }: SectionLabelProps) {
  return (
    <p className={cn('font-mono text-[10px] text-[var(--text-muted)] tracking-[0.25em] mb-4 uppercase', className)}>
      {index} — {label}
    </p>
  )
}
