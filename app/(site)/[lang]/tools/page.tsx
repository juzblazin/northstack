import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calculator, ListChecks } from 'lucide-react'
import { SectionHeading } from '@/src/components/portal/Cards'
import Breadcrumbs from '@/src/components/portal/Breadcrumbs'
import JsonLd from '@/src/components/portal/JsonLd'
import { breadcrumbJsonLd, canonicalUrl, languageAlternates, localePath } from '@/src/lib/seo'
import { isLang, tp } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const path = '/tools'
  const l = isLang(lang) ? lang : 'en'
  return {
    title: tp(l, 'toolsIndex', 'seoT', 'Free Tools for Canadian SMBs'),
    description: tp(l, 'toolsIndex', 'seoD', 'Free interactive tools for Canadian small businesses: a software cost estimator and a provincial compliance checklist for BC, Alberta, Ontario and Quebec.'),
    alternates: { canonical: canonicalUrl(l, path), languages: languageAlternates(path) },
  }
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function ToolsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const tools = [
    {
      href: '/tools/software-cost-estimator',
      I: Calculator,
      title: tp(lang, 'toolsIndex', 'estimatorT', 'Software Cost Estimator'),
      desc: tp(lang, 'toolsIndex', 'estimatorD', 'Stack your team size against accounting, payroll, CRM and hosting tiers to see the real monthly number — in USD and CAD.'),
    },
    {
      href: '/tools/tax-compliance-checklist',
      I: ListChecks,
      title: tp(lang, 'toolsIndex', 'checklistT', 'Provincial Compliance Checklist'),
      desc: tp(lang, 'toolsIndex', 'checklistD', 'Registration, payroll and annual filing tasks for your province — check them off, copy them out, stay onside.'),
    },
  ]
  const crumbs = [
    { name: lang === 'fr' ? 'Accueil' : 'Home', href: localePath(lang, '') },
    { name: tp(lang, 'toolsIndex', 'k', 'Tools'), href: localePath(lang, '/tools') },
  ]
  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <SectionHeading
        as="h1"
        kicker={tp(lang, 'toolsIndex', 'k', 'Free tools')}
        title={tp(lang, 'toolsIndex', 't', 'Useful beats downloadable.')}
        sub={tp(lang, 'toolsIndex', 's', 'Small interactive tools that answer a question in under a minute — no signup wall to try them.')}
      />
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={localePath(lang, tool.href)}
            className="group flex flex-col rounded-[28px] border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/20 text-electric">
              <tool.I className="size-5" aria-hidden="true" />
            </span>
            <h2 className="display-lg mt-5 text-[26px]">{tool.title}</h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-soft">{tool.desc}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[13.5px] font-semibold text-ink">
              {tp(lang, 'toolsIndex', 'openTool', 'Open tool')} <ArrowRight className="size-3.5 text-primary" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
