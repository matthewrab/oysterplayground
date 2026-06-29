import type { MetadataRoute } from 'next';
import {
  getPeople,
  getWork,
  getInsights,
} from '@/lib/content';

const BASE_URL = 'https://oystergroup.ca';
const LAST_MODIFIED = new Date('2026-06-29');

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${BASE_URL}${path}`;

  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }[] = [
    { path: '/', changeFrequency: 'weekly', priority: 1 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/crisis', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/crisis/readiness-quiz', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/work', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/insights', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
    { path: '/careers', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/accessibility', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/modern-slavery', changeFrequency: 'yearly', priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: url(r.path),
    lastModified: LAST_MODIFIED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const peopleEntries: MetadataRoute.Sitemap = getPeople().map((p) => ({
    url: url(`/people/${p.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const workEntries: MetadataRoute.Sitemap = getWork().map((w) => ({
    url: url(`/work/${w.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const insightEntries: MetadataRoute.Sitemap = getInsights().map((i) => ({
    url: url(`/insights/${i.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...peopleEntries,
    ...workEntries,
    ...insightEntries,
  ];
}
