import type { ArticleFr } from './types'
import { p, h2, li, callout, table, cta } from './blocks'

export const articleFr: Record<string, ArticleFr> = {
  'sred-tax-credits-canadian-smb': {
    title: 'Crédits d’impôt SR&ED pour les PME canadiennes : ce qui est admissible',
    excerpt:
      'Le crédit d’impôt SR&ED offre aux sociétés privées sous contrôle canadien un crédit d’impôt à l’investissement remboursable de 35 % sur les premiers 6 M$ de dépenses de R-D admissibles — et 15 % non remboursable au-delà. Si votre équipe résout des problèmes techniques dont le résultat est incertain, vous y êtes probablement admissible.',
    body: [
      h2('Ce qui compte réellement comme SR&ED'),
      p('Le CRA recherche une investigation systématique menée pour résoudre une incertitude technologique. Les corrections de bogues de routine, les refontes cosmétiques et la saisie de données ne sont pas admissibles. Le prototypage d’un nouvel algorithme, l’ingénierie pour contourner une limite de plateforme ou l’expérimentation dont le résultat était réellement incertain le sont généralement.'),
      callout('Le critère n’est pas la réussite du projet — c’est l’incapacité de professionnels compétents à prévoir le résultat à l’avance. Les expériences ratées génèrent quand même des dépenses admissibles.', 'tip', 'Le travail raté compte'),
      h2('Taux de crédit : SPCC vs autres sociétés'),
      table(
        ['Type de demandeur', 'Premiers 6 M$ de dépenses', 'Au-delà de 6 M$', 'Remboursable ?'],
        [
          ['SPCC (société privée sous contrôle canadien)', '35 %', '15 %', 'Oui — remboursable pour la plupart des SPCC'],
          ['Société publique canadienne admissible', '35 %', '15 %', 'Non — non remboursable'],
          ['Autre société / sous contrôle étranger', '15 %', '15 %', 'Non — réduit seulement l’impôt à payer'],
          ['Particuliers / sociétés de personnes', '15 %', '15 %', 'Partiellement'],
        ]
      ),
      callout('La limite de dépenses de 6 M$ s’applique aux années d’imposition commençant après le 15 décembre 2024 (3 M$ avant). Elle diminue progressivement lorsque le capital imposable utilisé au Canada de l’année précédente passe de 15 M$ à 75 M$, et doit être partagée entre sociétés associées.', 'info', 'Limite et plafonnement'),
      h2('Dépenses admissibles'),
      li('Salaires et traitements des employés qui exécutent ou supervisent directement la R-D'),
      li('Matériaux consommés ou transformés dans l’expérimentation'),
      li('80 % des paiements à des sous-traitants sans lien de dépendance qui réalisent des travaux SR&ED pour votre compte'),
      li('Frais généraux selon la méthode forfaitaire (55 % des salaires directs) ou la méthode traditionnelle détaillée'),
      li('Dépenses en capital pour des biens amortissables acquis après le 15 décembre 2024 — rétablies comme dépenses admissibles par le budget de 2025'),
      h2('Les erreurs qui déclenchent des examens'),
      p('Les trois problèmes les plus fréquents : réclamer le salaire entier d’un employé plutôt que ses heures réelles de R-D, produire la demande sans documentation contemporaine (feuilles de temps, commits, journaux d’essais) et décrire un objectif commercial plutôt qu’une incertitude technologique dans la déclaration T661.'),
      callout('Tenez un journal léger tout au long de l’année — expériences datées, hypothèses et résultats. Reconstituer un an de travail au moment de la déclaration, c’est là que les demandes s’effondrent.', 'warn', 'L’habitude de documentation'),
      h2('Cumul avec les crédits provinciaux'),
      p('La Colombie-Britannique offre un crédit remboursable supplémentaire de 10 % aux SPCC, le Québec offre son crédit d’impôt sur les salaires en R-D, et la plupart des provinces ont des programmes parallèles. Un bassin de salaires admissibles de 200 000 $ en C.-B. peut rapporter environ 95 000 $ combinés — avant toute subvention associée.'),
      cta('Vous faites de la R-D au Canada ?', 'Nous aidons les PME à structurer des demandes SR&ED qui résistent à l’examen — habitudes de documentation, exposés défendables, répartitions propres.', 'Contactez-nous', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Une entreprise en démarrage sans revenus peut-elle demander le crédit SR&ED ?', a: 'Oui — c’est tout l’intérêt du crédit remboursable. Une SPCC sans impôt à payer reçoit quand même le crédit de 35 % en remboursement comptant.' },
      { q: 'Le travail pour des clients compte-t-il ?', a: 'Seulement si votre entreprise assume le risque technique. Si un client vous paie pour résoudre l’incertitude et conserve la propriété intellectuelle, c’est généralement sa demande, pas la vôtre.' },
      { q: 'Jusqu’à combien de temps en arrière puis-je réclamer ?', a: 'La demande SR&ED se produit avec votre T2, jusqu’à 18 mois après la fin de l’année d’imposition pour les sociétés. Si vous ratez ce délai, l’année est perdue.' },
      { q: 'Le développement logiciel est-il admissible ?', a: 'Souvent, oui — lorsqu’il comporte une véritable incertitude technologique. Une nouvelle architecture, des contraintes de performance ou des problèmes d’intégration que personne n’a résolus peuvent être admissibles ; le travail CRUD de routine ne l’est pas.' },
    ],
    seoMetadata: {
      title: 'Crédits SR&ED pour les PME canadiennes : taux et admissibilité',
      description: 'Ce qui est admissible au SR&ED, le crédit remboursable de 35 % des SPCC, les dépenses, le cumul provincial et la documentation qui résiste à un examen.',
    },
  },
  'gst-pst-hst-sales-tax-provinces': {
    title: 'TPS, TVP, TVH et TVQ : percevoir les taxes de vente dans les provinces canadiennes',
    excerpt:
      'Vous devez vous inscrire à la TPS/TVH dès que vos revenus taxables mondiaux dépassent 30 000 $ dans un trimestre ou quatre trimestres consécutifs. Le taux à percevoir dépend de la province du client — pas de la vôtre — et le Québec gère une inscription à la TVQ distincte par Revenu Québec.',
    body: [
      h2('Les quatre régimes de taxes de vente'),
      table(
        ['Province', 'Régime', 'Taux', 'Administrée par'],
        [
          ['Alberta, Territoires', 'TPS seulement', '5 %', 'CRA'],
          ['Colombie-Britannique', 'TPS + TVP', '5 % + 7 %', 'CRA + C.-B.'],
          ['Ontario', 'TVH', '13 %', 'CRA'],
          ['Québec', 'TPS + TVQ', '5 % + 9,975 %', 'CRA + Revenu Québec'],
          ['Saskatchewan', 'TPS + TVP', '5 % + 6 %', 'CRA + Sask.'],
          ['Manitoba', 'TPS + TVD', '5 % + 7 %', 'CRA + Man.'],
          ['Nouvelle-Écosse', 'TVH', '14 %', 'CRA'],
          ['N.-B., Î.-P.-É., T.-N.', 'TVH', '15 %', 'CRA'],
        ]
      ),
      h2('Lieu de fourniture : le taux à appliquer'),
      p('Pour les biens, le taux suit le lieu de livraison. Pour les services et les produits numériques, il suit généralement l’adresse du client. Un pigiste de Vancouver qui facture un client de Toronto perçoit 13 % de TVH, pas 5 % de TPS.'),
      callout('Les plateformes de commerce électronique et la plupart des outils de facturation peuvent attribuer automatiquement la taxe selon la province du client — configurez la grille fiscale une fois et vérifiez quelques factures par trimestre.', 'tip', 'Laissez l’outil faire le travail'),
      h2('La règle du petit fournisseur de 30 000 $'),
      p('Sous le seuil, vous pouvez éviter complètement l’inscription, ou vous inscrire volontairement pour demander des crédits de taxe sur les intrants sur vos achats. L’inscription volontaire devient généralement rentable dès que vous dépensez de façon significative en intrants taxables — logiciels, équipement, sous-traitants qui facturent la TPS.'),
      h2('Les inscriptions à la TVP sont distinctes'),
      p('La Colombie-Britannique, la Saskatchewan et le Manitoba exigent chacun leur propre inscription provinciale, et la plupart exigent désormais que les vendeurs hors province s’inscrivent dès qu’ils font des ventes taxables dans la province — même sans présence physique. Le régime d’inscription désignée de la TVQ fonctionne de la même façon pour les vendeurs à distance.'),
      callout('Si vous vendez un produit SaaS partout au Canada, vous pourriez avoir besoin de quatre inscriptions distinctes : TPS/TVH auprès du CRA, plus des comptes TVP/TVQ en Colombie-Britannique, en Saskatchewan, au Manitoba et auprès de Revenu Québec.', 'warn', 'Règles pour vendeurs à distance'),
      cta('Vous ne savez pas quelles inscriptions il vous faut ?', 'Notre liste de vérification de conformité provinciale associe chaque inscription à votre province et à votre modèle de revenus.', 'Lancer la liste de vérification', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Dois-je facturer des taxes de vente aux clients américains ou internationaux ?', a: 'Les exportations sont généralement détaxées — vous facturez 0 %, mais vous déclarez quand même la vente et conservez vos crédits de taxe sur les intrants.' },
      { q: 'Que se passe-t-il si j’oublie de m’inscrire après 30 000 $ ?', a: 'Le CRA peut établir une cotisation rétroactive pour la TPS/TVH que vous auriez dû percevoir — vous la payez de votre poche, plus les intérêts et les pénalités.' },
      { q: 'Les travailleurs indépendants doivent-ils s’inscrire ?', a: 'La même règle de 30 000 $ s’applique aux entreprises individuelles et aux sous-traitants. La plupart des consultants constitués en société s’inscrivent immédiatement pour récupérer les CTI.' },
      { q: 'La TVQ s’ajoute-t-elle à la TPS ?', a: 'La TVQ de 9,975 % s’applique au prix de vente excluant la TPS (depuis 2013, il n’y a plus de taxe sur la taxe).' },
    ],
    seoMetadata: {
      title: 'TPS, TVP, TVH et TVQ au Canada : règles de taxes par province',
      description: 'Quelle taxe de vente percevoir dans chaque province canadienne, le seuil de petit fournisseur de 30 000 $, les règles de lieu de fourniture et les inscriptions TVP/TVQ.',
    },
  },
  'cloud-hosting-under-50-canadian-smb': {
    title: 'Meilleur hébergement infonuagique pour les PME canadiennes à moins de 50 $/mois',
    excerpt:
      'Une pile réaliste pour PME canadienne — VPS, base de données gérée, stockage d’objets, sauvegardes et CDN — coûte de 30 à 48 $ US par mois chez Hetzner, DigitalOcean ou les régions canadiennes d’OVH. Le hic : la facturation en CAD est rare, alors prévoyez une marge de conversion USD de 40 %.',
    body: [
      h2('Une pile réaliste à moins de 50 $'),
      table(
        ['Composant', 'Choix typique', 'Coût mensuel (USD)'],
        [
          ['VPS / serveur d’application', 'Hetzner CX22 ou DO Basic 2 Go', '4–12 $'],
          ['Base de données gérée', 'Postgres gérée DO (ou auto-hébergée)', '0–15 $'],
          ['Stockage d’objets', 'Backblaze B2 / Cloudflare R2', '1–5 $'],
          ['CDN + WAF', 'Cloudflare gratuit ou Pro', '0–20 $'],
          ['Sauvegardes', 'Instantanés du fournisseur', '1–3 $'],
          ['Envoi de courriels', 'Forfait gratuit d’un fournisseur transactionnel', '0 $'],
        ]
      ),
      p('Total : environ 25 à 48 $ US selon le degré d’autogestion. Auto-héberger Postgres sur le même VPS est le levier le plus puissant — cela échange un peu de risque opérationnel contre 15 $/mois d’économies.'),
      h2('Les régions canadiennes qui comptent'),
      p('Si vos clients sont canadiens ou si vos données sont assujetties à des exigences de résidence, choisissez un fournisseur avec des régions canadiennes : OVHcloud (Beauharnois, Qc), AWS ca-central-1 (Montréal), Google Cloud Montréal et Toronto, Azure Canada Central (Toronto) et Canada East (Québec). Hetzner est le moins cher, mais n’a aucune région canadienne — les clients de Toronto ou du Québec subissent 20 à 40 ms de latence supplémentaire depuis sa région US-East d’Ashburn.'),
      callout('La LPRPDE n’exige pas que les données canadiennes restent au Canada, mais plusieurs règles provinciales du secteur public l’exigent — et de nombreux clients d’entreprise le demandent contractuellement. La Loi 25 du Québec ajoute de véritables considérations de résidence pour les données personnelles.', 'info', 'La réalité de la résidence'),
      h2('Le problème de la facturation en CAD'),
      p('Presque tous les fournisseurs infonuagiques facturent en USD. Sur une facture de 40 $/mois, vous payez environ 55 $ CAD plus les frais de change sur votre carte. Deux correctifs : OVHcloud.ca facture en CAD, et la plupart des cartes d’affaires annulent les frais de change — vérifiez la vôtre avant de présumer que oui.'),
      h2('Quand quitter le palier des 50 $'),
      li('Vous avez besoin de bases de données gérées à haute disponibilité — une vraie grappe avec basculement commence à environ 60 $/mois à elle seule'),
      li('Des exigences de conformité (preuves SOC 2, journalisation d’audit) vous poussent vers de plus grandes plateformes gérées'),
      li('Le trafic dépasse environ 1 à 2 To/mois et la tarification de la bande passante commence à dominer la facture'),
      cta('Calculez vos dépenses mensuelles réelles', 'Notre estimateur combine hébergement, SaaS et outils par utilisateur en un seul chiffre pour la taille de votre équipe.', 'Estimer ma pile', '/tools/software-cost-estimator'),
    ],
    faqs: [
      { q: 'Hetzner est-il un bon choix pour une entreprise canadienne ?', a: 'Sur le prix pur, oui — c’est 30 à 50 % moins cher que les fournisseurs américains. Mais il n’a aucune région canadienne et facture en EUR, alors pesez la latence et le taux de change contre les économies.' },
      { q: 'Ai-je besoin d’une base de données gérée ?', a: 'Pas à petite échelle. Un Postgres auto-hébergé avec sauvegardes automatisées sur le même VPS suffit jusqu’à ce que les données valent plus que votre temps de restauration.' },
      { q: 'L’hébergement mutualisé comme GoDaddy/HostPapa suffit-il ?', a: 'Pour un site vitrine, peut-être. Pour tout ce qui est dynamique ou essentiel à l’entreprise, un VPS à 6 $ est plus rapide, plus sécuritaire et plus facile à sauvegarder correctement.' },
      { q: 'Et les hébergeurs canadiens ?', a: 'OVHcloud (centres de données de Beauharnois), HostPapa et WebHostingCanada sont les choix habituels. OVH est le seul avec une vraie infrastructure infonuagique à grande échelle au pays.' },
    ],
    seoMetadata: {
      title: 'Hébergement infonuagique pour PME canadiennes sous 50 $/mois',
      description: 'Une pile à moins de 50 $ pour les PME canadiennes : VPS, base de données, stockage et CDN, régions canadiennes et le piège de la facturation en USD.',
    },
  },
  'canadian-data-residency-saas': {
    title: 'Résidence des données au Canada : où vos données SaaS devraient-elles vivre ?',
    excerpt:
      'La LPRPDE n’oblige pas les données à rester au Canada — mais la Loi 25 du Québec, les règles du secteur public de la Colombie-Britannique et de la Nouvelle-Écosse, et les contrats clients le font souvent. Pour la plupart des PME, la réponse pratique : choisissez des fournisseurs avec des régions canadiennes pour tout ce qui est personnel, contractuel ou réglementé.',
    body: [
      h2('Ce que la loi exige réellement'),
      p('La LPRPDE permet les transferts transfrontaliers tant que vous demeurez responsable des données — vous devez divulguer que les données peuvent être traitées à l’étranger et assurer une protection comparable. La Loi 25 du Québec est plus stricte : elle exige une évaluation des facteurs relatifs à la vie privée avant toute communication de renseignements personnels hors du Québec, et certaines organisations optent désormais pour l’hébergement au pays par défaut.'),
      callout('La FIPPA de la Colombie-Britannique et la FOIPOP de la Nouvelle-Écosse empêchent les organismes publics — écoles, autorités de la santé, municipalités — de stocker des données personnelles hors du Canada. Si vous vendez au secteur public dans ces provinces, la résidence canadienne est de fait obligatoire.', 'warn', 'Ventes au secteur public'),
      h2('Qui offre des régions canadiennes'),
      table(
        ['Fournisseur', 'Région(s) canadienne(s)', 'Remarques'],
        [
          ['AWS', 'Montréal (ca-central-1), Calgary (ca-west-1)', 'Catalogue complet de services ; Calgary plus récente'],
          ['Google Cloud', 'Montréal, Toronto', 'Solide pour les charges de données et d’analytique'],
          ['Azure', 'Toronto, Québec', 'Préféré dans les entreprises axées Microsoft'],
          ['OVHcloud', 'Beauharnois, Qc', 'Facturation en CAD, option la moins chère au pays'],
          ['Shopify', 'Canada pour les données principales de la boutique', 'Certaines applications traitent à l’étranger — vérifiez-les'],
        ]
      ),
      h2('L’audit que vous devez vraiment faire'),
      p('Votre région d’hébergement n’est que la moitié de l’histoire. Les outils de soutien, d’analytique, de suivi d’erreurs et les fournisseurs de courriel traitent couramment des données aux États-Unis. Un audit de résidence consiste à dresser la liste de chaque fournisseur qui touche des données personnelles et à vérifier son entente de traitement des données — la plupart publient une déclaration sur la localisation des données.'),
      li('Inventoriez chaque fournisseur qui touche des données personnelles de clients ou d’employés'),
      li('Vérifiez l’entente de traitement des données de chaque fournisseur pour le lieu de traitement et les sous-traitants'),
      li('Mettez à jour votre politique de confidentialité pour divulguer honnêtement le traitement transfrontalier'),
      li('Pour les utilisateurs québécois, documentez une ÉFVP pour tout traitement hors province'),
      cta('Vous vendez aux entreprises ou au secteur public ?', 'Les questions de résidence reviennent dans chaque examen de sécurité. Nous aidons les PME à préparer les réponses une fois, correctement.', 'Se préparer', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'La LPRPDE exige-t-elle que les données restent au Canada ?', a: 'Non. La LPRPDE permet le traitement transfrontalier si vous demeurez responsable et le divulguez. Les exigences strictes viennent des lois provinciales du secteur public et des contrats.' },
      { q: 'L’hébergement américain est-il illégal pour les PME canadiennes ?', a: 'Pas illégal pour la plupart des entreprises privées — mais il crée des obligations de divulgation supplémentaires et peut être rédhibitoire pour les clients du secteur public ou sensibles à la vie privée.' },
      { q: 'La Loi 25 du Québec s’applique-t-elle à moi hors du Québec ?', a: 'Si vous traitez des renseignements personnels de résidents du Québec, certaines parties s’appliquent — dont l’obligation d’ÉFVP pour la communication transfrontalière de renseignements personnels.' },
      { q: 'Qu’est-ce qu’une entente de traitement des données ?', a: 'Un contrat par lequel votre fournisseur s’engage sur la façon et le lieu où il traite les données personnelles pour votre compte. La Loi 25 et l’approvisionnement d’entreprise s’attendent à ce que vous en ayez.' },
    ],
    seoMetadata: {
      title: 'Résidence des données au Canada : Loi 25, LPRPDE et régions',
      description: 'Ce que la LPRPDE, la Loi 25 et les règles du secteur public exigent vraiment, et quels fournisseurs infonuagiques et SaaS offrent des régions canadiennes.',
    },
  },
  'contractor-vs-employee-canada': {
    title: 'Sous-traitant ou employé au Canada : les règles de classification qui comptent',
    excerpt:
      'Le CRA juge la relation réelle, pas le titre du contrat : le contrôle du travail, la propriété des outils, les chances de profit et l’intégration à votre entreprise. Une mauvaise classification signifie des arriérés de RPC, d’AE, d’indemnités de vacances et des pénalités — et les provinces appliquent leurs propres tests en plus.',
    body: [
      h2('Le test à quatre facteurs du CRA'),
      p('Le CRA examine l’ensemble de la relation de travail. Aucun facteur n’est décisif à lui seul, et le contrat écrit est un élément de preuve — pas la réponse.'),
      li('Contrôle : qui décide des heures, des méthodes, de l’ordre du travail et du lieu où il s’accomplit', 'number'),
      li('Outils et équipement : qui fournit l’ordinateur portable, les logiciels et l’espace de travail', 'number'),
      li('Chances de profit et risque de perte : peut-il gagner plus en travaillant efficacement, ou perdre de l’argent sur un mauvais contrat', 'number'),
      li('Intégration : le travail fait-il partie intégrante de votre entreprise ou s’agit-il d’un service accessoire', 'number'),
      callout('Un consultant avec plusieurs clients, son propre équipement, des livrables à prix fixe et le contrôle de son horaire est un sous-traitant. Quelqu’un qui travaille 40 heures fixes par semaine sur votre Slack, sur votre ordinateur, indéfiniment — c’est un employé, peu importe ce que dit la facture.', 'tip', 'Le test de l’odorat'),
      h2('Ce que coûte une mauvaise classification'),
      p('Si le CRA reclassifie un sous-traitant comme employé, l’employeur doit la part de l’employeur des cotisations au RPC et à l’AE rétroactivement, plus la part de l’employé qu’il n’a pas retenue, plus les pénalités et les intérêts. La province peut poursuivre séparément les indemnités de vacances non payées, les heures supplémentaires et les droits en cas de cessation d’emploi en vertu de sa loi sur les normes d’emploi.'),
      table(
        ['Risque', 'Conséquence fédérale', 'Conséquence provinciale'],
        [
          ['RPC/AE non payés', 'Cotisations rétroactives + pénalités de 1 à 10 % + intérêts', '—'],
          ['Normes d’emploi', '—', 'Indemnités de vacances, heures supplémentaires, préavis/indemnité de départ dus'],
          ['Cessation d’emploi', '—', 'Le préavis de common law peut atteindre des mois de salaire'],
          ['Avantages sociaux', '—', 'Avantages/exposition fiscale possible requalifiée en salaires'],
        ]
      ),
      h2('La complication transfrontalière : les sous-traitants américains'),
      p('Les entreprises canadiennes qui engagent des sous-traitants américains ne retiennent généralement pas d’impôt canadien — mais obtenez un W-8BEN rempli pour vos dossiers, et rappelez-vous que le sous-traitant gère ses propres obligations auprès de l’IRS. L’inverse — un Canadien qui travaille pour des clients américains — peut créer une question d’établissement stable pour l’entreprise américaine, et c’est à elle d’en faire l’évaluation, pas à vous.'),
      h2('Structurez les mandats pour résister à l’examen'),
      li('Contractez pour des livrables et des résultats, pas pour des heures et une présence'),
      li('Les sous-traitants vous facturent ; ne les mettez jamais sur des calendriers de paiement qui ressemblent à une paie'),
      li('Ils détiennent leur propre assurance, leurs outils et idéalement d’autres clients'),
      li('Si la relation dérive vers l’emploi, convertissez-la — la paie coûte moins cher qu’une nouvelle cotisation'),
      cta('Vous faites croître une équipe distribuée ?', 'La classification est un élément de notre liste de vérification de conformité provinciale — paie, indemnisation des travailleurs et inscriptions incluses.', 'Vérifier ma province', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Une entente de sous-traitance signée règle-t-elle la question ?', a: 'Non. Elle aide, mais le CRA et les tribunaux examinent comment la relation fonctionne réellement au quotidien.' },
      { q: 'Un sous-traitant peut-il travailler exclusivement pour moi ?', a: 'L’exclusivité à long terme est un indicateur fort d’emploi. Ce n’est pas automatiquement fatal, mais combinée à vos outils et à votre horaire, elle fait généralement pencher la balance.' },
      { q: 'Qu’est-ce qu’une entreprise de services personnels ?', a: 'Une société dont le travailleur serait raisonnablement un employé du client sans la société. Les ESP perdent la déduction pour petite entreprise et la plupart des déductions de dépenses — une classification punitive.' },
      { q: 'Les tests des normes d’emploi diffèrent-ils selon la province ?', a: 'Oui — les facteurs se ressemblent, mais la Loi sur les normes d’emploi de l’Ontario, celle de la C.-B. et la Loi sur les normes du travail du Québec ont chacune leurs nuances et leurs recours. Vérifiez les deux paliers.' },
    ],
    seoMetadata: {
      title: 'Sous-traitant ou employé au Canada : tests du CRA et risques',
      description: 'Comment le CRA tranche entre sous-traitant et employé, le test à quatre facteurs, les coûts d’une mauvaise classification et des mandats qui résistent à l’examen.',
    },
  },
  'ontario-vs-bc-employment-standards': {
    title: 'Normes d’emploi de l’Ontario et de la C.-B. : les différences de paie qui comptent',
    excerpt:
      'L’Ontario et la Colombie-Britannique exigent toutes deux des vacances accumulées de 4 à 6 % et des heures supplémentaires après 40 à 44 heures hebdomadaires — mais la C.-B. ajoute des heures supplémentaires quotidiennes après 8 heures, des jours fériés différents et des congés de maladie payés absents de l’Ontario. Une seule configuration de paie ne convient pas aux deux.',
    body: [
      h2('Le côte à côte'),
      table(
        ['Règle', 'Ontario', 'Colombie-Britannique'],
        [
          ['Salaire minimum (2026)', '17,95 $/h (oct. 2026)', '18,25 $/h (juin 2026)'],
          ['Seuil d’heures supplémentaires hebdomadaires', 'Après 44 h', 'Après 40 h'],
          ['Seuil d’heures supplémentaires quotidiennes', 'Aucun (hebdomadaire seulement)', 'Après 8 h ; 2× après 12 h'],
          ['Vacances', '4 % (< 5 ans), 6 % (5 ans et +)', '4 % (< 5 ans), 6 % (5 ans et +)'],
          ['Jours de maladie payés', '0 (3 jours non payés selon la LNE)', '5 payés + 3 non payés (maladie/blessure)'],
          ['Jours fériés', '9 jours fériés', '11 jours fériés'],
          ['Préavis de cessation (normes d’emploi)', '1 sem./an jusqu’à max 8 sem.', '1 sem. après 3 mois, jusqu’à 8 sem.'],
          ['Taxe santé des employeurs', 'EHT, exonérée sous 1 M$ de paie', 'EHT, exonérée sous 500 000 $ de paie'],
        ]
      ),
      h2('Les pièges pour les paies nationales'),
      li('Les heures supplémentaires quotidiennes de la C.-B. rattrapent les horaires 4×10 qui sont parfaitement légaux en Ontario'),
      li('La C.-B. a plus de jours fériés — un calendrier de jours fériés unique sous-paie le personnel de la C.-B. deux fois par année'),
      li('L’exemption EHT de l’Ontario (1 M$) est le double de celle de la C.-B. (500 000 $), donc une paie de taille moyenne peut devoir l’EHT en C.-B. et rien en Ontario'),
      li('Le congé de maladie est payé en C.-B. et non payé sous la loi ontarienne — des politiques copiées-collées lésinent discrètement les employés de la C.-B.'),
      callout('La plupart des plateformes de paie (Wagepoint, QuickBooks Payroll, Humi, Rise) gèrent les règles provinciales si la province de chaque employé est correctement configurée. Les erreurs viennent du personnel à distance assigné par défaut à la province du siège social.', 'warn', 'Le défaut « siège social »'),
      h2('Compétence fédérale ou provinciale'),
      p('Les banques, les compagnies aériennes, les télécoms, le transport interprovincial et quelques autres industries sont réglementées au fédéral sous le Code canadien du travail — un livre de règles entièrement distinct, avec 10 jours de maladie payés et un préavis différent. Si une partie de votre équipe est réglementée au fédéral, ses règles ne suivent pas la province où elle se trouve.'),
      cta('Vous embauchez dans plusieurs provinces ?', 'Lancez la liste de vérification de conformité propre à chaque province — inscriptions, organismes de paie et déclarations annuelles en une liste.', 'Ouvrir la liste de vérification', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Les règles de quelle province s’appliquent aux travailleurs à distance ?', a: 'Généralement celles de la province où l’employé exécute physiquement le travail — pas celle où votre entreprise est constituée.' },
      { q: 'Les heures supplémentaires quotidiennes de la C.-B. sont-elles vraiment appliquées ?', a: 'Oui. WorkSafeBC et la Direction des normes d’emploi reçoivent des plaintes régulières ; les horaires comprimés 4×10 exigent soit une entente d’étalement, soit un budget pour les heures supplémentaires quotidiennes.' },
      { q: 'Les deux provinces exigent-elles la distribution d’une affiche ou d’une politique sur les normes d’emploi ?', a: 'Les deux exigent que les employés reçoivent de l’information sur les normes d’emploi — l’Ontario impose une affiche et des documents à remettre ; la C.-B. exige que l’information soit accessible.' },
      { q: 'Et les employés du Québec sur la même paie ?', a: 'Le Québec est un troisième livre de règles : CNESST, RQAP, contributions au FSS, et sa loi sur les normes du travail distincte. Traitez-le comme sa propre juridiction de paie.' },
    ],
    seoMetadata: {
      title: 'Normes d’emploi : Ontario vs C.-B. — différences de paie',
      description: 'Différences de normes d’emploi entre l’Ontario et la C.-B. pour la paie : heures supplémentaires, vacances, jours de maladie, jours fériés, préavis et EHT.',
    },
  },
  'nrc-irap-vs-canexport': {
    title: 'PARI du CNRC vs CanExport : quelle subvention fédérale convient à votre PME ?',
    excerpt:
      'Le PARI (IRAP) finance des projets de R-D au pays — typiquement 60 à 80 % des coûts admissibles de salaires et de sous-traitants sur des projets pouvant atteindre ~500 000 $. CanExport finance l’expansion internationale — jusqu’à 50 000 $ couvrant 50 % des coûts de marketing à l’export. La plupart des PME en croissance devraient planifier autour des deux, pour des budgets différents.',
    body: [
      h2('Des programmes différents, des missions différentes'),
      table(
        ['', 'PARI du CNRC', 'CanExport PME'],
        [
          ['Finance', 'Projets de R-D et d’innovation', 'Expansion vers les marchés internationaux'],
          ['Taille typique', 'Par projet ; peut atteindre 500 000 $ et +', 'Jusqu’à 50 000 $ par demande'],
          ['Couvre', 'Salaires et coûts de sous-traitants pour le personnel technique', 'Voyages, salons commerciaux, études de marché, traduction, propriété intellectuelle dans les nouveaux marchés'],
          ['Part des coûts', 'Typiquement 60 à 80 % des coûts admissibles', 'Jusqu’à 50 % des coûts admissibles'],
          ['Intermédiaire', 'Conseiller en technologie industrielle attitré', 'Service des délégués commerciaux'],
          ['Échéancier', 'Basé sur la relation ; des mois', 'Fenêtres de demande ; décisions en ~8-12 semaines'],
        ]
      ),
      h2('Le PARI en pratique'),
      p('On ne fait pas une demande PARI à froid — on contacte le CNRC, on est évalué, puis un conseiller en technologie industrielle (CTI) est assigné et décide s’il défendra un projet. Les critères : 1 à 500 employés, constituée en société, à but lucratif, et de l’innovation authentique. La relation avec le CTI est tout l’enjeu ; un bon CTI co-conçoit effectivement votre projet en quelque chose de finançable.'),
      callout('Le PARI se combine très bien avec le SR&ED, mais vous ne pouvez pas compter deux fois les mêmes dollars — les subventions réduisent le bassin de dépenses sur lequel votre crédit SR&ED est calculé. Modélisez le bénéfice net ; il demeure presque toujours fortement positif.', 'info', 'Interaction avec le SR&ED'),
      h2('CanExport en pratique'),
      p('CanExport rembourse jusqu’à la moitié des coûts de développement à l’export pour un marché où vous avez peu ou pas de revenus. Dépenses admissibles : salons commerciaux, voyages, études de marché, adaptation du matériel de marketing, protection de la propriété intellectuelle. C’est un concours, jugé sur la cohérence du marché et de la stratégie — une demande floue « expansion vers l’Europe » perd contre « lancement en Allemagne, ciblant ces trois types de distributeurs ».'),
      h2('Cumul provincial'),
      p('La plupart des provinces ont des programmes parallèles — les bons d’Alberta Innovates, les volets régionaux de FedDev en Ontario, Investissement Québec, Innovate BC. Les piles de financement de PME les plus solides les séquencent : bon provincial pour le prototype initial, PARI pour la poussée d’ingénierie, CanExport quand le produit voyage.'),
      cta('Vous bâtissez une pile de financement ?', 'Nous aidons les PME à séquencer les subventions pour que chaque programme finance une phase différente — sans double comptage.', 'Cartographier mes options', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Le PARI ou CanExport prennent-ils des actions ?', a: 'Non — ce sont des contributions non dilutives. Le compromis : du fardeau de reddition et des exigences de partage des coûts.' },
      { q: 'Puis-je demander les deux en même temps ?', a: 'Oui. Ils financent des activités différentes (R-D contre expansion de marché), donc des demandes parallèles sont normales et attendues.' },
      { q: 'Quel est le taux de réussite ?', a: 'Aucun ne publie de chiffre net. CanExport est plus transactionnel et plus susceptible de refus pour les demandes vagues ; le PARI dépend fortement de la capacité des CTI dans votre région.' },
      { q: 'Les entreprises individuelles sont-elles admissibles ?', a: 'CanExport exige une société constituée ou une LLP avec des revenus. Le PARI travaille avec des entreprises constituées et parfois des innovateurs pré-constitution par l’entremise de partenaires.' },
    ],
    seoMetadata: {
      title: 'PARI du CNRC vs CanExport : subventions fédérales pour PME',
      description: 'PARI vs CanExport pour les PME canadiennes : ce que chacun finance, le partage des coûts, l’admissibilité, l’interaction avec le SR&ED et le séquencement.',
    },
  },
  'bc-employer-health-tax': {
    title: 'Taxe santé des employeurs de la C.-B. : devez-vous vraiment la payer ?',
    excerpt:
      'La taxe santé des employeurs (EHT) de la Colombie-Britannique perçoit 2,925 % de la rémunération totale versée en C.-B. — mais seulement une fois que la paie annuelle dépasse 500 000 $, et à un taux réduit jusqu’à 1,5 M$. La plupart des PME sous 500 000 $ de paie en C.-B. ne doivent rien, mais devraient quand même comprendre la mécanique du seuil.',
    body: [
      h2('Comment fonctionne le seuil'),
      table(
        ['Paie annuelle en C.-B.', 'Statut EHT'],
        [
          ['500 000 $ ou moins', 'Exonéré — pas de taxe, pas de déclaration'],
          ['500 000,01 $ à 1 500 000 $', 'Taux réduit : 2,925 % sur la paie au-delà de 500 000 $'],
          ['Plus de 1 500 000 $', '2,925 % complet sur la paie totale'],
        ]
      ),
      p('Le seuil s’applique aux sociétés associées combinées — deux entreprises liées qui paient chacune 300 000 $ forment une paie de 600 000 $ aux fins de l’EHT.'),
      h2('Ce qui compte comme rémunération'),
      li('Salaires, traitements, primes et commissions'),
      li('Avantages imposables (cotisations au REER, options d’achat d’actions, avantages liés à un véhicule)'),
      li('Montants versés aux employés qui se présentent au travail en C.-B. — les résidents de la C.-B. à distance sur votre paie comptent'),
      callout('L’EHT est calculée sur la rémunération en C.-B., pas sur le lieu de constitution de l’entreprise. Une entreprise albertaine avec des employés en C.-B. peut devoir l’EHT de la C.-B.', 'warn', 'Le lieu de travail de l’employé'),
      h2('Inscription et acomptes'),
      p('Une fois le seuil de 500 000 $ dépassé, vous devez vous inscrire via eTaxBC, produire une déclaration annuelle au plus tard le 31 mars de l’année suivante, et payer des acomptes trimestriels si votre taxe de l’année précédente dépassait 2 925 $. L’étape de l’inscription surprend les gens — franchir le seuil en cours d’année déclenche quand même l’obligation de déclaration.'),
      cta('Votre paie en C.-B. est sous contrôle ?', 'La liste complète de conformité pour la C.-B. — TVP, WorkSafeBC, permis et EHT — est à un clic.', 'Lancer la liste C.-B.', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Les sous-traitants comptent-ils dans le seuil de l’EHT ?', a: 'Non — l’EHT s’applique à la rémunération d’emploi. Les véritables sous-traitants indépendants ne comptent pas, mais les mal classés referont surface lors d’un audit.' },
      { q: 'Quand l’EHT a-t-elle commencé ?', a: 'Le 1er janvier 2019, en remplacement des primes MSP pour les employeurs.' },
      { q: 'L’EHT est-elle déductible ?', a: 'Oui — c’est une dépense d’entreprise déductible aux fins de l’impôt sur le revenu.' },
      { q: 'Que se passe-t-il si la paie dépasse 500 000 $ en cours d’année ?', a: 'Vous vous inscrivez et produisez quand même une déclaration pour cette année, en payant le taux réduit sur le montant au-delà du seuil.' },
    ],
    seoMetadata: {
      title: 'Taxe santé des employeurs de la C.-B. : seuils, taux et inscription',
      description: 'L’EHT de la C.-B. expliquée pour les PME : l’exemption de 500 000 $, le taux de 2,925 %, ce qui compte comme rémunération, les acomptes et eTaxBC.',
    },
  },
  'ontario-hst-ecommerce-thresholds': {
    title: 'TVH en Ontario pour le commerce électronique : seuils d’inscription et taux',
    excerpt:
      'Les vendeurs de commerce électronique de l’Ontario s’inscrivent à la TVH une fois que les ventes taxables mondiales dépassent 30 000 $, puis perçoivent le taux de la province du client — 13 % en Ontario, 5 % vers l’Alberta, 14 % vers la Nouvelle-Écosse. Les ventes facilitées par les marchés en ligne sont généralement perçues pour vous.',
    body: [
      h2('Les deux seuils qui comptent'),
      li('Seuil de petit fournisseur : 30 000 $ de revenus taxables mondiaux sur quatre trimestres (ou un seul trimestre). En dessous, l’inscription est facultative — au-dessus, elle est obligatoire.', 'number'),
      li('Règles des marchés en ligne : les ventes via Amazon, Etsy, Walmart Marketplace et similaires sont généralement perçues et remises par la plateforme. Votre propre boutique Shopify/WooCommerce est votre responsabilité.', 'number'),
      h2('Percevoir le bon taux'),
      p('L’Ontario perçoit 13 % de TVH des clients ontariens — mais les règles de lieu de fourniture signifient que vous percevez le taux de la province de destination pour chaque commande. Une boutique ontarienne qui expédie en C.-B. perçoit 5 % de TPS (et savoir si vous devez la TVP de la C.-B. dépend des règles de vendeur à distance de la C.-B. — généralement oui au-delà d’un seuil minimal).'),
      callout('Le moteur fiscal de Shopify gère correctement les taux de destination si vos inscriptions fiscales sont configurées sous Paramètres → Taxes et droits. L’échec fréquent : s’inscrire à la TVH mais laisser toutes les autres provinces non configurées, ce qui sous-perçoit les taxes provinciales.', 'warn', 'Le piège des plateformes'),
      h2('Crédits de taxe sur les intrants : pourquoi s’inscrire tôt peut payer'),
      p('Chaque dollar de TVH payé sur les stocks, l’emballage, les logiciels ou les fournitures d’expédition est récupérable en crédit de taxe sur les intrants — mais seulement une fois inscrit. Les dépenses de pré-lancement comme les premières commandes de stock justifient souvent de s’inscrire avant de franchir les 30 000 $.'),
      h2('La méthode rapide de comptabilité'),
      p('Les entreprises sous environ 400 000 $ de revenus peuvent choisir la méthode rapide : percevoir 13 %, remettre seulement 8,8 % sur les premiers 30 000 $ et 10,5 % au-delà (taux Ontario), et renoncer à la plupart des CTI. Pour les entreprises de services avec peu d’intrants taxables, c’est gagnant. Pour les boutiques riches en stock, ça perd généralement — faites le calcul avec votre comptable.'),
      cta('Vous vendez au-delà de l’Ontario ?', 'Chaque province a sa propre logique d’inscription. La liste de vérification trace la vôtre.', 'Ouvrir la liste de vérification', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Les 30 000 $ incluent-ils les ventes via Amazon ?', a: 'Les ventes facilitées par un marché en ligne ne comptent généralement pas dans votre seuil, car la plateforme est réputée être le fournisseur pour ces ventes.' },
      { q: 'Dois-je facturer la TVH aux clients américains ?', a: 'Non — les exportations sont détaxées. Facturez 0 %, conservez la preuve d’exportation.' },
      { q: 'Quand les déclarations de TVH sont-elles dues ?', a: 'Selon votre fréquence assignée — annuelle pour la plupart des petits déclarants (due 3 mois après la fin d’exercice, bien que le paiement puisse être dû le 30 avril), trimestrielle ou mensuelle pour les plus gros.' },
      { q: 'Les produits numériques suivent-ils les mêmes règles ?', a: 'Oui — les biens numériques sont des fournitures taxables dont le lieu de fourniture dépend de l’emplacement du client.' },
    ],
    seoMetadata: {
      title: 'TVH Ontario pour le commerce électronique : seuil de 30 000 $',
      description: 'Règles de TVH pour les vendeurs de commerce électronique de l’Ontario : seuil de 30 000 $, taux par destination, marchés, CTI et méthode rapide.',
    },
  },
  'alberta-corporate-tax-small-business': {
    title: 'Impôt des sociétés de l’Alberta : le taux des petites entreprises, expliqué',
    excerpt:
      'Une SPCC albertaine paie un taux combiné de 11 % sur ses premiers 500 000 $ de revenu d’entreprise actif (9 % fédéral + 2 % Alberta) et 23 % au-delà — le taux combiné le plus bas au Canada. Il n’y a pas de TVP, ce qui garde le fardeau fiscal total le plus léger du pays.',
    body: [
      h2('Les taux'),
      table(
        ['Type de revenu', 'Fédéral', 'Alberta', 'Combiné'],
        [
          ['Revenu d’entreprise actif sous 500 000 $ (SPCC)', '9 %', '2 %', '11 %'],
          ['Revenu d’entreprise actif au-delà de 500 000 $', '15 %', '8 %', '23 %'],
          ['Revenu de placement (SPCC)', '~38,7 %', '8 %', '~46,7 %'],
        ]
      ),
      h2('Ce que la déduction pour petite entreprise exige réellement'),
      li('Être une société privée sous contrôle canadien'),
      li('Gagner un revenu d’entreprise actif — pas un revenu de placement ni une entreprise de services personnels'),
      li('Rester sous la limite de 500 000 $, partagée entre les sociétés associées'),
      li('Surveiller l’érosion liée au revenu passif : 50 000 $ et plus de revenu de placement passif commence à réduire la marge de 500 000 $'),
      callout('La limite de 500 000 $ pour les petites entreprises est partagée par les sociétés associées. Deux sociétés sous contrôle commun se partagent une seule limite — la structure compte avant de multiplier les entités.', 'warn', 'Règles d’association'),
      h2('Les particularités propres à l’Alberta'),
      p('L’Alberta produit sa propre déclaration de société — la AT1 — distincte de la T2 fédérale, bien que la plupart des logiciels produisent les deux ensemble. Et sans TVP, le fardeau des taxes de vente se résume à une seule inscription de TPS à 5 %. Pour les sociétés de portefeuille, l’absence de TVP en Alberta simplifie aussi la facturation entre sociétés.'),
      h2('Salaire ou dividendes aux taux de l’Alberta'),
      p('À un taux de petite entreprise de 11 %, le dilemme classique penche légèrement vers la conservation des bénéfices dans la société quand les taux personnels sont élevés — le taux marginal personnel le plus élevé en Alberta est d’environ 48 %, et le calcul de majoration des dividendes déterminés favorise quand même le salaire pour les droits de cotisation REER et le RPC. La réponse honnête est toujours personnelle : besoins de revenu, marge REER/CELI, et la possibilité de fractionner le revenu via des actionnaires familiaux.'),
      cta('Constituée en Alberta ?', 'Notre liste de vérification couvre la AT1, l’inscription à la TPS, la WCB et les permis pour votre situation.', 'Lancer la liste Alberta', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: '11 % est-il vraiment le taux le plus bas au Canada pour les petites entreprises ?', a: 'Combiné, oui — le taux provincial de 2 % de l’Alberta est le plus bas, et il n’y a pas de TVP en plus.' },
      { q: 'La limite de 500 000 $ se réinitialise-t-elle chaque année ?', a: 'Elle s’applique par année d’imposition, partagée entre les sociétés associées.' },
      { q: 'Dois-je produire une déclaration albertaine distincte ?', a: 'Oui — la AT1 va à l’Alberta Tax and Revenue Administration, produite en même temps que la T2 fédérale.' },
      { q: 'Une société à propriété américaine peut-elle obtenir le taux de 2 % ?', a: 'Non — la déduction pour petite entreprise exige le statut de société privée sous contrôle canadien.' },
    ],
    seoMetadata: {
      title: 'Taux d’imposition des sociétés en Alberta : guide PME (2026)',
      description: 'Impôt des sociétés en Alberta pour les PME : taux combiné de 11 %, limite de 500 000 $, déclaration AT1, érosion par revenu passif, salaire ou dividendes.',
    },
  },
  'qst-registration-non-quebec-sellers': {
    title: 'Inscription à la TVQ pour les vendeurs hors Québec : les règles qui surprennent',
    excerpt:
      'Si vous vendez des biens, logiciels ou services taxables à des consommateurs québécois, vous devez probablement vous inscrire à la TVQ auprès de Revenu Québec — même sans présence au Québec — en vertu du système d’inscription désignée qui s’applique aux vendeurs canadiens depuis 2019. Le seuil est le même 30 000 $.',
    body: [
      h2('Deux systèmes de TVQ différents'),
      li('Système général : pour les entreprises ayant une présence au Québec — vous percevez la TVQ sur les ventes B2B et B2C, demandez des remboursements de taxe sur les intrants, produisez des déclarations régulières.', 'number'),
      li('Système désigné : pour les vendeurs hors province (et non-résidents) qui vendent à des consommateurs québécois — B2C seulement, aucun remboursement de taxe sur les intrants, déclaration trimestrielle simplifiée.', 'number'),
      p('Le système désigné est celui qui surprend : il existe précisément pour attraper les vendeurs de Toronto, Vancouver et d’ailleurs qui expédient aux Québécois.'),
      callout('Les ventes interentreprises à des entreprises québécoises inscrites à la TVQ sont généralement exemptées de l’inscription désignée — l’obligation cible les ventes aux consommateurs.', 'info', 'Exception B2B'),
      h2('Ce qui déclenche l’inscription'),
      p('Plus de 30 000 $ de ventes taxables à des consommateurs québécois au cours des 12 derniers mois — biens, produits numériques, abonnements SaaS et la plupart des services. Les marchés en ligne (Amazon, boutiques d’applications) sont généralement réputés percevoir pour vous sur les ventes facilitées, comme pour la TVH.'),
      h2('Le Québec ajoute ses propres particularités'),
      li('L’inscription à la TVQ se fait auprès de Revenu Québec, entièrement distincte de votre compte TPS/TVH au CRA'),
      li('Les inscrits désignés déclarent via un portail en ligne dédié — la fréquence de déclaration est trimestrielle'),
      li('Les documents destinés aux consommateurs et le marketing ciblant le Québec doivent être en français selon la Charte — le projet de loi 96 a rehaussé les enjeux d’application en 2025'),
      li('La loi québécoise sur la protection des renseignements personnels (Loi 25) s’applique aux données des consommateurs québécois peu importe où vous êtes'),
      cta('Vous vendez partout au Canada ?', 'Le Québec est la juridiction qui surprend les gens. Notre liste de vérification parcourt la TVQ, la langue et les exigences de confidentialité étape par étape.', 'Vérifier mon exposition au Québec', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Je vends sur Shopify à des Québécois — dois-je m’inscrire ?', a: 'Probablement oui, une fois passé 30 000 $ auprès de consommateurs québécois. Shopify est une boutique en ligne, pas un facilitateur de marché — la perception est votre responsabilité. Les ventes Amazon/Etsy diffèrent.' },
      { q: 'Le système désigné permet-il de demander des remboursements de taxe sur les intrants ?', a: 'Non — il est simplifié précisément parce qu’il saute les RTI. Si vous avez une présence au Québec, inscrivez-vous au système général à la place.' },
      { q: 'Et si je ne vends qu’à des entreprises québécoises ?', a: 'Le B2B pur vers des entreprises inscrites à la TVQ ne déclenche généralement pas l’inscription désignée — elles s’auto-évaluent.' },
      { q: 'La TVQ s’empile-t-elle sur la TPS ?', a: 'La TVQ (9,975 %) s’applique au prix excluant la TPS depuis 2013 — vous ajoutez les deux, environ 14,975 % au total pour le consommateur.' },
    ],
    seoMetadata: {
      title: 'Inscription à la TVQ pour les vendeurs hors Québec : règles et seuil',
      description: 'Devez-vous vous inscrire à la TVQ ? Le système d’inscription désignée pour les vendeurs canadiens hors Québec, le seuil de 30 000 $ et la déclaration à Revenu Québec.',
    },
  },
  'bc-small-business-grants-stack': {
    title: 'Subventions pour petites entreprises en C.-B. : une pile de financement 2026',
    excerpt:
      'La pile de financement la plus solide en C.-B. combine les programmes d’Innovate BC pour la R-D initiale, le PARI du CNRC pour la poussée d’ingénierie, les crédits SR&ED fédéral + C.-B. au moment des impôts, et CanExport quand le produit part à l’étranger — chacun finançant une phase différente pour qu’aucun dollar ne soit réclamé deux fois.',
    body: [
      h2('Les quatre couches'),
      table(
        ['Étape', 'Programme', 'Finance'],
        [
          ['Prototype initial', 'Innovate BC Ignite / Fast Pilot', 'Prix de 200 000 à 300 000 $ pour la commercialisation'],
          ['Poussée d’ingénierie', 'PARI du CNRC', '60 à 80 % des salaires techniques sur des projets jusqu’à ~500 000 $'],
          ['Récupération aux impôts', 'SR&ED fédéral + C.-B.', '35 % fédéral + 10 % C.-B. en crédits remboursables'],
          ['Expansion de marché', 'CanExport / PacifiCan', 'Jusqu’à 50 000 $ de développement à l’export ; programmes de croissance régionaux'],
        ]
      ),
      h2('La logique du séquencement'),
      p('Chaque programme finance une activité différente, c’est pourquoi le cumul fonctionne. L’argent d’Innovate BC va aux jalons de preuve de concept. Le PARI couvre les salaires de l’équipe technique pendant le milieu incertain. Le SR&ED récupère une fraction de tout ce qui est admissible à la fin de l’exercice. CanExport ne s’ouvre que lorsque le produit peut voyager crédiblement vers un nouveau marché.'),
      callout('Les subventions réduisent le bassin de dépenses SR&ED — mais un dollar de subvention bat quand même un crédit de 35 cents sur le même dollar. Prenez toujours la subvention ; modélisez simplement l’interaction.', 'tip', 'Prenez la subvention'),
      h2('Options non-techno en C.-B.'),
      li('Subventions salariales WorkBC pour l’embauche et la formation'),
      li('Prêts de croissance PacifiCan (BSP — techniquement remboursables, mais du capital patient)'),
      li('Export Navigator pour les exportateurs débutants — conseils gratuits, pas de l’argent comptant'),
      li('Programmes municipaux et régionaux — petits mais rapides, souvent négligés'),
      h2('Notes de calendrier'),
      p('Les programmes d’Innovate BC fonctionnent par rondes d’admission avec des dates limites qui bougent d’année en année — surveillez le calendrier plutôt que de postuler à la va-vite. Le PARI est continu mais limité par la capacité des CTI. CanExport a des fenêtres annuelles de demande avec des plafonds par projet. Bâtir un calendrier de financement sur 12 mois fait la différence entre « on a postulé » et « on a été financé ».'),
      cta('Vous planifiez votre année de financement ?', 'Nous aidons les entreprises de la C.-B. à séquencer subventions, crédits et prêts pour que chacun finance une phase différente.', 'Planifier la pile', '/tools/tax-compliance-checklist'),
    ],
    faqs: [
      { q: 'Faut-il être une entreprise techno pour Innovate BC ?', a: 'La plupart des programmes d’Innovate BC ciblent la commercialisation technologique, mais la définition est plus large que le logiciel — la R-D appliquée dans tous les secteurs est admissible.' },
      { q: 'Les entreprises sans revenus peuvent-elles demander le PARI ?', a: 'Oui — le PARI finance l’innovation, pas la traction. Vous devez être constitué en société et poursuivre un but lucratif.' },
      { q: 'Le SR&ED de la C.-B. est-il automatique avec la demande fédérale ?', a: 'Non — il exige les annexes de la C.-B. sur la même déclaration et ne s’applique qu’aux travaux SR&ED exécutés en C.-B.' },
      { q: 'En combien de temps ces programmes paient-ils ?', a: 'CanExport : ~8-12 semaines jusqu’à la décision. Le PARI dépend de l’approbation du projet. Les remboursements SR&ED arrivent typiquement 60 à 120 jours après la déclaration pour des demandes SPCC propres.' },
    ],
    seoMetadata: {
      title: 'Subventions PME en C.-B. 2026 : pile Innovate BC, PARI et SR&ED',
      description: 'Comment cumuler le financement PME en C.-B. : programmes Innovate BC, PARI du CNRC, SR&ED provincial et CanExport — chacun finance une étape.',
    },
  },
}
