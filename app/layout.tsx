import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bodoni_Moda, Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import { BookingProvider } from '@/components/booking/BookingProvider'
import { Navbar } from '@/components/layout/Navbar'
import { MotionProvider } from '@/components/shared/MotionProvider'
import { PageLoader } from '@/components/layout/PageLoader'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const manrope = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

// Numerals only (see .num in globals.css). The optical-size axis gives the large figures their hairline
// strokes and keeps small ones sturdy enough to read. latin-ext covers the rupee sign.
const bodoni = Bodoni_Moda({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  variable: '--font-bodoni',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://zenhotels.in'),
  title: 'Zen Manali by Keekoo Stays | Mountain Lodge near Hadimba Temple, Old Manali',
  description:
    'A 20-room stone-and-cedar mountain lodge on Hadimba Temple Road, Old Manali. Valley and snow-peak view rooms, the Glasshouse Cafe, evening bonfires and workation-ready Wi-Fi. Rated 4.8.',
  keywords: ['Manali hotel', 'Old Manali stay', 'Hadimba Temple hotel', 'Zen Manali', 'Keekoo Stays', 'Manali workation'],
  openGraph: {
    title: 'Zen Manali by Keekoo Stays',
    description: 'A mountain lodge four minutes from Hadimba Devi Temple, Old Manali.',
    images: ['/images/exterior-snow.jpg'],
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#263B32',
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} ${bodoni.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a href="#story" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-forest">
          Skip to content
        </a>
        <MotionProvider>
          <BookingProvider>
            <SmoothScroll />
            <PageLoader />
            <ScrollProgress />
            <Navbar />
            {children}
          </BookingProvider>
        </MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
