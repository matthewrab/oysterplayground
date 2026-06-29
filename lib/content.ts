/* ============================================================
   Content access layer — stands in for GROQ queries (§7A.1).
   Pages import these; the data source swaps to Sanity later
   without touching components. All functions are sync over local
   data but typed/shaped to allow an async GROQ swap.
   ============================================================ */

import { people } from './data/people';
import { services } from './data/services';
import { work } from './data/work';
import { insights } from './data/insights';
import { offices } from './data/offices';
import { roles } from './data/careers';
import { siteSettings, crisisQuiz } from './data/settings';
import { TIER_ORDER } from './types';
import type { Person, Service, Work, Insight, Role, Office } from './types';

/* ---------------- People ---------------- */
export const getPeople = (): Person[] =>
  [...people].sort((a, b) => a.order - b.order);

export const getPersonBySlug = (slug: string): Person | undefined =>
  people.find((p) => p.slug === slug);

/** People grouped by tier in display order (§7.5). */
export const getPeopleByTier = (): { tier: Person['tier']; people: Person[] }[] =>
  TIER_ORDER.map((tier) => ({
    tier,
    people: getPeople().filter((p) => p.tier === tier),
  })).filter((g) => g.people.length > 0);

/** Curated homepage subset — Partners (§7.5). */
export const getLeadership = (): Person[] =>
  getPeople().filter((p) => p.tier === 'partner');

/* ---------------- Services ---------------- */
export const getServices = (): Service[] =>
  [...services].sort((a, b) => a.order - b.order);

export const getServiceBySlug = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);

export const getHomeServices = (): Service[] =>
  getServices().filter((s) => s.featuredOnHome);

/* ---------------- Work ---------------- */
export const getWork = (): Work[] => [...work];

export const getWorkBySlug = (slug: string): Work | undefined =>
  work.find((w) => w.slug === slug);

export const getFeaturedWork = (): Work[] => work.filter((w) => w.featured);

export const getWorkSectors = (): string[] =>
  Array.from(new Set(work.map((w) => w.sector))).sort();

/* ---------------- Insights ---------------- */
export const getInsights = (): Insight[] =>
  [...insights].sort((a, b) => (a.date < b.date ? 1 : -1));

export const getInsightBySlug = (slug: string): Insight | undefined =>
  insights.find((i) => i.slug === slug);

export const getRecentInsights = (n = 3): Insight[] => getInsights().slice(0, n);

export const getInsightTags = (): string[] =>
  Array.from(new Set(insights.flatMap((i) => i.sectorTags))).sort();

export const getInsightsByPerson = (slug: string): Insight[] =>
  getInsights().filter((i) => i.author.includes(slug));

/* ---------------- Careers ---------------- */
export const getRoles = (): Role[] => roles.filter((r) => r.open);
export const getRoleBySlug = (slug: string): Role | undefined =>
  roles.find((r) => r.slug === slug);
export const getDepartments = (): string[] =>
  Array.from(new Set(getRoles().map((r) => r.department))).sort();

/* ---------------- Offices ---------------- */
export const getOffices = (): Office[] =>
  [...offices].sort((a, b) => a.order - b.order);

/* ---------------- Singletons ---------------- */
export const getSiteSettings = () => siteSettings;
export const getCrisisQuiz = () => crisisQuiz;

/* ---------------- Cross-reference resolvers ---------------- */
export const resolvePeople = (slugs: string[] = []): Person[] =>
  slugs.map(getPersonBySlug).filter((p): p is Person => Boolean(p));

export const resolveWork = (slugs: string[] = []): Work[] =>
  slugs.map(getWorkBySlug).filter((w): w is Work => Boolean(w));

export const resolveServices = (slugs: string[] = []): Service[] =>
  slugs.map(getServiceBySlug).filter((s): s is Service => Boolean(s));

export const resolveInsights = (slugs: string[] = []): Insight[] =>
  slugs.map(getInsightBySlug).filter((i): i is Insight => Boolean(i));

/** Reverse joins: who/what references a given slug. */
export const getWorkForService = (serviceSlug: string): Work[] =>
  work.filter((w) => w.service.includes(serviceSlug));

export const getWorkForPerson = (personSlug: string): Work[] =>
  work.filter((w) => w.relatedPeople?.includes(personSlug));

export const getPeopleForService = (serviceSlug: string): Person[] =>
  resolvePeople(getServiceBySlug(serviceSlug)?.relatedPeople ?? []);

/* ---------------- Search ---------------- */
export interface SearchResult {
  type: 'Service' | 'People' | 'Work' | 'Insight';
  title: string;
  href: string;
  excerpt: string;
}

export const searchContent = (query: string): SearchResult[] => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results: SearchResult[] = [];

  for (const s of services) {
    if ((s.title + s.summary + s.subCapabilities.join(' ')).toLowerCase().includes(q))
      results.push({ type: 'Service', title: s.title, href: `/services/${s.slug}`, excerpt: s.summary });
  }
  for (const p of people) {
    if ((p.name + p.role + p.focusAreas.join(' ') + p.bio.join(' ')).toLowerCase().includes(q))
      results.push({ type: 'People', title: p.name, href: `/people/${p.slug}`, excerpt: p.role });
  }
  for (const w of work) {
    if ((w.title + w.sector + w.challenge + w.outcome).toLowerCase().includes(q))
      results.push({ type: 'Work', title: w.title, href: `/work/${w.slug}`, excerpt: w.sector });
  }
  for (const i of insights) {
    if ((i.title + i.excerpt + i.sectorTags.join(' ')).toLowerCase().includes(q))
      results.push({ type: 'Insight', title: i.title, href: `/insights/${i.slug}`, excerpt: i.excerpt });
  }
  return results;
};

/* ---------------- Formatting ---------------- */
export const formatDate = (iso: string): string =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
