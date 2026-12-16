import type { Metadata } from 'next'
import ContentPage from '@/src/components/portal/ContentPage'
import { canonicalUrl, languageAlternates } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const fr = lang === 'fr'
  const path = '/terms'
  return {
    title: fr ? 'Conditions d’utilisation — NorthStack' : 'Terms of Use — NorthStack',
    description: fr ? 'Les conditions régissant l’utilisation du site et des outils NorthStack.' : 'The terms governing use of the NorthStack site and tools.',
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

export default async function TermsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const fr = lang === 'fr'
  return (
    <ContentPage
      lang={lang}
      path="/terms"
      crumb={fr ? 'Conditions' : 'Terms'}
      kicker={fr ? 'Légal' : 'Legal'}
      title={fr ? 'Conditions d’utilisation.' : 'Terms of use.'}
      sub={fr ? 'Dernière mise à jour : janvier 2026.' : 'Last updated: January 2026.'}
      sections={
        fr
          ? [
              { h: 'Le service', paras: ['NorthStack fournit des guides d’information et des outils interactifs gratuits pour les PME canadiennes. En utilisant le site, vous acceptez ces conditions.'] },
              { h: 'Utilisation acceptable', paras: ['Le contenu est offert pour votre usage professionnel interne. Vous pouvez partager et citer les guides avec attribution et un lien vers la source. La reproduction en masse ou la revente du contenu est interdite.'] },
              { h: 'Exactitude', paras: ['Nous vérifions les chiffres auprès des sources officielles, mais les règles changent. Le site est fourni « tel quel » — voyez l’avertissement pour les limites complètes.'] },
              { h: 'Propriété intellectuelle', paras: ['Le contenu, la marque et le code du site appartiennent à NorthStack Inc. Les marques de tiers (QuickBooks, etc.) appartiennent à leurs détenteurs respectifs.'] },
              { h: 'Modifications', paras: ['Nous pouvons modifier ces conditions; la date de mise à jour en haut de page indique la version en vigueur.'] },
            ]
          : [
              { h: 'The service', paras: ['NorthStack provides free informational guides and interactive tools for Canadian small businesses. By using the site you accept these terms.'] },
              { h: 'Acceptable use', paras: ['Content is provided for your internal business use. You may share and quote guides with attribution and a link back to the source. Bulk reproduction or resale of the content is prohibited.'] },
              { h: 'Accuracy', paras: ['We verify figures against official sources, but rules change. The site is provided "as is" — see the disclaimer for the full limits.'] },
              { h: 'Intellectual property', paras: ['Site content, branding and code are owned by NorthStack Inc. Third-party marks (QuickBooks, etc.) belong to their respective owners.'] },
              { h: 'Changes', paras: ['We may update these terms; the last-updated date at the top of the page shows the version in effect.'] },
            ]
      }
    />
  )
}
