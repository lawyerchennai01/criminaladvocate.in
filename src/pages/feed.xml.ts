import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { POSTS, NEWS } from '../data/content';

// RSS feed of the latest articles (the WordPress site served one at /feed/, which now redirects here).
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = () => {
  const items = [...POSTS, ...NEWS].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 40);
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>` +
    `<title>${esc(SITE.name)}</title><link>${SITE.url}/</link><description>${esc(SITE.description)}</description><language>en-IN</language>` +
    `<atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml" />` +
    items
      .map(
        (i) =>
          `<item><title>${esc(i.title)}</title><link>${SITE.url}${i.path}</link><guid isPermaLink="true">${SITE.url}${i.path}</guid>` +
          `<pubDate>${new Date(i.date + 'T00:00:00Z').toUTCString()}</pubDate><description>${esc(i.description)}</description></item>`,
      )
      .join('') +
    `</channel></rss>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
