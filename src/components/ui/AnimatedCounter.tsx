'use client'
import { useCountUp } from '@/hooks/useCountUp'

interface AnimatedCounterProps {
  target: number
  suffix?: string
  label: string
}

export function AnimatedCounter({ target, suffix = '', label }: AnimatedCounterProps) {
  const { count, ref } = useCountUp(target)

  return (
    <div ref={ref} className="flex flex-col gap-1">
      <span className="font-display font-bold text-3xl text-[var(--text-gold)] tabular-nums leading-none">
        {count}{suffix}
      </span>
      <span className="text-xs text-[var(--text-secondary)] font-sans mt-1">{label}</span>
    </div>
  )
}
