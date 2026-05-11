'use client'
import { useEffect, useState } from 'react'
import type { TickerItem } from '@/types'

const SYMBOLS = ['SPY', 'QQQ', 'BTC-USD', 'NVDA', 'VIX', 'GLD', 'IWM', 'TSLA']

function randomDrift(): number {
  return (Math.random() - 0.5) * 0.4
}

export function MarketTicker() {
  const [items, setItems] = useState<TickerItem[]>(() =>
    SYMBOLS.map(symbol => ({ symbol, change: randomDrift() }))
  )

  useEffect(() => {
    const id = setInterval(() => {
      setItems(prev =>
        prev.map(item => ({
          ...item,
          change: Math.max(-9.99, Math.min(9.99, item.change + randomDrift())),
        }))
      )
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const displayItems = [...items, ...items]

  return (
    <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-50 h-8 border-b border-[var(--border-subtle)] bg-[var(--bg-0)]/95 backdrop-blur-sm overflow-hidden flex items-center">
      <div
        className="flex items-center gap-10 animate-ticker hover:[animation-play-state:paused] whitespace-nowrap"
        style={{ width: 'max-content' }}
      >
        {displayItems.map((item, i) => (
          <span key={i} className="flex items-center gap-1.5 font-mono text-[11px]">
            <span className="text-[var(--text-muted)] tracking-wider">{item.symbol}</span>
            <span
              className={item.change >= 0 ? 'text-[var(--green)]' : 'text-[var(--red)]'}
            >
              {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
