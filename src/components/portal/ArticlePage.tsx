import Link from 'next/link'
import { Clock, CalendarDays, Zap, UserCheck, BookMarked } from 'lucide-react'
import type { Article } from '../../lib/types'
import type { Lang } from '../../i18n'
import { t } from '../../i18n'
import { articleCrumbs, articleJsonLd, breadcrumbJsonLd, faqJsonLd, localePath } from '../../lib/seo'
import { getRelatedArticles } from '../../lib/articles'
import { reviewerBySlug } from '../../data'
import Breadcrumbs from './Breadcrumbs'
import JsonLd from './JsonLd'
import PortableText from './PortableText'
import Faq from './Faq'
import LeadForm from './LeadForm'
import { ArticleCard } from './Cards'

const wrap = 'mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]'

export default async function ArticlePage({ article, lang }: { article: Article; lang: Lang }) {
  const related = await getRelatedArticles(article, lang)
  const crumbs = articleCrumbs(article, lang)
  const fr = lang === 'fr' ? article.fr : undefined
  const title = fr?.title ?? article.title
  const excerpt = fr?.excerpt ?? article.excerpt
  const body = fr?.body ?? article.body
  const faqs = fr?.faqs ?? article.faqs
  const reviewer = article.reviewedBy ? reviewerBySlug(article.reviewedBy) : undefined

  return (
    <article className={`${wrap} pt-32 pb-24`}>
      <JsonLd data={[breadcrumbJsonLd(crumbs), articleJsonLd(article, lang), faqJsonLd(faqs)]} />

      <div className="mx-auto max-w-[860px]">
        <Breadcrumbs crumbs={crumbs} />

        <header>
          <h1 className="display-xl text-[36px] sm:text-[46px] lg:text-[54px]">{title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12.5px] text-muted">
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" aria-hidden="true" />{article.publishedAt}{article.updatedAt ? ` · ${lang === 'fr' ? 'mis à jour' : 'updated'} ${article.updatedAt}` : ''}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" aria-hidden="true" />{article.readingTime} {t(lang, 'min read')}</span>
            <Link href={localePath(lang, a11yPillarHref(article))} className="rounded-full border border-line px-2.5 py-0.5 text-electric transition hover:border-primary/50">
              {article.province ? article.province.toUpperCase() : article.pillar}
            </Link>
          </div>
        </header>

        <div className="mt-9 rounded-2xl border border-primary/30 bg-primary/10 p-6">
          <div className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] text-electric uppercase">
            <Zap className="size-4" aria-hidden="true" /> {t(lang, 'Quick answer')}
          </div>
          <p className="mt-2.5 text-[16.5px] leading-[1.7] text-ink">{excerpt}</p>
        </div>

        <div className="mt-4">
          <PortableText value={body} lang={lang} />
        </div>

        {(reviewer || article.sources?.length) && (
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {reviewer && (
              <Link href={localePath(lang, '/authors')} className="group rounded-2xl border border-line bg-surface p-5 transition hover:border-primary/40">
                <div className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] text-muted uppercase">
                  <UserCheck className="size-4 text-electric" aria-hidden="true" />
                  {lang === 'fr' ? 'Révisé par' : 'Reviewed by'}
                </div>
                <div className="mt-2.5 text-[16px] font-semibold group-hover:text-electric">{reviewer.name}</div>
                <div className="mt-0.5 text-[13px] text-ink-soft">{lang === 'fr' ? reviewer.roleFr : reviewer.role}</div>
              </Link>
            )}
            {article.sources?.length ? (
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] text-muted uppercase">
                  <BookMarked className="size-4 text-electric" aria-hidden="true" />
                  {lang === 'fr' ? 'Sources officielles' : 'Official sources'}
                </div>
                <ul className="mt-2.5 flex flex-col gap-1.5">
                  {article.sources.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[13.5px] text-ink-soft underline decoration-line underline-offset-4 transition hover:text-ink">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        )}

        <section aria-labelledby="faq-heading" className="mt-14">
          <h2 id="faq-heading" className="display-lg mb-6 text-[28px] sm:text-[34px]">
            {lang === 'fr' ? <>Questions <span className="text-grad">fréquentes.</span></> : <>Common <span className="text-grad">questions.</span></>}
          </h2>
          <Faq items={faqs} />
        </section>

        <div className="mt-12">
          <LeadForm source={`article-${article.slug}`} lang={lang} />
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mx-auto mt-20 max-w-[1100px]">
          <h2 id="related-heading" className="display-lg text-[28px] sm:text-[34px]">
            {lang === 'fr' ? <>Guides <span className="text-grad">connexes.</span></> : <>Related <span className="text-grad">guides.</span></>}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ArticleCard key={r.slug} a={r} lang={lang} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}

const a11yPillarHref = (a: Article) => (a.province ? `/provinces/${a.province}` : `/guides/${a.pillar}`)
