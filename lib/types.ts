/* ============================================================
   Content types — mirror the Sanity document schemas (§7A.1).
   The placeholder data layer (lib/data/*) returns these shapes,
   so swapping in real GROQ queries later is a drop-in change.
   ============================================================ */

export type PersonTier =
  | 'partner'
  | 'vp'
  | 'seniorAdvisor'
  | 'seniorConsultant'
  | 'consultant'
  | 'intern';

export const TIER_LABELS: Record<PersonTier, string> = {
  partner: 'Partners',
  vp: 'Vice President',
  seniorAdvisor: 'Senior Advisors',
  seniorConsultant: 'Senior Consultants',
  consultant: 'Consultant',
  intern: 'Intern',
};

/** Display order of tiers, leadership first (§7.5). */
export const TIER_ORDER: PersonTier[] = [
  'partner',
  'vp',
  'seniorAdvisor',
  'seniorConsultant',
  'consultant',
  'intern',
];

export interface Person {
  _id: string;
  name: string;
  slug: string;
  role: string;
  tier: PersonTier;
  order: number;
  /** Portrait — rendered monochrome/duotone toward Ink (§9). */
  portrait?: string;
  /** Body bio — Portable Text in Sanity; plain paragraphs here. */
  bio: string[];
  focusAreas: string[];
  email: string;
  linkedin?: string;
  relatedWork?: string[]; // work slugs
  relatedInsights?: string[]; // insight slugs
}

export type InsightType = 'video' | 'inTheNews' | 'article';

export const INSIGHT_TYPE_LABELS: Record<InsightType, string> = {
  video: 'Video',
  inTheNews: 'In the News',
  article: 'Article',
};

export interface Insight {
  _id: string;
  title: string;
  slug: string;
  type: InsightType;
  date: string; // ISO
  author: string[]; // person slugs
  outlet?: string; // video / news
  externalUrl?: string; // outbound items
  videoEmbed?: string; // oEmbed / url
  thumbnail?: string;
  excerpt: string;
  body?: string[]; // article type
  sectorTags: string[];
  featured: boolean;
}

export interface Work {
  _id: string;
  title: string;
  slug: string;
  sector: string;
  service: string[]; // service slugs
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  heroImage?: string;
  relatedPeople?: string[]; // person slugs
  relatedInsights?: string[];
  featured: boolean;
  /** Oyster's work is discreet — hides/abstracts client identity (§7A.1). */
  anonymised: boolean;
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  body: string[];
  /** Line-icon key (§9) — maps to components/icons. */
  icon: string;
  subCapabilities: string[];
  order: number;
  relatedWork?: string[];
  relatedPeople?: string[];
  /** Surfaced as a homepage service card, vs. detail-only. */
  featuredOnHome: boolean;
}

export interface Role {
  _id: string;
  title: string;
  slug: string;
  location: string;
  employmentType: string;
  department: string;
  description: string[];
  applyMethod: string; // email or url
  open: boolean;
}

export interface Office {
  _id: string;
  city: string;
  address: string[];
  phone?: string;
  email: string;
  order: number;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteSettings {
  primaryNav: NavLink[];
  footerNav: { heading: string; links: NavLink[] }[];
  crisis: {
    email: string;
    phone?: string; // tel: — placeholder until supplied (§12)
    hours?: string;
    note: string;
  };
  general: { email: string; address: string };
  careersEmail: string;
  social: { label: string; href: string }[];
  newsletter: { heading: string; note: string };
}

export interface CrisisQuestion {
  id: number;
  prompt: string;
  serviceTag: string; // service slug the question maps to
  serviceLabel: string;
}

export interface CrisisBand {
  label: string;
  min: number;
  max: number;
  copy: string;
  /** 'weakest' = name the lowest-scoring service area (§7A.12C). */
  routesTo: string | 'weakest';
  showHotline?: boolean;
}

export interface CrisisQuiz {
  questions: CrisisQuestion[];
  bands: CrisisBand[];
  /** Cycling words for the crisis hero (§7A.12A). */
  cyclingWords: string[];
}
