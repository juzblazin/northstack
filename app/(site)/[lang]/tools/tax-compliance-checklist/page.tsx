import type { Metadata } from 'next'
import ComplianceChecklist from '@/src/components/portal/ComplianceChecklist'
import Breadcrumbs from '@/src/components/portal/Breadcrumbs'
import JsonLd from '@/src/components/portal/JsonLd'
import { breadcrumbJsonLd, canonicalUrl, languageAlternates, localePath } from '@/src/lib/seo'
import { isProvince } from '@/src/lib/provinces'
import { isLang, tp } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const path = '/tools/tax-compliance-checklist'
  const l = isLang(lang) ? lang : 'en'
  return {
    title: tp(l, 'checklist', 'seoT', 'Provincial Compliance Checklist for Canadian SMBs'),
    description: tp(l, 'checklist', 'seoD', 'Interactive compliance checklist by province: registration, payroll and annual filing tasks for BC, Alberta, Ontario and Quebec small businesses.'),
    alternates: { canonical: canonicalUrl(l, path), languages: languageAlternates(path) },
  }
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function TaxComplianceChecklistPage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ province?: string }>
}) {
  const { lang } = await params
  const { province } = await searchParams
  if (!isLang(lang)) return null
  const initialProvince = province && isProvince(province) ? province : undefined
  const crumbs = [
    { name: lang === 'fr' ? 'Accueil' : 'Home', href: localePath(lang, '') },
    { name: lang === 'fr' ? 'Outils' : 'Tools', href: localePath(lang, '/tools') },
    { name: tp(lang, 'checklist', 'crumb', 'Tax Compliance Checklist'), href: localePath(lang, '/tools/tax-compliance-checklist') },
  ]
  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="display-xl max-w-[820px] text-[38px] sm:text-[50px]">
        {tp(lang, 'checklist', 'h1a', 'Stay onside in')} <span className="text-grad">{tp(lang, 'checklist', 'h1b', 'your province.')}</span>
      </h1>
      <p className="mt-5 max-w-[640px] text-[17px] leading-[1.65] text-ink-soft">
        {tp(lang, 'checklist', 'sub', 'Every registration, payroll body and annual filing your province expects — in one checkable list. Not legal advice; a very good starting point.')}
      </p>
      <div className="mt-12">
        <ComplianceChecklist lang={lang} initialProvince={initialProvince} />
      </div>
    </div>
  )
}
