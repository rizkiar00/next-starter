import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { SITE_URL } from '../lib/site'
import './globals.css'
import { AppProviders } from './providers'

const description =
  'A production-style Go API with a Next.js console: authentication, role-based access and a live public demo, deployed on Google Cloud Run.'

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

export const viewport: Viewport = { width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
