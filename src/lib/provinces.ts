import type { Province, ProvinceCode } from './types'
import type { Lang } from '../i18n'

export const provinces: Record<ProvinceCode, Province> = {
  bc: {
    code: 'bc',
    name: 'British Columbia',
    blurb:
      'BC-based SMBs deal with a split PST/GST system, the Employer Health Tax on larger payrolls, and some of the strongest regional tech incentives in the country.',
    salesTax: { label: 'GST + PST', rate: '5% + 7%', note: 'Separate PST registration required once you sell taxable goods or software in BC.' },
    smallBizRate: '2%',
    generalRate: '12%',
    minWage: '$18.25/hr',
    wageNote: 'June 2026 rate; adjusted annually each June 1.',
    workersComp: 'WorkSafeBC',
    employmentBody: 'BC Employment Standards Act',
    grants: [
      { name: 'Innovate BC programs', desc: 'Ignite and Fast Pilot funding for BC tech commercialization projects.' },
      { name: 'BC SR&ED credit', desc: '10% refundable provincial credit stacking on federal SR&ED for CCPCs.' },
      { name: 'PacifiCan funding', desc: 'Regional development agency programs for BC SMEs scaling or exporting.' },
    ],
    checklist: [
      {
        group: 'Registration',
        tasks: ['Incorporate or register extra-provincially via BC Registries', 'Register for GST with CRA once taxable revenue passes $30,000', 'Register for a PST account with the province', 'Get a municipal business licence for each city you operate in'],
      },
      {
        group: 'Payroll',
        tasks: ['Open a CRA payroll program account before first hire', 'Register with WorkSafeBC within 10 days of hiring', 'Register for Employer Health Tax if annual BC payroll exceeds $500,000', 'Set up vacation pay accrual (4% under 5 years, 6% after)'],
      },
      {
        group: 'Annual',
        tasks: ['File T2 corporate return within 6 months of year end', 'File BC corporate return (Schedule 427 for provincial credits)', 'File PST returns on your assigned frequency', 'Renew municipal business licences'],
      },
    ],
    fr: {
      name: 'Colombie-Britannique',
      blurb:
        'Les PME de la C.-B. jonglent avec un régime TVP/TPS distinct, l’Employer Health Tax sur les masse salariales plus élevées, et certains des meilleurs incitatifs technologiques régionaux au pays.',
      salesTaxNote: 'Une inscription TVP distincte est requise dès que vous vendez des biens ou logiciels taxables en C.-B.',
      wageNote: 'Taux en vigueur depuis juin 2026; ajusté chaque année le 1er juin.',
      grants: [
        { name: 'Programmes Innovate BC', desc: 'Financement Ignite et Fast Pilot pour les projets de commercialisation technologique en C.-B.' },
        { name: 'Crédit SR&ED de la C.-B.', desc: 'Crédit provincial remboursable de 10 % qui s’ajoute au SR&ED fédéral pour les SPCC.' },
        { name: 'Financement PacifiCan', desc: 'Programmes de l’agence de développement régional pour les PME de la C.-B. qui croissent ou exportent.' },
      ],
      checklist: [
        {
          group: 'Inscription',
          tasks: ['Constituer l’entreprise ou s’inscrire extraprovincialement via BC Registries', 'S’inscrire à la TPS auprès de l’ARC dès que les revenus taxables dépassent 30 000 $', 'Ouvrir un compte TVP auprès de la province', 'Obtenir un permis d’affaires municipal pour chaque ville d’exploitation'],
        },
        {
          group: 'Paie',
          tasks: ['Ouvrir un compte de paie auprès de l’ARC avant le premier employé', 'S’inscrire à WorkSafeBC dans les 10 jours suivant l’embauche', 'S’inscrire à l’Employer Health Tax si la masse salariale annuelle en C.-B. dépasse 500 000 $', 'Mettre en place l’accumulation de la paie de vacances (4 % avant 5 ans, 6 % après)'],
        },
        {
          group: 'Annuel',
          tasks: ['Produire la déclaration T2 dans les 6 mois suivant la fin d’exercice', 'Produire la déclaration de la C.-B. (annexe 427 pour les crédits provinciaux)', 'Produire les déclarations de TVP selon la fréquence attribuée', 'Renouveler les permis d’affaires municipaux'],
        },
      ],
    },
  },
  ab: {
    code: 'ab',
    name: 'Alberta',
    blurb:
      'Alberta keeps it simple: no provincial sales tax, the lowest general corporate rate in Canada, and straightforward payroll rules.',
    salesTax: { label: 'GST only', rate: '5%', note: 'No PST. Register for GST with CRA once taxable revenue passes $30,000.' },
    smallBizRate: '2%',
    generalRate: '8%',
    minWage: '$15.00/hr',
    wageNote: 'General minimum wage; unchanged since 2018.',
    workersComp: 'WCB Alberta',
    employmentBody: 'Alberta Employment Standards Code',
    grants: [
      { name: 'Alberta Innovates', desc: 'Vouchers and R&D funding for Alberta tech and applied research projects.' },
      { name: 'Canada-Alberta Job Grant', desc: 'Up to two-thirds of employee training costs, capped per trainee.' },
      { name: 'PrairiesCan funding', desc: 'Regional development programs for Alberta SMEs scaling or exporting.' },
    ],
    checklist: [
      {
        group: 'Registration',
        tasks: ['Incorporate via Alberta Corporate Registry', 'Register for GST with CRA once taxable revenue passes $30,000', 'Get a municipal business licence', 'Register a trade name if operating under a different name'],
      },
      {
        group: 'Payroll',
        tasks: ['Open a CRA payroll program account', 'Register with WCB Alberta within 15 days of hiring', 'Set up vacation pay accrual (4% under 5 years, 6% after)', 'Confirm overtime rules — Alberta uses 8/44 daily and weekly thresholds'],
      },
      {
        group: 'Annual',
        tasks: ['File T2 corporate return within 6 months of year end', 'File AT1 Alberta corporate return (separate from T2)', 'Renew municipal business licences'],
      },
    ],
    fr: {
      name: 'Alberta',
      blurb:
        'L’Alberta fait simple : aucune taxe de vente provinciale, le taux d’imposition général le plus bas au Canada et des règles de paie directes.',
      salesTaxNote: 'Pas de TVP. Inscription à la TPS auprès de l’ARC dès que les revenus taxables dépassent 30 000 $.',
      wageNote: 'Salaire minimum général; inchangé depuis 2018.',
      grants: [
        { name: 'Alberta Innovates', desc: 'Bons et financement en R&D pour les projets technologiques et de recherche appliquée en Alberta.' },
        { name: 'Subvention Canada-Alberta pour l’emploi', desc: 'Jusqu’aux deux tiers des coûts de formation des employés, plafonnés par stagiaire.' },
        { name: 'Financement PrairiesCan', desc: 'Programmes de développement régional pour les PME albertaines qui croissent ou exportent.' },
      ],
      checklist: [
        {
          group: 'Inscription',
          tasks: ['Constituer l’entreprise via Alberta Corporate Registry', 'S’inscrire à la TPS auprès de l’ARC dès que les revenus taxables dépassent 30 000 $', 'Obtenir un permis d’affaires municipal', 'Enregistrer un nom commercial si vous opérez sous un autre nom'],
        },
        {
          group: 'Paie',
          tasks: ['Ouvrir un compte de paie auprès de l’ARC', 'S’inscrire à WCB Alberta dans les 15 jours suivant l’embauche', 'Mettre en place l’accumulation de la paie de vacances (4 % avant 5 ans, 6 % après)', 'Vérifier les règles de temps supplémentaire — l’Alberta applique les seuils 8/44 par jour et par semaine'],
        },
        {
          group: 'Annuel',
          tasks: ['Produire la déclaration T2 dans les 6 mois suivant la fin d’exercice', 'Produire la déclaration albertaine AT1 (distincte du T2)', 'Renouveler les permis d’affaires municipaux'],
        },
      ],
    },
  },
  on: {
    code: 'on',
    name: 'Ontario',
    blurb:
      'Ontario SMBs run on a single 13% HST, contend with Employer Health Tax past the exemption threshold, and have the deepest grant ecosystem in Canada.',
    salesTax: { label: 'HST', rate: '13%', note: 'Single harmonized tax administered by CRA. Register once taxable revenue passes $30,000.' },
    smallBizRate: '3.2%',
    generalRate: '11.5%',
    minWage: '$17.95/hr',
    wageNote: 'October 2026 rate; adjusted annually each October 1.',
    workersComp: 'WSIB',
    employmentBody: 'Ontario Employment Standards Act, 2000',
    grants: [
      { name: 'Ontario Creates / OMDC', desc: 'Interactive digital media and cultural industry tax credits and funds.' },
      { name: 'FedDev Ontario', desc: 'Regional development programs for southern Ontario SMEs.' },
      { name: 'Ontario Made Manufacturing Investment Tax Credit', desc: '10% refundable credit on qualifying buildings, machinery and equipment.' },
    ],
    checklist: [
      {
        group: 'Registration',
        tasks: ['Incorporate via Ontario Business Registry', 'Register for HST with CRA once taxable revenue passes $30,000', 'Get a municipal business licence', 'Register a business name if operating under a different name'],
      },
      {
        group: 'Payroll',
        tasks: ['Open a CRA payroll program account', 'Register with WSIB within 10 days of hiring', 'Register for Employer Health Tax if payroll exceeds the $1M exemption', 'Provide mandatory AODA and workplace safety training'],
      },
      {
        group: 'Annual',
        tasks: ['File T2 corporate return within 6 months of year end', 'File EHT return if registered', 'File annual return via Ontario Business Registry (by May with CRA filing)', 'Renew municipal business licences'],
      },
    ],
    fr: {
      name: 'Ontario',
      blurb:
        'Les PME ontariennes fonctionnent avec une TVH unique de 13 %, doivent composer avec l’Employer Health Tax au-delà du seuil d’exonération, et profitent de l’écosystème de subventions le plus riche au pays.',
      salesTaxNote: 'Taxe harmonisée unique administrée par l’ARC. Inscription dès que les revenus taxables dépassent 30 000 $.',
      wageNote: 'Taux en vigueur depuis octobre 2026; ajusté chaque année le 1er octobre.',
      grants: [
        { name: 'Ontario Creates / OMDC', desc: 'Crédits d’impôt et fonds pour les médias numériques interactifs et les industries culturelles.' },
        { name: 'FedDev Ontario', desc: 'Programmes de développement régional pour les PME du sud de l’Ontario.' },
        { name: 'Crédit d’impôt Ontario Made pour l’investissement manufacturier', desc: 'Crédit remboursable de 10 % sur les bâtiments, machines et équipements admissibles.' },
      ],
      checklist: [
        {
          group: 'Inscription',
          tasks: ['Constituer l’entreprise via le Registre des entreprises de l’Ontario', 'S’inscrire à la TVH auprès de l’ARC dès que les revenus taxables dépassent 30 000 $', 'Obtenir un permis d’affaires municipal', 'Enregistrer un nom commercial si vous opérez sous un autre nom'],
        },
        {
          group: 'Paie',
          tasks: ['Ouvrir un compte de paie auprès de l’ARC', 'S’inscrire à la WSIB dans les 10 jours suivant l’embauche', 'S’inscrire à l’Employer Health Tax si la masse salariale dépasse l’exonération de 1 M$', 'Offrir la formation obligatoire LAPHO et santé-sécurité'],
        },
        {
          group: 'Annuel',
          tasks: ['Produire la déclaration T2 dans les 6 mois suivant la fin d’exercice', 'Produire la déclaration EHT si inscrit', 'Produire la déclaration annuelle via le Registre des entreprises (en mai avec la déclaration ARC)', 'Renouveler les permis d’affaires municipaux'],
        },
      ],
    },
  },
  qc: {
    code: 'qc',
    name: 'Quebec & Other Provinces',
    blurb:
      'Quebec runs its own tax agency (Revenu Québec), a QST on top of GST, distinct payroll bodies (CNESST, QPIP, HSF), and French-language obligations most other provinces lack.',
    salesTax: { label: 'GST + QST', rate: '5% + 9.975%', note: 'QST is administered by Revenu Québec, not CRA — a separate registration.' },
    smallBizRate: '3.2%',
    generalRate: '11.5%',
    minWage: '$16.60/hr',
    wageNote: 'May 2026 rate; adjusted annually each May 1.',
    workersComp: 'CNESST',
    employmentBody: 'Act respecting labour standards (CNESST)',
    grants: [
      { name: 'Investissement Québec', desc: 'Tax credits, loans and wage subsidies across sectors.' },
      { name: 'Quebec SR&ED credit', desc: 'Provincial R&D wage tax credit stacking on federal SR&ED.' },
      { name: 'CDAP successors / PCAN', desc: 'Digital adoption and regional growth programs via Canada Economic Development for Quebec Regions.' },
    ],
    checklist: [
      {
        group: 'Registration',
        tasks: ['Incorporate via Registraire des entreprises (NEQ)', 'Register for GST with CRA', 'Register separately for QST with Revenu Québec', 'Review French-language obligations under the Charter (Bill 96)'],
      },
      {
        group: 'Payroll',
        tasks: ['Open a CRA payroll account AND a Revenu Québec source deductions account', 'Register with CNESST for workplace insurance', 'Budget for QPIP (parental insurance) employer premiums', 'Budget for Health Services Fund (HSF) contributions scaled to payroll'],
      },
      {
        group: 'Annual',
        tasks: ['File T2 federal return AND CO-17 provincial return', 'File QST returns on your assigned frequency', 'File the annual updating declaration with the Registraire', 'Renew municipal permits'],
      },
    ],
    fr: {
      name: 'Québec et autres provinces',
      blurb:
        'Le Québec gère sa propre agence fiscale (Revenu Québec), une TVQ en plus de la TPS, des organismes de paie distincts (CNESST, RQAP, FSS) et des obligations linguistiques françaises que la plupart des autres provinces n’ont pas.',
      salesTaxNote: 'La TVQ est administrée par Revenu Québec, pas par l’ARC — une inscription distincte.',
      wageNote: 'Taux en vigueur depuis mai 2026; ajusté chaque année le 1er mai.',
      grants: [
        { name: 'Investissement Québec', desc: 'Crédits d’impôt, prêts et subventions salariales dans tous les secteurs.' },
        { name: 'Crédit SR&ED du Québec', desc: 'Crédit d’impôt provincial sur les salaires en R&D qui s’ajoute au SR&ED fédéral.' },
        { name: 'Successeurs du PCAN', desc: 'Programmes d’adoption numérique et de croissance régionale via Développement économique Canada pour les régions du Québec.' },
      ],
      checklist: [
        {
          group: 'Inscription',
          tasks: ['Constituer l’entreprise via le Registraire des entreprises (NEQ)', 'S’inscrire à la TPS auprès de l’ARC', 'S’inscrire séparément à la TVQ auprès de Revenu Québec', 'Réviser les obligations linguistiques françaises sous la Charte (projet de loi 96)'],
        },
        {
          group: 'Paie',
          tasks: ['Ouvrir un compte de paie ARC ET un compte de retenues à la source chez Revenu Québec', 'S’inscrire à la CNESST pour l’assurance accidents du travail', 'Prévoir les cotisations employeur au RQAP (assurance parentale)', 'Prévoir les cotisations au Fonds des services de santé (FSS) selon la masse salariale'],
        },
        {
          group: 'Annuel',
          tasks: ['Produire la déclaration fédérale T2 ET la déclaration provinciale CO-17', 'Produire les déclarations de TVQ selon la fréquence attribuée', 'Produire la déclaration de mise à jour annuelle auprès du Registraire', 'Renouveler les permis municipaux'],
        },
      ],
    },
  },
}

export const provinceCodes = Object.keys(provinces) as ProvinceCode[]

export const isProvince = (v: string): v is ProvinceCode => v in provinces

/** Overlay French fields onto a province for fr locale rendering */
export const localizeProvince = (p: Province, lang: Lang): Province =>
  lang !== 'fr' || !p.fr
    ? p
    : {
        ...p,
        name: p.fr.name,
        blurb: p.fr.blurb,
        salesTax: { ...p.salesTax, note: p.fr.salesTaxNote },
        wageNote: p.fr.wageNote,
        grants: p.fr.grants,
        checklist: p.fr.checklist,
      }
