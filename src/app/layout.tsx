import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Newsreader, Schibsted_Grotesk } from 'next/font/google'
import type { ReactNode } from 'react'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { getBaseUrl } from '@/lib/url'
import { site } from '@content/site'
import './globals.css'

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted' })
const serif = Newsreader({ subsets: ['latin'], style: 'italic', variable: '--font-newsreader' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#121311', colorScheme: 'dark' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
