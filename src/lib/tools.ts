export interface ToolPlan {
  name: string
  nameFr?: string
  flat?: number
  perSeat?: number
}

export interface ToolCategory {
  key: string
  label: string
  labelFr?: string
  desc: string
  descFr?: string
  plans: ToolPlan[]
}

export const estimatorCategories: ToolCategory[] = [
  {
    key: 'accounting',
    label: 'Accounting',
    labelFr: 'Comptabilité',
    desc: 'Books, invoicing, tax-ready reports',
    descFr: 'Livres, facturation, rapports prêts pour les impôts',
    plans: [
      { name: 'None / spreadsheets', nameFr: 'Aucun / tableurs', flat: 0 },
      { name: 'Essential (QuickBooks EasyStart tier)', nameFr: 'Essentiel (forfait QuickBooks EasyStart)', flat: 20 },
      { name: 'Standard (Essentials tier)', nameFr: 'Standard (forfait Essentials)', flat: 45 },
      { name: 'Advanced (Plus tier + payroll-ready)', nameFr: 'Avancé (forfait Plus + paie)', flat: 90 },
    ],
  },
  {
    key: 'payroll',
    label: 'Payroll',
    labelFr: 'Paie',
    desc: 'Canadian payroll with CRA remittances',
    descFr: 'Paie canadienne avec remises à l’ARC',
    plans: [
      { name: 'None / contractor-only', nameFr: 'Aucun / sous-traitants seulement', flat: 0 },
      { name: 'Small team (base + per seat)', nameFr: 'Petite équipe (base + par employé)', flat: 25, perSeat: 6 },
      { name: 'Growing team (full remittance + EHT)', nameFr: 'Équipe en croissance (remises complètes + EHT)', flat: 49, perSeat: 10 },
    ],
  },
  {
    key: 'crm',
    label: 'CRM & Sales',
    labelFr: 'CRM et ventes',
    desc: 'Pipeline, contacts, outreach',
    descFr: 'Pipeline, contacts, prospection',
    plans: [
      { name: 'Free tier', nameFr: 'Forfait gratuit', flat: 0 },
      { name: 'Starter', nameFr: 'Départ', perSeat: 20 },
      { name: 'Professional', nameFr: 'Professionnel', perSeat: 55 },
      { name: 'Sales-led (sequences + forecasting)', nameFr: 'Ventes (séquences + prévisions)', perSeat: 100 },
    ],
  },
  {
    key: 'pm',
    label: 'Project Management',
    labelFr: 'Gestion de projet',
    desc: 'Tasks, sprints, client delivery',
    descFr: 'Tâches, sprints, livraison client',
    plans: [
      { name: 'Free tier', nameFr: 'Forfait gratuit', flat: 0 },
      { name: 'Standard', nameFr: 'Standard', perSeat: 9 },
      { name: 'Premium (portfolios + reporting)', nameFr: 'Premium (portefeuilles + rapports)', perSeat: 22 },
    ],
  },
  {
    key: 'comms',
    label: 'Email & Comms',
    labelFr: 'Courriel et comms',
    desc: 'Domain email, chat, video',
    descFr: 'Courriel de domaine, clavardage, vidéo',
    plans: [
      { name: 'Free / bundled', nameFr: 'Gratuit / groupé', flat: 0 },
      { name: 'Workspace per seat', nameFr: 'Workspace par employé', perSeat: 8 },
      { name: 'Workspace + recorded meetings', nameFr: 'Workspace + réunions enregistrées', perSeat: 16 },
    ],
  },
  {
    key: 'support',
    label: 'Support Desk',
    labelFr: 'Support client',
    desc: 'Shared inbox, help center, chat',
    descFr: 'Boîte partagée, centre d’aide, clavardage',
    plans: [
      { name: 'None / shared email', nameFr: 'Aucun / courriel partagé', flat: 0 },
      { name: 'Shared inbox', nameFr: 'Boîte partagée', perSeat: 15 },
      { name: 'Omnichannel (chat + social)', nameFr: 'Omnicanal (clavardage + réseaux sociaux)', perSeat: 55 },
    ],
  },
  {
    key: 'hosting',
    label: 'Hosting & Infra',
    labelFr: 'Hébergement et infra',
    desc: 'VPS, database, CDN, backups',
    descFr: 'VPS, base de données, CDN, sauvegardes',
    plans: [
      { name: 'Static / site builder', nameFr: 'Statique / créateur de site', flat: 15 },
      { name: 'VPS + managed basics', nameFr: 'VPS + gestion de base', flat: 40 },
      { name: 'Managed DB + staging + CDN', nameFr: 'BD gérée + staging + CDN', flat: 110 },
    ],
  },
  {
    key: 'design',
    label: 'Design & Creative',
    labelFr: 'Design et création',
    desc: 'Design tools, stock assets, brand',
    descFr: 'Outils de design, banques d’images, marque',
    plans: [
      { name: 'Free tools', nameFr: 'Outils gratuits', flat: 0 },
      { name: 'Single seat', nameFr: 'Un siège', perSeat: 16 },
      { name: 'Team plan', nameFr: 'Forfait équipe', perSeat: 32 },
    ],
  },
]

export const fxNote =
  'Estimates in USD list prices. Most vendors bill in USD — multiply by ~1.4 for CAD and check whether your card waives FX fees.'

export const fxNoteFr =
  'Estimations en prix affichés USD. La plupart des fournisseurs facturent en USD — multipliez par ~1,4 pour le CAD et vérifiez si votre carte annule les frais de change.'

export interface ChecklistData {
  group: string
  tasks: string[]
}
