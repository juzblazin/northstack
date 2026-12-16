import type { Metadata } from 'next'
import { UserCheck } from 'lucide-react'
import Breadcrumbs from '@/src/components/portal/Breadcrumbs'
import JsonLd from '@/src/components/portal/JsonLd'
import { breadcrumbJsonLd, canonicalUrl, languageAlternates, localePath } from '@/src/lib/seo'
import { reviewers } from '@/src/data'
import { isLang } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const fr = lang === 'fr'
  const path = '/authors'
  return {
    title: fr ? 'Auteurs et réviseurs — NorthStack' : 'Authors & Reviewers — NorthStack',
    description: fr
      ? 'L’équipe de révision de NorthStack : fiscalistes, spécialistes de la paie, technologues et rédacteurs de subventions qui vérifient chaque guide.'
      : 'The NorthStack review bench: tax practitioners, payroll specialists, technologists and grant writers who check every guide before it ships.',
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function AuthorsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const fr = lang === 'fr'
  const crumbs = [
    { name: fr ? 'Accueil' : 'Home', href: localePath(lang, '') },
    { name: fr ? 'Auteurs et réviseurs' : 'Authors & reviewers', href: localePath(lang, '/authors') },
  ]
  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <div className="font-mono text-[11.5px] tracking-[0.16em] text-electric uppercase">{fr ? 'Entreprise' : 'Company'}</div>
      <h1 className="display-xl mt-3 max-w-[820px] text-[38px] sm:text-[50px]">
        {fr ? <>Qui révise <span className="text-grad">ce que vous lisez.</span></> : <>Who reviews <span className="text-grad">what you read.</span></>}
      </h1>
      <p className="mt-5 max-w-[640px] text-[17px] leading-[1.65] text-ink-soft">
        {fr
          ? 'Chaque guide est rédigé par l’équipe éditoriale de NorthStack, puis révisé par un spécialiste du sujet. Voici les réviseurs derrière les chiffres.'
          : 'Every guide is written by the NorthStack editorial team, then checked by a subject specialist. These are the reviewers behind the numbers.'}
      </p>
      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {reviewers.map((r) => (
          <div key={r.slug} className="rounded-[24px] border border-line bg-surface p-6">
            <div className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] text-electric uppercase">
              <UserCheck className="size-4" aria-hidden="true" />
              {fr ? 'Réviseur' : 'Reviewer'}
            </div>
            <h2 className="mt-3 text-[20px] font-semibold">{r.name}</h2>
            <div className="mt-0.5 text-[13.5px] text-electric">{fr ? r.roleFr : r.role}</div>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-soft">{fr ? r.bioFr : r.bio}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
