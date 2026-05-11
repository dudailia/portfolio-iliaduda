import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { MarketTicker } from '@/components/layout/MarketTicker'
import { Navigation } from '@/components/layout/Navigation'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { CursorDot } from '@/components/ui/CursorDot'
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
  title: 'Ilia Duda — Quantitative Finance & AI Engineering',
  description:
    'Second-year Math & Business student at Northeastern University. Options trading infrastructure engineer at Glacier Capital. Founder of CloseBooks. Incoming co-op at State Street Global Advisors.',
  metadataBase: new URL('https://iliaduda.com'),
  openGraph: {
    title: 'Ilia Duda',
    description: 'Quantitative Finance & AI Engineering',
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
        <ScrollProgress />
        <CursorDot />
        <MarketTicker />
        <div className="pt-7">
          <Navigation />
          {children}
        </div>
      </body>
    </html>
  )
}
