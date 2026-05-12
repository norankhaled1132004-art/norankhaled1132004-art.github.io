import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Noran Khaled | Flutter Developer',
  description: 'Premium portfolio of Noran Khaled - A passionate Flutter Developer creating beautiful, high-performance mobile applications.',
  keywords: ['Flutter', 'Dart', 'Mobile Development', 'iOS', 'Android', 'UI/UX', 'Firebase'],
  authors: [{ name: 'Noran Khaled' }],
  openGraph: {
    title: 'Noran Khaled | Flutter Developer',
    description: 'Premium portfolio of Noran Khaled - A passionate Flutter Developer creating beautiful, high-performance mobile applications.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
