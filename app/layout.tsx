import type { Metadata } from 'next'
import { Cinzel, Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  weight: ['400', '600', '700', '900'],
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dmsans',
  weight: ['300', '400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sami Akhtar — Digital Excellence',
  description:
    'High-performance bespoke websites for restaurants, bakeries & luxury services. From Brussels to the world.',
  openGraph: {
    title: 'Sami Akhtar — Digital Excellence with a Creative Soul',
    description: 'Bespoke digital solutions crafted with heritage and precision.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${dmSans.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
