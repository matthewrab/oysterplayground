import { getInsights } from '@/lib/content';

const BASE_URL = 'https://oystergroup.ca';

/** Escape XML-significant characters in text nodes. */
function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const insights = getInsights();

  const items = insights
    .map((insight) => {
      const link = insight.externalUrl
        ? insight.externalUrl
        : `${BASE_URL}/insights/${insight.slug}`;
      const pubDate = new Date(insight.date).toUTCString();
      const guid = `${BASE_URL}/insights/${insight.slug}`;

      return [
        '    <item>',
        `      <title>${escapeXml(insight.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <description>${escapeXml(insight.excerpt)}</description>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <guid isPermaLink="false">${escapeXml(guid)}</guid>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    '    <title>Oyster Group — In the News</title>',
    `    <link>${BASE_URL}/insights</link>`,
    '    <description>Media appearances, op-eds, and articles from the Oyster Group team.</description>',
    '    <language>en-CA</language>',
    items,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'content-type': 'application/rss+xml; charset=utf-8',
    },
  });
}
