'use client'
import { useEffect, useState } from 'react'

interface TickerItem {
  symbol: string
  price: string
  change: number
  prefix?: string
  suffix?: string
}

const BASE_TICKERS: TickerItem[] = [
  { symbol: 'SPY',     price: '584.21',  change: 0.34,  prefix: '$' },
  { symbol: 'QQQ',     price: '497.83',  change: 0.61,  prefix: '$' },
  { symbol: 'VIX',     price: '14.2',    change: -1.8 },
  { symbol: 'BTC',     price: '102,441', change: 2.1,   prefix: '$' },
  { symbol: '10Y',     price: '4.312',   change: 0.03,  suffix: '%' },
  { symbol: 'EUR/USD', price: '1.0821',  change: -0.12 },
  { symbol: 'GLD',     price: '234.17',  change: 0.45,  prefix: '$' },
  { symbol: 'SMCI',    price: '30.30',   change: -0.8,  prefix: '$' },
]

function nudge(item: TickerItem): TickerItem {
  const delta = (Math.random() - 0.5) * 0.1
  return { ...item, change: Math.round((item.change + delta) * 100) / 100 }
}

export function MarketTicker() {
  const [tickers, setTickers] = useState<TickerItem[]>(BASE_TICKERS)

  useEffect(() => {
    const id = setInterval(() => setTickers(prev => prev.map(nudge)), 4000)
    return () => clearInterval(id)
  }, [])

  const displayItems = [...tickers, ...tickers]

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-7 border-b border-[var(--border-subtle)] overflow-hidden flex items-center"
      style={{ backgroundColor: '#050507' }}
      aria-hidden="true"
    >
      <div
        className="flex items-center gap-5 sm:gap-8 animate-ticker hover:[animation-play-state:paused] whitespace-nowrap"
        style={{ width: 'max-content' }}
      >
        {displayItems.map((item, i) => (
          <span key={i} className="flex items-center gap-2 font-mono text-[9px] sm:text-[10px]">
            <span className="text-[var(--text-primary)] tracking-widest font-medium">{item.symbol}</span>
            <span className="text-[var(--text-secondary)]">
              {item.prefix}{item.price}{item.suffix}
            </span>
            <span className={item.change >= 0 ? 'text-[var(--green)]' : 'text-[var(--red)]'}>
              {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
