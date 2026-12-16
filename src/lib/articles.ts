import { sanity, sanityEnabled } from './sanity'
import { seedArticles } from './seed'
import { articleFr } from './seed-fr'
import type { Article, PillarKey, ProvinceCode } from './types'
import type { Lang } from '../i18n'

const articleProjection = `{
  title,
  "slug": slug.current,
  "pillar": pillar->key,
  "province": province->code,
  excerpt,
  publishedAt,
  updatedAt,
  readingTime,
  body,
  "faqs": faqs[]{ q: question, a: answer },
  seoMetadata,
  "related": related[]->slug.current,
  reviewedBy,
  sources
}`

async function fetchSanity<T>(query: string, params: Record<string, unknown>): Promise<T> {
  return sanity!.fetch<T>(query, params)
}

/** Attach French localization (keyed by slug) when seed content provides it */
const withFr = (a: Article): Article => (articleFr[a.slug] ? { ...a, fr: articleFr[a.slug] } : a)

/** Overlay French fields onto an article for fr locale requests */
export const localizeArticle = (a: Article, lang: Lang = 'en'): Article =>
  lang !== 'fr' || !a.fr
    ? a
    : { ...a, title: a.fr.title, excerpt: a.fr.excerpt, body: a.fr.body, faqs: a.fr.faqs, seoMetadata: a.fr.seoMetadata ?? a.seoMetadata }

const localizeAll = (list: Article[], lang: Lang) => list.map((a) => localizeArticle(a, lang))

export async function getArticles(lang: Lang = 'en'): Promise<Article[]> {
  if (sanityEnabled) {
    const list = await fetchSanity<Article[]>(`*[_type == "article"] | order(publishedAt desc) ${articleProjection}`, {})
    return localizeAll(list.map(withFr), lang)
  }
  return localizeAll([...seedArticles].map(withFr).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)), lang)
}

export async function getArticlesByPillar(pillar: PillarKey, lang: Lang = 'en'): Promise<Article[]> {
  if (sanityEnabled) {
    const list = await fetchSanity<Article[]>(
      `*[_type == "article" && pillar->key == $pillar && !defined(province)] | order(publishedAt desc) ${articleProjection}`,
      { pillar }
    )
    return localizeAll(list.map(withFr), lang)
  }
  return localizeAll(seedArticles.filter((a) => a.pillar === pillar && !a.province).map(withFr), lang)
}

export async function getArticlesByProvince(province: ProvinceCode, lang: Lang = 'en'): Promise<Article[]> {
  if (sanityEnabled) {
    const list = await fetchSanity<Article[]>(
      `*[_type == "article" && province->code == $province] | order(publishedAt desc) ${articleProjection}`,
      { province }
    )
    return localizeAll(list.map(withFr), lang)
  }
  return localizeAll(seedArticles.filter((a) => a.province === province).map(withFr), lang)
}

export async function getGuideArticle(pillar: PillarKey, slug: string, lang: Lang = 'en'): Promise<Article | null> {
  let a: Article | null
  if (sanityEnabled) {
    a = await fetchSanity<Article | null>(
      `*[_type == "article" && slug.current == $slug && pillar->key == $pillar && !defined(province)][0] ${articleProjection}`,
      { pillar, slug }
    )
  } else {
    a = seedArticles.find((x) => x.slug === slug && x.pillar === pillar && !x.province) ?? null
  }
  return a ? localizeArticle(withFr(a), lang) : null
}

export async function getProvinceArticle(province: ProvinceCode, slug: string, lang: Lang = 'en'): Promise<Article | null> {
  let a: Article | null
  if (sanityEnabled) {
    a = await fetchSanity<Article | null>(
      `*[_type == "article" && slug.current == $slug && province->code == $province][0] ${articleProjection}`,
      { province, slug }
    )
  } else {
    a = seedArticles.find((x) => x.slug === slug && x.province === province) ?? null
  }
  return a ? localizeArticle(withFr(a), lang) : null
}

export async function getRelatedArticles(article: Article, lang: Lang = 'en'): Promise<Article[]> {
  const all = await getArticles(lang)
  const bySlug = new Map(all.map((a) => [a.slug, a]))
  const related = (article.related ?? [])
    .map((s) => bySlug.get(s))
    .filter((a): a is Article => Boolean(a))
  if (related.length >= 3) return related.slice(0, 3)
  const fill = all.filter(
    (a) => a.slug !== article.slug && !related.includes(a) && (a.pillar === article.pillar || a.province === article.province)
  )
  return [...related, ...fill].slice(0, 3)
}
