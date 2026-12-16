import type { Metadata } from 'next'
import ContentPage from '@/src/components/portal/ContentPage'
import { canonicalUrl, languageAlternates } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const fr = lang === 'fr'
  const path = '/about'
  return {
    title: fr ? 'À propos de NorthStack' : 'About NorthStack',
    description: fr
      ? 'NorthStack publie des guides clairs et des outils gratuits pour les PME canadiennes : fiscalité, logiciels, opérations et financement.'
      : 'NorthStack publishes plain-English guides and free tools for Canadian small businesses: tax, software, operations and funding.',
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const fr = lang === 'fr'
  return (
    <ContentPage
      lang={lang}
      path="/about"
      crumb={fr ? 'À propos' : 'About'}
      kicker={fr ? 'Entreprise' : 'Company'}
      title={fr ? 'Des réponses, pas du bruit.' : 'Answers, not noise.'}
      sub={
        fr
          ? 'NorthStack est un portail de ressources indépendant pour les PME canadiennes — des guides qui répondent directement et des outils qui font les calculs.'
          : 'NorthStack is an independent resource portal for Canadian small businesses — guides that answer directly and tools that do the math.'
      }
      sections={
        fr
          ? [
              { h: 'Ce que nous couvrons', paras: ['Quatre piliers : fiscalité et conformité, logiciels et stack, opérations et RH, financement et croissance. Chaque guide mène avec une réponse claire, puis approfondit avec les règles provinciales qui s’appliquent vraiment.'] },
              { h: 'Comment nous travaillons', paras: ['Chaque chiffre, seuil et date limite est vérifié auprès de sources officielles — ARC, Revenu Québec, ministères provinciaux — et révisé par un spécialiste du sujet avant publication. Notre politique éditoriale détaille le processus.'] },
              { h: 'Le modèle', paras: ['Tout le contenu et les deux outils sont gratuits, sans mur d’inscription. L’infolettre mensuelle optionnelle envoie les nouveaux guides à leur parution.'] },
            ]
          : [
              { h: 'What we cover', paras: ['Four pillars: tax & compliance, software & stack, operations & HR, and funding & growth. Every guide leads with a plain-English answer, then goes deep on the provincial rules that actually apply.'] },
              { h: 'How we work', paras: ['Every rate, threshold and deadline is checked against official sources — CRA, Revenu Québec, provincial ministries — and reviewed by a subject specialist before it ships. Our editorial policy describes the process in detail.'] },
              { h: 'The model', paras: ['All content and both tools are free, with no signup wall. The optional monthly briefing just sends you new guides as they publish.'] },
            ]
      }
    />
  )
}
