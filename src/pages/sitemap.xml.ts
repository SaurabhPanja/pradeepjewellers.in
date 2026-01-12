import type { APIRoute } from 'astro';
import { siteConfig } from '../config/siteConfig';

const urls = [
  '/',
  '/get-quote',
  '/products',
  '/craftsmanship',
  '/testimonials',
  '/suvarna-vriddhi-yojana',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/thank-you',
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `<url>
  <loc>${siteConfig.siteUrl}${path}</loc>
  <lastmod>${today}</lastmod>
  <changefreq>weekly</changefreq>
</url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};
