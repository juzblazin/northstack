import type { Metadata } from 'next'
import ComplianceChecklist from '@/src/components/portal/ComplianceChecklist'
import Breadcrumbs from '@/src/components/portal/Breadcrumbs'
import JsonLd from '@/src/components/portal/JsonLd'
import { breadcrumbJsonLd, canonicalUrl, languageAlternates } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const path = '/tools/tax-compliance-checklist'
  return {
    title: 'Provincial Compliance Checklist for Canadian SMBs',
    description:
      'Interactive compliance checklist by province: registration, payroll and annual filing tasks for BC, Alberta, Ontario and Quebec small businesses.',
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function TaxComplianceChecklistPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const crumbs = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Tools', href: `/${lang}/tools` },
    { name: 'Tax Compliance Checklist', href: `/${lang}/tools/tax-compliance-checklist` },
  ]
  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="display-xl max-w-[820px] text-[38px] sm:text-[50px]">
        Stay onside in <span className="text-grad">your province.</span>
      </h1>
      <p className="mt-5 max-w-[640px] text-[17px] leading-[1.65] text-ink-soft">
        Every registration, payroll body and annual filing your province expects — in one checkable list. Not legal advice; a very good starting point.
      </p>
      <div className="mt-12">
        <ComplianceChecklist />
      </div>
    </div>
  )
}
