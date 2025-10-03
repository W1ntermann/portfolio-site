import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Bohdan Hembatiuk - Frontend Developer',
  description: 'Professional CV and portfolio of Bohdan Hembatiuk, Frontend Developer with 1+ years of experience',
  keywords: 'frontend developer, react, javascript, typescript, portfolio, cv',
  authors: [{ name: 'Bohdan Hembatiuk' }],
  openGraph: {
    title: 'Bohdan Hembatiuk - Frontend Developer',
    description: 'Professional CV and portfolio of Bohdan Hembatiuk, Frontend Developer with 1+ years of experience',
    type: 'website',
    url: '/',
    siteName: 'Bohdan Hembatiuk Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bohdan Hembatiuk - Frontend Developer',
    description: 'Professional CV and portfolio of Bohdan Hembatiuk, Frontend Developer with 1+ years of experience',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
