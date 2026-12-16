import { HavenMark, Logo } from '../components/ui'
import { brand, footerCols, legal } from '../data'
import { t, type Lang } from '../i18n'

export function Footer({ lang }: { lang: Lang }) {
  const p = lang === 'fr' ? '/fr' : ''
  const other = lang === 'fr' ? '/' : '/fr'
  return (
    <footer className="relative mt-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]">
        <div className="wavy-line" />
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center">
          <Logo className="text-[26px]" href={p || '/'} />
          <p className="text-[17px] text-ink-soft md:ml-8">{lang === 'fr' ? brand.taglineFr : brand.tagline}</p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-10 sm:grid-cols-4">
          {footerCols.map((c) => (
            <div key={c.h}>
              <div className="text-[17px] font-semibold">{t(lang, c.h)}</div>
              <ul className="mt-5 flex flex-col gap-3">{c.l.map((l) => <li key={l.t}><a href={p + l.href} className="text-[14.5px] text-ink-soft transition hover:text-ink">{t(lang, l.t)}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line py-8 text-[14px] text-ink-soft lg:flex-row lg:items-center">
          <span>{brand.copyright}</span>
          <div className="flex flex-wrap gap-x-4 gap-y-2 lg:mx-auto">{legal.map((l) => <a key={l.t} href={p + l.href} className="hover:text-ink">{t(lang, l.t)}</a>)}</div>
          <a href={other} className="hover:text-ink">{lang === 'fr' ? 'English' : 'Français'}</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] items-center gap-[4vw] px-5 pt-10 pb-0 text-white/[0.05] select-none sm:px-10 lg:px-[100px] light:text-ink" aria-hidden="true">
        <HavenMark className="size-[12vw] max-h-[180px] max-w-[180px] shrink-0" />
        <span className="font-display text-[clamp(64px,14.5vw,220px)] leading-[0.8] font-extrabold tracking-[-0.02em] uppercase">NorthStack</span>
      </div>
    </footer>
  )
}
