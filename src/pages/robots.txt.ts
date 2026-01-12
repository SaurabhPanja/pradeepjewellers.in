import type { APIRoute } from 'astro';
import { siteConfig } from '../config/siteConfig';

export const GET: APIRoute = () =>
  new Response(
    `User-agent: *
Allow: /
Sitemap: ${siteConfig.siteUrl}/sitemap.xml
`,
    {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
      },
    }
  );
