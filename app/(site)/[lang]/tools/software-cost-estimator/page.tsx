import type { Metadata } from 'next'
import CostEstimator from '@/src/components/portal/CostEstimator'
import Breadcrumbs from '@/src/components/portal/Breadcrumbs'
import JsonLd from '@/src/components/portal/JsonLd'
import { breadcrumbJsonLd, canonicalUrl, languageAlternates, localePath } from '@/src/lib/seo'
import { isLang, tp } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const path = '/tools/software-cost-estimator'
  const l = isLang(lang) ? lang : 'en'
  return {
    title: tp(l, 'estimator', 'seoT', 'Software Cost Estimator for Canadian SMBs'),
    description: tp(l, 'estimator', 'seoD', 'Estimate your real monthly software spend: pick team size and tiers across accounting, payroll, CRM, support, hosting and design — USD and CAD totals.'),
    alternates: { canonical: canonicalUrl(l, path), languages: languageAlternates(path) },
  }
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function SoftwareCostEstimatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const crumbs = [
    { name: lang === 'fr' ? 'Accueil' : 'Home', href: localePath(lang, '') },
    { name: lang === 'fr' ? 'Outils' : 'Tools', href: localePath(lang, '/tools') },
    { name: tp(lang, 'estimator', 'crumb', 'Software Cost Estimator'), href: localePath(lang, '/tools/software-cost-estimator') },
  ]
  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="display-xl max-w-[820px] text-[38px] sm:text-[50px]">
        {tp(lang, 'estimator', 'h1a', 'What does your software stack')} <span className="text-grad">{tp(lang, 'estimator', 'h1b', 'really cost?')}</span>
      </h1>
      <p className="mt-5 max-w-[640px] text-[17px] leading-[1.65] text-ink-soft">
        {tp(lang, 'estimator', 'sub', 'Most SMBs underestimate their stack by 30–50%. Pick a tier per category, set your team size, and see the honest monthly number.')}
      </p>
      <div className="mt-12">
        <CostEstimator lang={lang} />
      </div>
    </div>
  )
}
