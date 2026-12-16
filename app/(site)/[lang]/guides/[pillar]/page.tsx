import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isPillar, pillarKeys, pillars } from '@/src/lib/pillars'
import { getArticlesByPillar } from '@/src/lib/articles'
import { ArticleCard, SectionHeading } from '@/src/components/portal/Cards'
import Breadcrumbs from '@/src/components/portal/Breadcrumbs'
import JsonLd from '@/src/components/portal/JsonLd'
import { breadcrumbJsonLd, canonicalUrl, languageAlternates, localePath } from '@/src/lib/seo'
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
  const fr = lang === 'fr' && p.fr
  const path = `/guides/${pillar}`
  return {
    title: fr ? p.fr!.seoTitle : p.seoTitle,
    description: fr ? p.fr!.seoDescription : p.seoDescription,
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function PillarPage({ params }: { params: Promise<{ lang: string; pillar: string }> }) {
  const { lang, pillar } = await params
  if (!isLang(lang) || !isPillar(pillar)) notFound()
  const p = pillars[pillar]
  const fr = lang === 'fr' ? p.fr : undefined
  const title = fr?.title ?? p.title
  const articles = await getArticlesByPillar(pillar, lang)
  const crumbs = [
    { name: lang === 'fr' ? 'Accueil' : 'Home', href: localePath(lang, '') },
    { name: 'Guides', href: localePath(lang, '/guides') },
    { name: title, href: localePath(lang, `/guides/${pillar}`) },
  ]

  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <SectionHeading as="h1" kicker={lang === 'fr' ? 'Pilier de guides' : 'Guide pillar'} title={title} sub={fr?.description ?? p.description} />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} a={a} lang={lang} showPillar={false} />
        ))}
      </div>
      {articles.length === 0 && (
        <p className="mt-14 rounded-2xl border border-line bg-surface p-8 text-[15px] text-ink-soft">
          {lang === 'fr'
            ? 'Les guides de ce pilier sont en cours de rédaction — abonnez-vous ci-dessous et nous vous les enverrons à leur parution.'
            : 'Guides for this pillar are being written now — subscribe below and we\u2019ll send them as they ship.'}
        </p>
      )}

      <div className="mx-auto mt-16 max-w-[720px]">
        <LeadForm source={`pillar-${pillar}`} lang={lang} />
      </div>
    </div>
  )
}
