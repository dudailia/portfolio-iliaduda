export interface TickerItem {
  symbol: string
  change: number
}

export interface ExperienceEntry {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
}

export interface ProjectEntry {
  name: string
  description: string
  tags: string[]
  link: string | null
  github: string | null
  status: string
}

export interface StatItem {
  target: number
  suffix: string
  label: string
}
