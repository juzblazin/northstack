import type { Metadata } from 'next'
import HtmlShell from '../../src/components/HtmlShell'
import { siteUrl, siteName, ogImage } from '../../src/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'NorthStack — Guides & Tools for Canadian Small Businesses',
    template: '%s | NorthStack',
  },
  icons: { icon: [{ url: '/assets/northstack-mark.svg', type: 'image/svg+xml' }] },
  openGraph: { type: 'website', siteName, images: [{ url: ogImage, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: [ogImage] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <HtmlShell lang="en-CA">{children}</HtmlShell>
}
