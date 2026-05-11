import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { MarketTicker } from '@/components/layout/MarketTicker'
import { Navigation } from '@/components/layout/Navigation'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ilia Duda — Quantitative Engineer & Builder',
  description: 'Building at the intersection of quantitative finance and modern software.',
  metadataBase: new URL('https://iliaduda.com'),
  openGraph: {
    title: 'Ilia Duda — Quantitative Engineer & Builder',
    description: 'Building at the intersection of quantitative finance and modern software.',
    url: 'https://iliaduda.com',
    siteName: 'Ilia Duda',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[var(--bg-0)] text-[var(--text-primary)] antialiased font-sans">
        <MarketTicker />
        <div className="pt-8">
          <Navigation />
          {children}
        </div>
      </body>
    </html>
  )
}
