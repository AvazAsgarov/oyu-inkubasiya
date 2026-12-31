import type { APIRoute } from 'astro';
import { LANGS, PAGES, postUrl, type Text } from '@/lib/i18n';
import { posts } from '@/lib/posts';
import { abs } from '@/lib/seo';

const entry = (urls: Text, date?: string) =>
  LANGS.map(
    (lang) =>
      `<url><loc>${abs(urls[lang])}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}` +
      [...LANGS.map((l) => [l, urls[l]]), ['x-default', urls.az]].map(([l, url]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(url)}"/>`).join('') +
      '</url>',
  ).join('\n');

export const GET: APIRoute = () => {
  const pages = Object.values(PAGES).map((urls) => entry(urls));
  const articles = posts.map((post) => entry({ az: postUrl('az', post.code), en: postUrl('en', post.code) }, post.date.iso));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages, ...articles].join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
