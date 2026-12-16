import type { Metadata } from 'next'
import ContentPage from '@/src/components/portal/ContentPage'
import { canonicalUrl, languageAlternates } from '@/src/lib/seo'
import { isLang } from '@/src/i18n'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const fr = lang === 'fr'
  const path = '/privacy'
  return {
    title: fr ? 'Politique de confidentialité — NorthStack' : 'Privacy Policy — NorthStack',
    description: fr
      ? 'Comment NorthStack collecte, utilise et protège vos renseignements personnels.'
      : 'How NorthStack collects, uses and protects your personal information.',
    alternates: { canonical: canonicalUrl(isLang(lang) ? lang : 'en', path), languages: languageAlternates(path) },
  }
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return null
  const fr = lang === 'fr'
  return (
    <ContentPage
      lang={lang}
      path="/privacy"
      crumb={fr ? 'Confidentialité' : 'Privacy'}
      kicker={fr ? 'Légal' : 'Legal'}
      title={fr ? 'Politique de confidentialité.' : 'Privacy policy.'}
      sub={fr ? 'Dernière mise à jour : janvier 2026.' : 'Last updated: January 2026.'}
      sections={
        fr
          ? [
              { h: 'Ce que nous collectons', paras: ['L’adresse courriel que vous fournissez volontairement à l’infolettre, et des données d’utilisation agrégées et anonymisées (pages consultées, appareil, province approximative). Les outils — estimateur et liste de conformité — fonctionnent entièrement dans votre navigateur : vos choix ne sont ni envoyés ni stockés sur nos serveurs.'] },
              { h: 'Comment nous l’utilisons', paras: ['Votre courriel sert uniquement à envoyer l’infolettre mensuelle. Les données d’usage agrégées nous aident à décider quels guides écrire ensuite. Nous ne vendons ni ne louons vos renseignements.'] },
              { h: 'Partage', paras: ['Nous utilisons des sous-traitants pour l’hébergement et l’envoi de courriels, qui traitent les données selon leurs propres politiques. Aucun autre partage n’a lieu, sauf obligation légale.'] },
              { h: 'Témoins', id: 'cookies', paras: ['Nous utilisons uniquement les témoins strictement nécessaires au fonctionnement du site (préférences de langue et de thème) et une mesure d’audience sans pistage individuel. Aucun témoin publicitaire ni tiers de ciblage. Vous pouvez bloquer les témoins dans votre navigateur — le site et les outils continueront de fonctionner.'] },
              { h: 'Vos droits', paras: ['Vous pouvez vous désabonner en un clic dans chaque infolettre, et demander l’accès ou la suppression de vos renseignements via la page Contact.'] },
            ]
          : [
              { h: 'What we collect', paras: ['The email address you voluntarily give the newsletter, and aggregate, anonymized usage data (pages viewed, device type, approximate province). The tools — cost estimator and compliance checklist — run entirely in your browser: your selections are never sent to or stored on our servers.'] },
              { h: 'How we use it', paras: ['Your email is used only to send the monthly briefing. Aggregated usage data helps us decide which guides to write next. We never sell or rent your information.'] },
              { h: 'Sharing', paras: ['We use processors for hosting and email delivery, which handle data under their own policies. No other sharing takes place unless legally required.'] },
              { h: 'Cookies', id: 'cookies', paras: ['We use only strictly necessary cookies (language and theme preferences) and privacy-respecting aggregate analytics. No advertising or third-party targeting cookies. You can block cookies in your browser — the site and tools will keep working.'] },
              { h: 'Your rights', paras: ['You can unsubscribe in one click from any briefing, and request access to or deletion of your information through the Contact page.'] },
            ]
      }
    />
  )
}
