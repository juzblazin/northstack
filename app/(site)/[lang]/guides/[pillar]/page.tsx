import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPillar, pillarKeys, pillars } from '@/src/lib/pillars'
import { getArticlesByPillar } from '@/src/lib/articles'
import { ArticleCard, SectionHeading } from '@/src/components/portal/Cards'
import Breadcrumbs from '@/src/components/portal/Breadcrumbs'
import JsonLd from '@/src/components/portal/JsonLd'
import { breadcrumbJsonLd, canonicalUrl, languageAlternates } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'
import LeadForm from '@/src/components/portal/LeadForm'

export const revalidate = 3600

export function generateStaticParams() {
  return pillarKeys.map((pillar) => ({ pillar }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; pillar: string }> }): Promise<Metadata> {
  const { lang, pillar } = await params
  if (!isPillar(pillar)) return {}
  const p = pillars[pillar]
  const path = `/guides/${pillar}`
  return {
    title: p.seoTitle,
    description: p.seoDescription,
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function PillarPage({ params }: { params: Promise<{ lang: string; pillar: string }> }) {
  const { lang, pillar } = await params
  if (!isLang(lang) || !isPillar(pillar)) notFound()
  const p = pillars[pillar]
  const articles = await getArticlesByPillar(pillar)
  const crumbs = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Guides', href: `/${lang}/guides` },
    { name: p.title, href: `/${lang}/guides/${pillar}` },
  ]

  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <SectionHeading kicker="Guide pillar" title={p.title} sub={p.description} />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} a={a} lang={lang} showPillar={false} />
        ))}
      </div>
      {articles.length === 0 && (
        <p className="mt-14 rounded-2xl border border-line bg-surface p-8 text-[15px] text-ink-soft">
          Guides for this pillar are being written now — subscribe below and we&apos;ll send them as they ship.
        </p>
      )}

      <div className="mx-auto mt-16 max-w-[720px]">
        <LeadForm source={`pillar-${pillar}`} />
      </div>
    </div>
  )
}
