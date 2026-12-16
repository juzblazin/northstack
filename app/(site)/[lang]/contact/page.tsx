import type { Metadata } from 'next'
import ContentPage from '@/src/components/portal/ContentPage'
import { canonicalUrl, languageAlternates } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const fr = lang === 'fr'
  const path = '/contact'
  return {
    title: fr ? 'Contactez NorthStack' : 'Contact NorthStack',
    description: fr
      ? 'Contactez l’équipe éditoriale de NorthStack : corrections, suggestions de sujets et questions sur nos guides et outils pour PME canadiennes.'
      : 'Reach the NorthStack editorial team: corrections, topic suggestions and questions about our Canadian SMB guides and tools.',
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const fr = lang === 'fr'
  return (
    <ContentPage
      lang={lang}
      path="/contact"
      crumb="Contact"
      kicker={fr ? 'Entreprise' : 'Company'}
      title={fr ? 'Parlez-nous de votre entreprise.' : 'Tell us about your business.'}
      sub={
        fr
          ? 'Une question sur un guide, une correction à signaler, ou un sujet que vous aimeriez qu’on couvre ? Écrivez-nous.'
          : 'A question about a guide, a correction to flag, or a topic you’d like us to cover? Write to us.'
      }
      sections={
        fr
          ? [
              { h: 'Corrections et mises à jour', paras: ['Un taux ou un seuil a changé, ou vous avez repéré une erreur ? C’est notre priorité — indiquez l’URL du guide et la source officielle si possible.'] },
              { h: 'Suggestions de sujets', paras: ['Dites-nous ce que vous cherchez et ne trouvez nulle part — les questions des lecteurs orientent directement le calendrier éditorial.'] },
              { h: 'Nous joindre', paras: ['Écrivez à hello@northstacking.com. Nous lisons tout et répondons aux corrections sous quelques jours ouvrables.'] },
            ]
          : [
              { h: 'Corrections and updates', paras: ['A rate or threshold changed, or you spotted an error? That’s our top priority — include the guide URL and the official source if you can.'] },
              { h: 'Topic suggestions', paras: ['Tell us what you’re searching for and can’t find anywhere — reader questions directly shape the editorial calendar.'] },
              { h: 'Reach us', paras: ['Write to hello@northstacking.com. We read everything and respond to corrections within a few business days.'] },
            ]
      }
    />
  )
}
