export const personal = {
  name: "Ilia Duda",
  title: "Quantitative Finance & AI Engineering",
  tagline: "Building at the intersection of financial markets and machine intelligence.",
  location: "Boston, MA",
  email: "duda.i@northeastern.edu",
  linkedin: "https://linkedin.com/in/ilia-duda",
  github: "https://github.com/dudailia",
  seeking: "Co-op / Internship — July 2026",
}

export const experience = [
  {
    id: "state-street",
    company: "State Street Global Advisors",
    role: "Investment Management Co-op — Chief Investment Strategist",
    location: "Boston, MA",
    period: "July 2026 – December 2026",
    current: true,
    type: "finance",
    bullets: [
      "Incoming co-op supporting the Chief Investment Strategist team at one of the world's largest asset managers ($4.4T AUM)",
    ],
    tags: ["Investment Management", "Macro Research", "Coming July 2026"],
  },
  {
    id: "glacier",
    company: "Glacier Capital Systems",
    role: "Quantitative Software Engineer",
    location: "Remote",
    period: "Jan 2026 – Present",
    current: true,
    type: "quant",
    bullets: [
      "Sole engineer for a proprietary options trading firm; built full Python research stack including market scanner, multi-factor scoring engine, options chain analyzer, volatility surface model, regime detector, news sentiment parser, and position sizer covering 20+ instruments",
      "Designed two-component options strategy engine combining short-dated premium-collection trades (0–10 DTE, ~10% OTM) and longer-dated directional positions (20–90 DTE, delta 0.30–0.60) with hard risk gates on R/R ratio, probability of profit, spread cost ceiling, and pair-correlation",
      "Replaced brittle macOS cron + email pipeline with real-time trade-alert dashboard (Next.js 15 / Vercel, Supabase Postgres + Auth + Realtime, Python worker on Fly.io) rescanning candidates every 5 minutes during market hours",
    ],
    tags: ["Python", "Options Pricing", "Next.js", "Supabase", "Fly.io", "Volatility Surface"],
  },
  {
    id: "closebooks",
    company: "CloseBooks",
    role: "Founder & Full-Stack Engineer",
    location: "Boston, MA",
    period: "2024 – Present",
    current: true,
    type: "startup",
    bullets: [
      "Founded and built AI-powered month-end close automation platform for CPA and bookkeeping firms; deployed multi-tenant Next.js 14 / TypeScript / Supabase (PostgreSQL with Row Level Security) on Vercel with Stripe-billed three-tier subscription pricing as sole engineer",
      "Engineered LLM-based transaction categorization pipeline using Anthropic Claude API that auto-maps bank statement line items (CSV and PDF) to a client's chart of accounts, reducing manual reconciliation to flagged exceptions only",
      "Conducted ICP-targeted outreach to Boston-area CPA firms, delivered live product demos; in active partnership conversations with a bookkeeping firm in Canton, MA",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "Anthropic API", "Stripe", "AI/LLM"],
  },
  {
    id: "bcs",
    company: "BCS Bank — Investment Banking Division",
    role: "Investment Banking Analyst Intern",
    location: "Moscow, Russia",
    period: "Jul 2023 – Aug 2023",
    current: false,
    type: "finance",
    bullets: [
      "Covered Russian energy (Lukoil, Novatek, Tatneft), metals (Severstal, Mechel), and banking sectors during strong MOEX performance; built DCF, comparable company, and sensitivity models supporting client-facing equity research",
      "Wrote daily market briefings on OFZ government bond movements, oil and gas equity flows, and MOEX index activity, translating Bank of Russia policy actions into desk-relevant macro takeaways",
    ],
    tags: ["DCF Modeling", "Equity Research", "OFZ Bonds", "Macro", "MOEX"],
  },
  {
    id: "monito",
    company: "Monito (Young Enterprise UK)",
    role: "Co-Founder & Financial Director",
    location: "Bromsgrove, UK",
    period: "Sep 2022 – Sep 2023",
    current: false,
    type: "startup",
    bullets: [
      "Co-founded student venture that won UK National Company of the Year and advanced to the European Finals — top outcome in Young Enterprise UK",
      "Led finance function (budgeting, pricing strategy, P&L), built investor pitch materials, coordinated five-person team through regional and national rounds",
    ],
    tags: ["Entrepreneurship", "Finance", "UK National Winner", "European Finalist"],
  },
]

export const projects = [
  {
    id: "glacier-engine",
    title: "Glacier Capital — Options Trading Engine",
    description: "Full Python research stack for a live options trading firm. Multi-factor scoring engine, volatility surface model, regime detector, sentiment parser, real-time alert dashboard. Covers 20+ instruments with 5-minute rescan cadence during market hours.",
    tech: ["Python", "YAML Strategy Config", "Black-Scholes", "Next.js 15", "Supabase Realtime", "Fly.io"],
    type: "Quantitative Finance",
    status: "Live — Production",
    highlight: true,
    metrics: ["20+ instruments", "5-min rescan", "Real-time alerts"],
    github: null as string | null,
    live: null as string | null,
  },
  {
    id: "closebooks",
    title: "CloseBooks — AI Bookkeeping Automation",
    description: "Multi-tenant SaaS platform automating month-end close for CPA firms. LLM pipeline maps bank statement line items to chart of accounts. Three-tier Stripe subscription. Row Level Security on all tenant data.",
    tech: ["Next.js 14", "TypeScript", "Supabase", "Anthropic API", "Stripe", "Vercel"],
    type: "AI / Full-Stack SaaS",
    status: "Active — Seeking Partners",
    highlight: true,
    metrics: ["3-tier billing", "LLM categorization", "Multi-tenant"],
    github: null as string | null,
    live: "https://closebooks-app.vercel.app",
  },
  {
    id: "quant-finance",
    title: "Quantitative Finance Research Notebook",
    description: "Full academic quant project: Fama-French 3-factor regressions, Black-Scholes options pricing engine, CAPM backtesting, maximum drawdown analysis, Sharpe ratio annualization, and look-ahead bias controls. Built for FINA 4335.",
    tech: ["Python", "pandas", "NumPy", "statsmodels", "yfinance", "Jupyter"],
    type: "Academic Research",
    status: "Completed — Grade: 65/65",
    highlight: false,
    metrics: ["65/65 score", "Fama-French", "Black-Scholes"],
    github: "https://github.com/dudailia",
    live: null as string | null,
  },
  {
    id: "glacier-analytics",
    title: "Glacier Capital — Performance Analytics Package",
    description: "Comprehensive analytical package for a long/short equity model (SMCI long + 5 short positions). Excel workbook with 7 analytical sheets, 7 professional charts including portfolio vs. SPY attribution, drawdown analysis, and scenario modeling. +23.3% total return vs +18.0% S&P 500.",
    tech: ["Python", "pandas", "matplotlib", "openpyxl", "NumPy"],
    type: "Financial Analytics",
    status: "Delivered",
    highlight: false,
    metrics: ["+23.3% return", "5.3% alpha", "7 charts"],
    github: null as string | null,
    live: null as string | null,
  },
]

export const skills: Record<string, string[]> = {
  "Programming": [
    "Python", "TypeScript", "JavaScript", "SQL",
    "pandas", "NumPy", "SciPy", "scikit-learn", "matplotlib", "seaborn", "PyTorch",
  ],
  "Quantitative Finance": [
    "Options Pricing (Black-Scholes)", "Greeks & Volatility Surface",
    "Portfolio Construction", "Fama-French Regression", "CAPM",
    "DCF & Comparable Company Analysis", "Sharpe Ratio", "Maximum Drawdown",
    "OFZ Bond Analysis", "Equity Research",
  ],
  "AI & Machine Learning": [
    "LLM Pipelines (Anthropic API)", "NLP Fundamentals",
    "Statistical Hypothesis Testing", "Generative AI",
  ],
  "Web & Infrastructure": [
    "Next.js 15 (App Router)", "React", "Supabase (PostgreSQL, Auth, Realtime)",
    "Vercel", "Fly.io", "Git", "Jupyter", "YAML",
  ],
}

export const education = [
  {
    institution: "Northeastern University",
    degree: "B.S. Mathematics and Business Administration",
    period: "2024 – May 2028",
    location: "Boston, MA",
    note: "College of Science",
    courses: [
      "Probability & Statistical Theory",
      "Partial Differential Equations",
      "Stochastic Processes (Markov Chains, Queueing Theory)",
      "Mathematical Statistics",
      "Investments",
      "Corporate Finance",
      "Blockchain Applications in Finance",
    ],
  },
  {
    institution: "Bromsgrove School",
    degree: "A-Levels",
    period: "2022 – 2024",
    location: "Bromsgrove, UK",
    note: null,
    courses: [] as string[],
  },
]

export const certifications = [
  { name: "DataCamp AI Engineer for Data Scientists Associate", year: "2026" },
  { name: "IBM Generative AI in Action", year: "2026" },
]
