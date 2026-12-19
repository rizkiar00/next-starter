import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Public_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { SITE_URL } from '../lib/site'
import './globals.css'
import { AppProviders } from './providers'

const description =
  'A Go backend you can try in the browser: authentication, role-based access and a live public demo, deployed on Google Cloud Run.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Rizki Starter', template: '%s | Rizki Starter' },
  description,
  openGraph: {
    type: 'website',
    siteName: 'Rizki Starter',
    title: 'Rizki Starter',
    description,
  },
}

// Public Sans for all text; IBM Plex Mono only for content that is code
// (requests in the log, record IDs). Both are bundled at build time.
const sans = Public_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
