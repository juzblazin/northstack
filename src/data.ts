export const brand = {
  name: 'NorthStack',
  tagline: 'Plain-English guides and tools for Canadian small businesses.',
  taglineFr: 'Guides clairs et outils gratuits pour les PME canadiennes.',
  copyright: '© 2026 NorthStack Inc.',
}

export type NavGroup = { label: string; blurb?: string; href?: string; items?: { title: string; desc?: string; href?: string }[] }
export const nav: NavGroup[] = [
  {
    label: 'Guides',
    blurb: 'Answer-first guides for Canadian SMBs.',
    items: [
      { title: 'Tax & Compliance', desc: 'SR&ED, GST/PST and cross-border rules.', href: '/guides/tax' },
      { title: 'Software & Tech Stack', desc: 'Hosting, SaaS picks and integrations.', href: '/guides/software' },
      { title: 'Operations & HR', desc: 'Payroll and employment standards by province.', href: '/guides/operations' },
      { title: 'Funding & Growth', desc: 'IRAP, CanExport and provincial grants.', href: '/guides/growth' },
      { title: 'All guides', desc: 'Every guide, newest first.', href: '/guides' },
    ],
  },
  {
    label: 'Provinces',
    blurb: 'Rules change at the border.',
    items: [
      { title: 'British Columbia', desc: 'PST, WorkSafeBC and EHT rules.', href: '/provinces/bc' },
      { title: 'Alberta', desc: 'GST-only, lowest corp rate.', href: '/provinces/ab' },
      { title: 'Ontario', desc: 'HST, WSIB and EHT exemption.', href: '/provinces/on' },
      { title: 'Quebec & other', desc: 'QST, CNESST and Law 25.', href: '/provinces/qc' },
      { title: 'All provinces', desc: 'Every provincial hub.', href: '/provinces' },
    ],
  },
  {
    label: 'Tools',
    blurb: 'Free tools that answer in a minute.',
    items: [
      { title: 'Software cost estimator', desc: 'Your real monthly stack number.', href: '/tools/software-cost-estimator' },
      { title: 'Compliance checklist', desc: 'Provincial tasks, checked off.', href: '/tools/tax-compliance-checklist' },
    ],
  },
]

export type FooterCol = { h: string; l: { t: string; href: string }[] }
export const footerCols: FooterCol[] = [
  {
    h: 'Guides',
    l: [
      { t: 'All guides', href: '/guides' },
      { t: 'Tax & compliance', href: '/guides/tax' },
      { t: 'Software & stack', href: '/guides/software' },
      { t: 'Operations & HR', href: '/guides/operations' },
      { t: 'Funding & growth', href: '/guides/growth' },
    ],
  },
  {
    h: 'Provinces',
    l: [
      { t: 'All provinces', href: '/provinces' },
      { t: 'British Columbia', href: '/provinces/bc' },
      { t: 'Alberta', href: '/provinces/ab' },
      { t: 'Ontario', href: '/provinces/on' },
      { t: 'Quebec & other', href: '/provinces/qc' },
    ],
  },
  {
    h: 'Tools',
    l: [
      { t: 'All tools', href: '/tools' },
      { t: 'Software cost estimator', href: '/tools/software-cost-estimator' },
      { t: 'Compliance checklist', href: '/tools/tax-compliance-checklist' },
    ],
  },
  {
    h: 'Company',
    l: [
      { t: 'About', href: '/about' },
      { t: 'Authors & reviewers', href: '/authors' },
      { t: 'Editorial policy', href: '/editorial-policy' },
      { t: 'Contact', href: '/contact' },
    ],
  },
]
export const legal: { t: string; href: string }[] = [
  { t: 'Privacy', href: '/privacy' },
  { t: 'Terms', href: '/terms' },
  { t: 'Disclaimer', href: '/disclaimer' },
  { t: 'Cookie settings', href: '/privacy#cookies' },
]

export const reviewers: { slug: string; name: string; role: string; roleFr: string; bio: string; bioFr: string }[] = [
  {
    slug: 'marc-dubois',
    name: 'Marc Dubois',
    role: 'Tax reviewer — CPA, CA',
    roleFr: 'Réviseur fiscalité — CPA, CA',
    bio: 'Marc spent 12 years in SME tax practice in Montreal before joining NorthStack as a reviewer. He checks every rate, threshold and filing reference against CRA and Revenu Québec sources.',
    bioFr: 'Marc a passé 12 ans en fiscalité PME à Montréal avant de rejoindre NorthStack comme réviseur. Il vérifie chaque taux, seuil et référence de déclaration auprès des sources de l’ARC et de Revenu Québec.',
  },
  {
    slug: 'elise-fontaine',
    name: 'Élise Fontaine',
    role: 'Payroll & employment standards reviewer',
    roleFr: 'Réviseure paie et normes du travail',
    bio: 'Élise ran payroll operations for multi-province employers for a decade. She reviews our employment standards, overtime and workers-comp content against each province’s current rules.',
    bioFr: 'Élise a dirigé des opérations de paie pour des employeurs multi-provinces pendant dix ans. Elle révise nos contenus sur les normes du travail, le temps supplémentaire et l’indemnisation selon les règles en vigueur de chaque province.',
  },
  {
    slug: 'daniel-ng',
    name: 'Daniel Ng',
    role: 'Technology & software reviewer',
    roleFr: 'Réviseur technologie et logiciels',
    bio: 'Daniel has built and bought SaaS stacks for bootstrapped Canadian companies. He reviews our software, hosting and data-residency guides for technical accuracy.',
    bioFr: 'Daniel a bâti et acheté des stacks SaaS pour des entreprises canadiennes autofinancées. Il révise nos guides logiciels, d’hébergement et de résidence des données pour leur exactitude technique.',
  },
  {
    slug: 'sophie-tremblay',
    name: 'Sophie Tremblay',
    role: 'Funding & grants reviewer',
    roleFr: 'Réviseure financement et subventions',
    bio: 'Sophie writes federal and provincial grant applications for SME clients. She keeps our IRAP, CanExport and provincial program guides aligned with current program rules.',
    bioFr: 'Sophie rédige des demandes de subventions fédérales et provinciales pour des clients PME. Elle maintient nos guides PARI, CanExport et programmes provinciaux à jour selon les règles en vigueur.',
  },
]

export const reviewerBySlug = (slug: string) => reviewers.find((r) => r.slug === slug)

export const homeFaqs = [
  { q: 'What is NorthStack?', a: 'A free resource portal for Canadian small businesses — plain-English guides on tax, software, operations and funding, plus interactive tools like the cost estimator and provincial compliance checklist.' },
  { q: 'Is this legal or tax advice?', a: 'No. Guides are practical starting points written for founders and operators, not substitutes for an accountant or lawyer. Thresholds and rates change — always verify with CRA, Revenu Québec or your advisor before acting.' },
  { q: 'Which provinces do you cover?', a: 'British Columbia, Alberta, Ontario and Quebec today — the four largest SMB populations. Atlantic provinces and the territories are on the roadmap as the library grows.' },
  { q: 'Is everything free?', a: 'Yes. Every guide and both interactive tools are free, with no signup required to read or use them. The optional email briefing just sends you new guides as they publish.' },
]

export const homeFaqsFr = [
  { q: 'Qu’est-ce que NorthStack ?', a: 'Un portail de ressources gratuit pour les PME canadiennes — des guides clairs sur la fiscalité, les logiciels, les opérations et le financement, plus des outils interactifs comme l’estimateur de coûts et la liste de conformité provinciale.' },
  { q: 'Est-ce un avis juridique ou fiscal ?', a: 'Non. Les guides sont des points de départ pratiques écrits pour les fondateurs et opérateurs — pas un substitut à un comptable ou un avocat. Les seuils et taux changent — vérifiez toujours auprès de l’ARC, de Revenu Québec ou de votre conseiller avant d’agir.' },
  { q: 'Quelles provinces couvrez-vous ?', a: 'La Colombie-Britannique, l’Alberta, l’Ontario et le Québec aujourd’hui — les quatre plus grandes populations de PME. Les provinces de l’Atlantique et les territoires sont sur la feuille de route.' },
  { q: 'Est-ce que tout est gratuit ?', a: 'Oui. Chaque guide et les deux outils interactifs sont gratuits, sans inscription requise. L’infolettre optionnelle vous envoie simplement les nouveaux guides à leur parution.' },
]
