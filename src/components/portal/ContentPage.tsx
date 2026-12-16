import Breadcrumbs from './Breadcrumbs'
import JsonLd from './JsonLd'
import { breadcrumbJsonLd, localePath, type Crumb } from '../../lib/seo'
import type { Lang } from '../../i18n'

export interface ContentSection {
  h: string
  paras: string[]
  id?: string
}

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default function ContentPage({
  lang,
  path,
  crumb,
  kicker,
  title,
  sub,
  sections,
}: {
  lang: Lang
  path: string
  crumb: string
  kicker?: string
  title: string
  sub?: string
  sections: ContentSection[]
}) {
  const crumbs: Crumb[] = [
    { name: lang === 'fr' ? 'Accueil' : 'Home', href: localePath(lang, '') },
    { name: crumb, href: localePath(lang, path) },
  ]
  return (
    <div className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs crumbs={crumbs} />
      <div className="max-w-[820px]">
        {kicker && <div className="font-mono text-[11.5px] tracking-[0.16em] text-electric uppercase">{kicker}</div>}
        <h1 className="display-xl mt-3 text-[38px] sm:text-[50px]">{title}</h1>
        {sub && <p className="mt-5 max-w-[640px] text-[17px] leading-[1.65] text-ink-soft">{sub}</p>}
        {sections.map((s) => (
          <section key={s.h} id={s.id} className="mt-12 scroll-mt-28">
            <h2 className="display-lg text-[24px] sm:text-[28px]">{s.h}</h2>
            {s.paras.map((para, i) => (
              <p key={i} className="mt-4 text-[15.5px] leading-[1.75] text-ink-soft">{para}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
