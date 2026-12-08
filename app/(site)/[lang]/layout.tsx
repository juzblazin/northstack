import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isLang, langs } from '@/src/i18n'
import Nav from '@/src/sections/Nav'
import { Footer } from '@/src/sections/Footer'
import HtmlShell from '@/src/components/HtmlShell'
import { siteUrl, siteName, ogImage } from '@/src/lib/seo'

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }))
}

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

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return (
    <HtmlShell lang={lang === 'fr' ? 'fr-CA' : 'en-CA'}>
      <Nav lang={lang} />
      {children}
      <Footer lang={lang} />
    </HtmlShell>
  )
}
