import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPillar } from '@/src/lib/pillars'
import { getArticles, getGuideArticle } from '@/src/lib/articles'
import { canonicalPath } from '@/src/lib/types'
import { canonicalUrl, languageAlternates, ogImage } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'
import ArticlePage from '@/src/components/portal/ArticlePage'

export const revalidate = 3600

export async function generateStaticParams() {
  const articles = await getArticles()
  return articles.filter((a) => !a.province).map((a) => ({ pillar: a.pillar, slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; pillar: string; slug: string }>
}): Promise<Metadata> {
  const { lang, pillar, slug } = await params
  if (!isLang(lang) || !isPillar(pillar)) return {}
  const article = await getGuideArticle(pillar, slug, lang)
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

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ lang: string; pillar: string; slug: string }>
}) {
  const { lang, pillar, slug } = await params
  if (!isLang(lang) || !isPillar(pillar)) notFound()
  const article = await getGuideArticle(pillar, slug, lang)
  if (!article) notFound()
  return <ArticlePage article={article} lang={lang} />
}
