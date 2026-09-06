import type { MetadataRoute } from 'next';
import { siteUrl } from '@/site-url';

// Rendered per request so SITE_URL from the container's environment is used, not a build-time value.
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl()}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 }];
}
