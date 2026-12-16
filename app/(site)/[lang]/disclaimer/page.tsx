import type { Metadata } from 'next'
import ContentPage from '@/src/components/portal/ContentPage'
import { canonicalUrl, languageAlternates } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const fr = lang === 'fr'
  const path = '/disclaimer'
  return {
    title: fr ? 'Avertissement — NorthStack' : 'Disclaimer — NorthStack',
    description: fr
      ? 'Les guides NorthStack sont informatifs — pas un avis juridique, fiscal ou comptable. Lisez l’avertissement complet.'
      : 'NorthStack guides are informational — not legal, tax or accounting advice. Read the full disclaimer.',
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

export default async function DisclaimerPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const fr = lang === 'fr'
  return (
    <ContentPage
      lang={lang}
      path="/disclaimer"
      crumb={fr ? 'Avertissement' : 'Disclaimer'}
      kicker={fr ? 'Légal' : 'Legal'}
      title={fr ? 'Avertissement.' : 'Disclaimer.'}
      sub={fr ? 'Dernière mise à jour : janvier 2026.' : 'Last updated: January 2026.'}
      sections={
        fr
          ? [
              { h: 'Contenu informatif seulement', paras: ['Les guides et outils NorthStack sont des ressources éducatives. Ils ne constituent pas un avis juridique, fiscal, comptable ou professionnel, et ne créent aucune relation conseiller–client.'] },
              { h: 'Vérifiez avant d’agir', paras: ['Les taux, seuils et règles fiscales changent avec les budgets fédéraux et provinciaux. Vérifiez toujours les chiffres auprès de la source officielle — ARC, Revenu Québec ou le ministère concerné — et consultez un professionnel qualifié pour votre situation précise.'] },
              { h: 'Estimations des outils', paras: ['L’estimateur de coûts utilise les prix affichés des fournisseurs à titre indicatif; les prix réels varient selon les promotions, le volume et la facturation annuelle. La liste de conformité est un point de départ général, pas une liste exhaustive adaptée à votre entreprise.'] },
              { h: 'Limitation de responsabilité', paras: ['Dans toute la mesure permise par la loi, NorthStack Inc. décline toute responsabilité pour les décisions prises sur la base du contenu du site.'] },
            ]
          : [
              { h: 'Informational content only', paras: ['NorthStack guides and tools are educational resources. They are not legal, tax, accounting or professional advice, and they create no advisor–client relationship.'] },
              { h: 'Verify before acting', paras: ['Tax rates, thresholds and rules change with federal and provincial budgets. Always verify figures against the official source — the CRA, Revenu Québec or the relevant ministry — and consult a qualified professional for your specific situation.'] },
              { h: 'Tool estimates', paras: ['The cost estimator uses vendors’ published list prices for illustration; real prices vary with promotions, volume and annual billing. The compliance checklist is a general starting point, not an exhaustive list tailored to your business.'] },
              { h: 'Limitation of liability', paras: ['To the fullest extent permitted by law, NorthStack Inc. disclaims all liability for decisions made based on site content.'] },
            ]
      }
    />
  )
}
