import type { MetadataRoute } from 'next';
import { siteUrl } from '@/site-url';

// Everyone may crawl the page and the media it embeds; the admin and the API are not content.
// Rendered per request so SITE_URL from the container's environment is used, not a build-time value.
export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/api/'] }],
    sitemap: `${siteUrl()}/sitemap.xml`,
    host: siteUrl(),
  };
}
