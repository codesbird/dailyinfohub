import type { Metadata } from 'next'
import './globals.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export const metadata: Metadata = {
  title: {
    default: 'Daily Info Hub - News & Magazine',
    template: '%s | Daily Info Hub',
  },
  description: 'Daily Info Hub - Your trusted source for breaking news, business, sports, entertainment, and technology.',
  keywords: ['news', 'magazine', 'breaking news', 'business', 'sports', 'entertainment', 'technology'],
  openGraph: {
    type: 'website',
    siteName: 'Daily Info Hub',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="home-1-bg">
          {children}
        </div>
      </body>
    </html>
  )
}
