import type { MetadataRoute } from 'next';

/* Indexing is OFF for now — this is a pre-launch mockup. Disallow all crawlers.
   To go live: restore `allow: '/'`, re-add the sitemap line, and flip the
   `robots` block in app/layout.tsx back to index/follow. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      disallow: '/',
    },
  };
}
