import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' })
const fraunces = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-fraunces', display: 'swap' })

export const metadata: Metadata = {
  title: 'Om Shakti Nagar Layout, Chittoor | Shri Gurukeshav Projects',
  description: 'Om Shakti Nagar Layout by Shri Gurukeshav Projects: 90 residential plots in Chittoor, Andhra Pradesh. Watch the site video and book a site visit.',
  icons: { icon: '/brand/emblem.png' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  )
}
