import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isProvince } from '@/src/lib/provinces'
import { getArticles, getProvinceArticle } from '@/src/lib/articles'
import { canonicalPath } from '@/src/lib/types'
import { canonicalUrl, languageAlternates, ogImage } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'
import ArticlePage from '@/src/components/portal/ArticlePage'

export const revalidate = 3600

export async function generateStaticParams() {
  const articles = await getArticles()
  return articles.filter((a) => a.province).map((a) => ({ province: a.province, slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; province: string; slug: string }>
}): Promise<Metadata> {
  const { lang, province, slug } = await params
  if (!isLang(lang) || !isProvince(province)) return {}
  const article = await getProvinceArticle(province, slug, lang)
  if (!article) return {}
  const title = article.seoMetadata?.title ?? article.title
  const path = canonicalPath(article)
  return {
    title,
    description: article.seoMetadata?.description ?? article.excerpt,
    alternates: { canonical: canonicalUrl(lang, path), languages: languageAlternates(path) },
    openGraph: { title, description: article.excerpt, url: canonicalUrl(lang, path), type: 'article', images: [{ url: ogImage, width: 1200, height: 630 }] },
  }
}

export default async function ProvinceArticlePage({
  params,
}: {
  params: Promise<{ lang: string; province: string; slug: string }>
}) {
  const { lang, province, slug } = await params
  if (!isLang(lang) || !isProvince(province)) notFound()
  const article = await getProvinceArticle(province, slug, lang)
  if (!article) notFound()
  return <ArticlePage article={article} lang={lang} />
}
