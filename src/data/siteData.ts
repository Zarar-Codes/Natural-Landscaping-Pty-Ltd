export const BUSINESS_INFO = {
  companyName: 'Natural Landscaping Pty Ltd',
  shortName: 'Natural Landscaping',
  abn: '89 688 017 870',
  buildersLicence: '485216C',
  insurance: 'Fully insured for public liability and workers’ compensation',
  phone: '02 4680 8654',
  phoneHref: 'tel:0246808654',
  location: 'Sydney, New South Wales, Australia',
  websiteUrl: 'https://naturallandscaping.com.au/',
  instagramUrl: 'https://www.instagram.com/natural_landscaping_au/',
  instagramHandle: '@natural_landscaping_au',
} as const;

export const PALETTE_PROPOSAL = [
  { name: 'Deep Forest', hex: '#243D32', role: 'Primary accent' },
  { name: 'Construction Green', hex: '#3F624B', role: 'Interactive green accent' },
  { name: 'Muted Sage', hex: '#879887', role: 'Supporting tone' },
  { name: 'Warm Concrete', hex: '#E8E5DD', role: 'Structural surface' },
  { name: 'Off-White', hex: '#F7F7F3', role: 'Primary canvas' },
  { name: 'Charcoal', hex: '#252A27', role: 'Main text & contrast' },
  { name: 'White', hex: '#FFFFFF', role: 'Surface highlight' },
] as const;

export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_sydney_development_1795692518712.jpg',
  landscapeConstruction: '/src/assets/images/service_landscape_construction_1795692520253.jpg',
  concreteWorks: '/src/assets/images/service_concrete_works_1795692520214.jpg',
  civilDevelopments: '/src/assets/images/service_civil_developments_1795692521167.jpg',
  maintenanceDisplay: '/src/assets/images/service_maintenance_display_1795692521935.jpg',
  oranParkDisplay: '/src/assets/images/project_oran_park_display_1795692522484.jpg',
  appinGrove: '/src/assets/images/project_appin_grove_streetscape_1795692523092.jpg',
  figtreeHill: '/src/assets/images/project_figtree_hill_civil_1795692522605.jpg',
  siteDelivery: '/src/assets/images/site_delivery_supervision_1795692546004.jpg',
} as const;

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  enquiryValue: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  operationalNote: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'landscape-construction',
    index: '01',
    title: 'Landscape Construction',
    enquiryValue: 'Landscape construction',
    description:
      'Hard and soft landscape packages for new builds, multi-lot residential releases and development projects.',
    ctaLabel: 'Discuss Landscape Construction',
    image: SITE_IMAGES.landscapeConstruction,
    imageAlt:
      'Representative architectural view of a completed hard and soft landscape package with retaining wall, timber deck, pavers and turf',
    deliverables: [
      'Retaining walls',
      'Fencing',
      'Paving',
      'Gardens',
      'Turf',
      'Decking',
      'Screens',
      'Irrigation',
    ],
    operationalNote:
      'Delivered by supervised trade teams working from tender plans and architectural schedules.',
  },
  {
    id: 'concrete',
    index: '02',
    title: 'Concrete',
    enquiryValue: 'Concrete',
    description:
      'Concrete works delivered as part of a coordinated external works program, supported by an in-house concrete team.',
    ctaLabel: 'Discuss Concrete Works',
    image: SITE_IMAGES.concreteWorks,
    imageAlt:
      'Representative architectural view of a newly finished exposed aggregate driveway, broom-finished footpath and kerb crossover',
    deliverables: [
      'Driveways',
      'Paths and footpaths',
      'Concrete slabs',
      'Decorative concrete',
      'Kerb and gutter where required within the project scope',
    ],
    operationalNote:
      'In-house concrete delivery removes the scheduling friction between separate concreters and landscape crews.',
  },
  {
    id: 'civil-landscapes',
    index: '03',
    title: 'Civil Landscapes & Developments',
    enquiryValue: 'Civil landscapes and developments',
    description:
      'External works and civil landscape delivery for residential developments, community spaces and multi-lot projects.',
    ctaLabel: 'Discuss Development Works',
    image: SITE_IMAGES.civilDevelopments,
    imageAlt:
      'Representative architectural view of a residential subdivision civil corridor with retaining walls, concrete pathway and street tree planting',
    deliverables: [
      'Site preparation',
      'Earthworks',
      'Drainage',
      'Pathways and crossovers',
      'Turf and soils',
      'Streetscapes',
      'Parks and gardens',
      'Street trees and mass planting',
    ],
    operationalNote:
      'Structured earthworks, drainage interfaces and public domain softworks aligned with broader civil works.',
  },
  {
    id: 'landscape-maintenance',
    index: '04',
    title: 'Landscape Maintenance',
    enquiryValue: 'Landscape maintenance',
    description:
      'Scheduled maintenance for completed developments, display homes and builder handover or defects periods.',
    ctaLabel: 'Discuss Maintenance',
    image: SITE_IMAGES.maintenanceDisplay,
    imageAlt:
      'Representative architectural view of an established display village streetscape with manicured turf and irrigated garden beds',
    deliverables: [
      'Development handover maintenance',
      'Display village presentation',
      'Builder defects-period support',
      'Commercial maintenance',
      'Scheduled site visits',
    ],
    operationalNote:
      'Continuity from construction into establishment using direct knowledge of installed plantings and irrigation.',
  },
];

export interface PortfolioProject {
  id: string;
  name: string;
  category: 'Display Precincts' | 'Residential Developments';
  projectType: string;
  featured?: boolean;
  overview: string;
  scopeOfWork: string[];
  constructionDetails: string;
  finishedResult: string;
  verificationNote: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'oran-park-display',
    name: 'Oran Park Display',
    category: 'Display Precincts',
    projectType: 'Display home precinct external works',
    featured: true,
    overview:
      'Oran Park Display is featured within Natural Landscaping’s portfolio of Sydney display village and residential estate installations.',
    scopeOfWork: [
      'Hard and soft landscape installation',
      'Pedestrian concrete pathways and entry interfaces',
      'Garden bed preparation, mulching and planting',
      'Turf installation and ongoing display presentation',
    ],
    constructionDetails:
      'Display precinct external works require clean concrete-to-garden junctions, consistent soil and mulch profiles, and neat boundary presentation suited to high-foot-traffic sales environments.',
    finishedResult:
      'Completed display home streetscape presentation combining structured planting, turf verges and clean pedestrian access.',
    verificationNote:
      'Project name verified from naturallandscaping.com.au. Accompanying imagery represents Australian display precinct external works rather than archival site photographs.',
    gallery: [
      {
        src: SITE_IMAGES.oranParkDisplay,
        alt: 'Oran Park Display — representative Australian display precinct frontage with concrete paths and planting',
        caption: 'Representative visual: Display precinct entry paths, planter walls and turf verges.',
      },
      {
        src: SITE_IMAGES.maintenanceDisplay,
        alt: 'Oran Park Display — representative established display streetscape maintenance view',
        caption: 'Representative visual: Scheduled display frontage presentation and irrigated beds.',
      },
      {
        src: SITE_IMAGES.landscapeConstruction,
        alt: 'Oran Park Display — representative hardscape and timber screen detailing',
        caption: 'Representative visual: Hardscape paving, retaining edge and timber screening.',
      },
    ],
  },
  {
    id: 'appin-grove',
    name: 'Appin Grove',
    category: 'Residential Developments',
    projectType: 'Residential development external works',
    overview:
      'Appin Grove is listed on Natural Landscaping’s official portfolio as part of its residential development delivery across Sydney’s south-western growth corridor.',
    scopeOfWork: [
      'Residential lot landscape construction',
      'Frontage turf and garden bed establishment',
      'Coordinated driveway and pathway concrete interfaces',
      'Streetscape tree and verge presentation',
    ],
    constructionDetails:
      'Multi-lot residential development releases depend on consistent lot-to-lot levels, clean crossovers between driveways and council footpaths, and orderly site supervision.',
    finishedResult:
      'Coordinated streetscape presentation across adjoining residential frontages ready for handover.',
    verificationNote:
      'Project name verified from naturallandscaping.com.au. Accompanying imagery is representative of multi-lot external works standards.',
    gallery: [
      {
        src: SITE_IMAGES.appinGrove,
        alt: 'Appin Grove — representative multi-lot residential development streetscape',
        caption: 'Representative visual: Coordinated streetscape frontages, driveways and footpaths.',
      },
      {
        src: SITE_IMAGES.concreteWorks,
        alt: 'Appin Grove — representative driveway and footpath concrete finish',
        caption: 'Representative visual: Exposed aggregate driveway adjoining broom-finished path.',
      },
    ],
  },
  {
    id: 'figtree-hill',
    name: 'Figtree Hill',
    category: 'Residential Developments',
    projectType: 'Civil landscape and residential development works',
    overview:
      'Figtree Hill is highlighted on Natural Landscaping’s official homepage portfolio among recent development projects in New South Wales.',
    scopeOfWork: [
      'Retaining wall and level-change interfaces',
      'Perimeter and boundary fencing',
      'Turf embankments and soft landscape installation',
      'Pathway connections and streetscape finishes',
    ],
    constructionDetails:
      'Sloped residential estates require careful sequencing between retaining structures, boundary fencing, drainage grades and turf installation to keep adjacent lots clean and stable.',
    finishedResult:
      'Structured tiered lot edges, retaining finishes and pedestrian corridor turfing across undulating ground.',
    verificationNote:
      'Project name verified from naturallandscaping.com.au. Accompanying imagery is representative of tiered residential development external works.',
    gallery: [
      {
        src: SITE_IMAGES.figtreeHill,
        alt: 'Figtree Hill — representative sloped residential estate with retaining walls and fencing',
        caption: 'Representative visual: Tiered sleeper retaining walls, fencing and footpath corridor.',
      },
      {
        src: SITE_IMAGES.civilDevelopments,
        alt: 'Figtree Hill — representative civil landscape swale and street tree planting',
        caption: 'Representative visual: Civil corridor pathway, rock retaining and street trees.',
      },
    ],
  },
  {
    id: 'appin-display',
    name: 'Appin Display',
    category: 'Display Precincts',
    projectType: 'Display home landscape construction & presentation',
    overview:
      'Appin Display is featured in Natural Landscaping’s project portfolio, demonstrating display home external works delivery in Sydney’s outer south-west.',
    scopeOfWork: [
      'Display frontage hard and soft landscaping',
      'Paving, edging and garden installation',
      'Turf and irrigation setup',
      'Display presentation readiness',
    ],
    constructionDetails:
      'Display home external works balance architectural finishes with durable, maintainable plant selections and crisp paving transitions.',
    finishedResult:
      'Established display frontage prepared for ongoing presentation and client inspections.',
    verificationNote:
      'Project name verified from naturallandscaping.com.au. Accompanying imagery is representative of display home landscaping standards.',
    gallery: [
      {
        src: SITE_IMAGES.landscapeConstruction,
        alt: 'Appin Display — representative display home hard and soft landscape finish',
        caption: 'Representative visual: Retaining wall, pavers, timber decking and turf finish.',
      },
      {
        src: SITE_IMAGES.oranParkDisplay,
        alt: 'Appin Display — representative display village pedestrian approach',
        caption: 'Representative visual: Entry steps, planter borders and street frontage.',
      },
    ],
  },
];

export const DELIVERY_STAGES = [
  {
    step: '01',
    title: 'Estimating',
    summary:
      'Natural Landscaping quotes from project plans with detailed scope breakdowns and clear commercial assumptions.',
    items: [
      'Review architectural, civil and landscape plans',
      'Itemised scope breakdowns across external trades',
      'Transparent estimating assumptions and inclusions',
      'Early identification of level, drainage and concrete interfaces',
    ],
    image: SITE_IMAGES.siteDelivery,
    imageAlt: 'Site supervisor reviewing rolled project plans on site near concrete formwork',
  },
  {
    step: '02',
    title: 'Coordination',
    summary:
      'Project managers coordinate the external works delivery program directly with the client’s wider construction schedule.',
    items: [
      'Alignment with builder and developer site programs',
      'Coordinated sequencing of civil, concrete and softscape trades',
      'Pre-start planning and site access scheduling',
      'Single point of communication for project managers',
    ],
    image: SITE_IMAGES.civilDevelopments,
    imageAlt: 'Coordinated residential development pathway, retaining wall and civil landscape corridor',
  },
  {
    step: '03',
    title: 'Site Delivery',
    summary:
      'Site supervisors oversee our trade teams and in-house concrete crew across every stage of external works.',
    items: [
      'Dedicated onsite supervision across active lots',
      'In-house concrete team for driveways, paths and slabs',
      'Earthworks, drainage, retaining walls, fencing and softscapes',
      'Clean, well-managed work zones alongside other trades',
    ],
    image: SITE_IMAGES.concreteWorks,
    imageAlt: 'Completed concrete driveway and footpath seamlessly integrated with front landscaping',
  },
  {
    step: '04',
    title: 'Quality & Handover',
    summary:
      'We verify the agreed installation standard prior to practical completion and support ongoing maintenance requirements.',
    items: [
      'Quality checks across concrete finishes, levels and planting',
      'Clean site handover ready for builder or developer sign-off',
      'Seamless transition into display or handover maintenance',
      'Defects-period support backed by installation familiarity',
    ],
    image: SITE_IMAGES.maintenanceDisplay,
    imageAlt: 'Established display streetscape maintained at handover quality standard',
  },
] as const;

export const WHY_DIFFERENTIATORS = [
  {
    title: 'One Contractor',
    description:
      'Multiple external works delivered under one contractor and one coordinated scope of responsibility.',
  },
  {
    title: 'Clear Estimating',
    description:
      'Quotes prepared directly from project plans with itemised scope breakdowns and clear assumptions.',
  },
  {
    title: 'Project Coordination',
    description:
      'Project managers schedule external trades in alignment with your wider construction program.',
  },
  {
    title: 'Onsite Supervision',
    description:
      'Experienced site supervisors oversee delivery, workmanship quality and trade-team coordination on site.',
  },
  {
    title: 'In-House Concrete',
    description:
      'Driveways, paths, slabs and crossovers coordinated through our own concrete team alongside landscaping.',
  },
  {
    title: 'Continuity Into Maintenance',
    description:
      'Scheduled maintenance continues after handover for display homes, estates and builder defects periods.',
  },
] as const;
