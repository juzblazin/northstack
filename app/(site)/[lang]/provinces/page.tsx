import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { localizeProvince, provinces, provinceCodes } from '@/src/lib/provinces'
import { SectionHeading } from '@/src/components/portal/Cards'
import Breadcrumbs from '@/src/components/portal/Breadcrumbs'
import JsonLd from '@/src/components/portal/JsonLd'
import { breadcrumbJsonLd, canonicalUrl, languageAlternates, localePath } from '@/src/lib/seo'
import { isLang, tp, type Lang } from '@/src/i18n'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const path = '/provinces'
  const l = isLang(lang) ? lang : 'en'
  return {
    title: tp(l, 'provincesIndex', 'seoT', 'Provincial Guides — BC, Alberta, Ontario & Quebec'),
    description: tp(l, 'provincesIndex', 'seoD', 'Province-specific guides for Canadian SMBs: sales tax systems, corporate rates, payroll bodies and grant programs in BC, Alberta, Ontario and Quebec.'),
    alternates: { canonical: canonicalUrl(l, path), languages: languageAlternates(path) },
  }
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function ProvincesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const crumbs = [
    { name: lang === 'fr' ? 'Accueil' : 'Home', href: localePath(lang, '') },
    { name: 'Provinces', href: localePath(lang, '/provinces') },
  ]
  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <SectionHeading
        as="h1"
        kicker={tp(lang, 'provincesIndex', 'k', 'Geo hubs')}
        title={tp(lang, 'provincesIndex', 't', 'Rules change at the border.')}
        sub={tp(lang, 'provincesIndex', 's', 'Tax rates, payroll bodies and grant programs are provincial. Pick your province for the rules and guides that actually apply to you.')}
      />

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {provinceCodes.map((c) => (
          <ProvinceCard key={c} code={c} lang={lang} />
        ))}
      </div>
    </div>
  )
}

function ProvinceCard({ code, lang }: { code: (typeof provinceCodes)[number]; lang: Lang }) {
  const p = localizeProvince(provinces[code], lang)
  return (
    <Link
      href={localePath(lang, `/provinces/${code}`)}
      className="group flex flex-col rounded-[28px] border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
    >
      <div className="flex items-baseline justify-between">
        <h2 className="display-lg text-[28px]">{p.name}</h2>
        <span className="font-mono text-[12px] tracking-[0.14em] text-electric uppercase">{code}</span>
      </div>
      <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-soft">{p.blurb}</p>
      <div className="mt-5 grid grid-cols-3 gap-3 text-[12.5px]">
        <div className="rounded-xl border border-line bg-white/[0.02] p-3 light:bg-black/[0.03]">
          <div className="text-muted">{tp(lang, 'provincesIndex', 'salesTax', 'Sales tax')}</div>
          <div className="mt-1 font-semibold">{p.salesTax.rate}</div>
        </div>
        <div className="rounded-xl border border-line bg-white/[0.02] p-3 light:bg-black/[0.03]">
          <div className="text-muted">{tp(lang, 'provincesIndex', 'smallBiz', 'Small biz rate')}</div>
          <div className="mt-1 font-semibold">{p.smallBizRate}</div>
        </div>
        <div className="rounded-xl border border-line bg-white/[0.02] p-3 light:bg-black/[0.03]">
          <div className="text-muted">{tp(lang, 'provincesIndex', 'minWage', 'Min wage')}</div>
          <div className="mt-1 font-semibold">{p.minWage}</div>
        </div>
      </div>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13.5px] font-semibold text-ink">
        {tp(lang, 'provincesIndex', 'openHub', 'Open hub')} <ArrowRight className="size-3.5 text-primary" aria-hidden="true" />
      </span>
    </Link>
  )
}
