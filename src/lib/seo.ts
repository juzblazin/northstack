import type { Article, FaqItem } from './types'
import { canonicalPath } from './types'
import { pillars } from './pillars'
import { provinces } from './provinces'
import type { Lang } from '../i18n'

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://northstacking.com').replace(/\/+$/, '')
export const siteName = 'NorthStack'
export const ogImage = '/assets/og-image.png'

export const abs = (path: string) => `${siteUrl}${path}`

/** Locale-prefixed relative path. English is served at the root: ('en', '/guides') -> '/guides', ('fr', '/guides') -> '/fr/guides' */
export const localePath = (lang: Lang, path: string) => (lang === 'fr' ? `/fr${path}` : path || '/')

/** Absolute canonical URL for a locale path */
export const canonicalUrl = (lang: Lang, path: string) => abs(localePath(lang, path))

/** hreflang map for both locales plus x-default, for use in metadata.alternates.languages */
export const languageAlternates = (path: string) => ({
  'en-CA': abs(path || '/'),
  'fr-CA': abs(`/fr${path}`),
  'x-default': abs(path || '/'),
})

export interface Crumb {
  name: string
  href: string
}

export const articleCrumbs = (a: Article, lang: Lang): Crumb[] => {
  const fr = lang === 'fr'
  const crumbs: Crumb[] = [{ name: fr ? 'Accueil' : 'Home', href: localePath(lang, '') }]
  if (a.province) {
    crumbs.push({ name: 'Provinces', href: localePath(lang, '/provinces') })
    const p = provinces[a.province]
    crumbs.push({ name: (fr && p.fr?.name) || p.name, href: localePath(lang, `/provinces/${a.province}`) })
  } else {
    crumbs.push({ name: 'Guides', href: localePath(lang, '/guides') })
    const pl = pillars[a.pillar]
    crumbs.push({ name: (fr && pl.fr?.title) || pl.title, href: localePath(lang, `/guides/${a.pillar}`) })
  }
  crumbs.push({ name: (fr && a.fr?.title) || a.title, href: localePath(lang, canonicalPath(a)) })
  return crumbs
}

export const breadcrumbJsonLd = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: abs(c.href),
  })),
})

export const organizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteName,
  url: siteUrl,
  logo: { '@type': 'ImageObject', url: abs('/assets/northstack-mark.svg') },
  description: 'Answer-first guides and free tools for Canadian small businesses — tax compliance, software stacks, provincial employment rules and funding.',
  sameAs: [],
})

export const articleJsonLd = (a: Article, lang: Lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  inLanguage: lang === 'fr' ? 'fr-CA' : 'en-CA',
  headline: (lang === 'fr' && a.fr?.title) || a.title,
  description: (lang === 'fr' && a.fr?.excerpt) || a.excerpt,
  datePublished: a.publishedAt,
  dateModified: a.updatedAt ?? a.publishedAt,
  mainEntityOfPage: canonicalUrl(lang, canonicalPath(a)),
  image: abs(ogImage),
  author: { '@type': 'Organization', name: 'NorthStack Editorial', url: siteUrl },
  publisher: {
    '@type': 'Organization',
    name: siteName,
    url: siteUrl,
    logo: { '@type': 'ImageObject', url: abs('/assets/northstack-mark.svg') },
  },
})

export const faqJsonLd = (faqs: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})
