import type { Metadata } from 'next'
import ContentPage from '@/src/components/portal/ContentPage'
import { canonicalUrl, languageAlternates } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const fr = lang === 'fr'
  const path = '/editorial-policy'
  return {
    title: fr ? 'Politique éditoriale — NorthStack' : 'Editorial Policy — NorthStack',
    description: fr
      ? 'Comment les guides NorthStack sont rédigés, vérifiés auprès des sources officielles, révisés et corrigés.'
      : 'How NorthStack guides are researched, verified against official sources, reviewed and corrected.',
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

export default async function EditorialPolicyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const fr = lang === 'fr'
  return (
    <ContentPage
      lang={lang}
      path="/editorial-policy"
      crumb={fr ? 'Politique éditoriale' : 'Editorial policy'}
      kicker={fr ? 'Entreprise' : 'Company'}
      title={fr ? 'Comment les guides sont faits.' : 'How guides get made.'}
      sub={
        fr
          ? 'Notre promesse : des réponses directes, des chiffres vérifiés auprès des sources officielles, et des corrections publiques quand on se trompe.'
          : 'Our promise: direct answers, figures verified against official sources, and public corrections when we get it wrong.'
      }
      sections={
        fr
          ? [
              { h: 'Sources primaires d’abord', paras: ['Les taux, seuils et dates limites proviennent des sources primaires : ARC, Revenu Québec, ministères provinciaux et organismes comme WorkSafeBC ou la CNESST. Chaque guide cite ses sources officielles en bas de page.'] },
              { h: 'Révision par des spécialistes', paras: ['Chaque guide est révisé par le spécialiste du sujet indiqué sur la page — fiscaliste pour la fiscalité, spécialiste paie pour les normes du travail, technologue pour les logiciels. Les réviseurs sont listés sur la page Auteurs et réviseurs.'] },
              { h: 'Exactitude et mises à jour', paras: ['Les guides sont revus quand les règles changent — budgets, hausses de salaire minimum, nouveaux programmes — et au moins une fois par an. La date « mis à jour » indique la dernière vérification des chiffres.'] },
              { h: 'Corrections', paras: ['Une erreur ? Écrivez-nous via la page Contact. Les corrections factuelles sont appliquées rapidement et la date de mise à jour est ajustée.'] },
              { h: 'Pas un avis professionnel', paras: ['Nos guides sont des points de départ pratiques, pas un avis juridique, fiscal ou comptable. Vérifiez toujours auprès de l’ARC, de Revenu Québec ou de votre conseiller avant d’agir.'] },
            ]
          : [
              { h: 'Primary sources first', paras: ['Rates, thresholds and deadlines come from primary sources: the CRA, Revenu Québec, provincial ministries and bodies like WorkSafeBC or the CNESST. Every guide cites its official sources at the bottom.'] },
              { h: 'Specialist review', paras: ['Each guide is reviewed by the subject specialist credited on the page — a tax practitioner for tax content, a payroll specialist for employment standards, a technologist for software guides. Reviewers are listed on the Authors & reviewers page.'] },
              { h: 'Accuracy and updates', paras: ['Guides are re-checked when rules change — budgets, minimum wage increases, new programs — and at least once a year. The "updated" date marks the last time the figures were verified.'] },
              { h: 'Corrections', paras: ['Spot an error? Write us through the Contact page. Factual corrections are applied promptly and the updated date is adjusted.'] },
              { h: 'Not professional advice', paras: ['Our guides are practical starting points, not legal, tax or accounting advice. Always verify with the CRA, Revenu Québec or your advisor before acting.'] },
            ]
      }
    />
  )
}
