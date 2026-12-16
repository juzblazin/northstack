import type { MetadataRoute } from 'next'
import { getArticles } from '../src/lib/articles'
import { pillarKeys } from '../src/lib/pillars'
import { provinceCodes } from '../src/lib/provinces'
import { canonicalPath } from '../src/lib/types'
import { abs } from '../src/lib/seo'

// Date the site's non-article content last changed. Bump when hub/company/legal copy is edited.
const SITE_UPDATED = '2026-12-10'

// lastmod must never be in the future — crawlers flag it. Clamp to the build date.
const TODAY = new Date().toISOString().slice(0, 10)
const lastmod = (iso: string) => (iso > TODAY ? TODAY : iso)

const languages = (p: string) => ({
  'en-CA': abs(p || '/'),
  'fr-CA': abs(`/fr${p}`),
  'x-default': abs(p || '/'),
})

/** Emit one <url> per locale so fr URLs are indexed as separate entries with their own loc. */
const entry = (path: string, date: string, priority: number): MetadataRoute.Sitemap => [
  { url: abs(path || '/'), lastModified: lastmod(date), changeFrequency: 'weekly', priority, alternates: { languages: languages(path) } },
  { url: abs(`/fr${path}`), lastModified: lastmod(date), changeFrequency: 'weekly', priority: Math.max(priority - 0.1, 0.1), alternates: { languages: languages(path) } },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles()
  const staticPaths = [
    '',
    '/guides',
    '/provinces',
    '/tools',
    '/tools/software-cost-estimator',
    '/tools/tax-compliance-checklist',
    '/about',
    '/authors',
    '/editorial-policy',
    '/contact',
    '/privacy',
    '/terms',
    '/disclaimer',
    ...pillarKeys.map((k) => `/guides/${k}`),
    ...provinceCodes.map((c) => `/provinces/${c}`),
  ]
  return [
    ...staticPaths.flatMap((p) => entry(p, SITE_UPDATED, p === '' ? 1 : 0.8)),
    ...articles.flatMap((a) => entry(canonicalPath(a), a.updatedAt ?? a.publishedAt, 0.8)),
  ]
}
