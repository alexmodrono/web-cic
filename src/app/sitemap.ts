import type { MetadataRoute } from 'next';
import { siteUrl } from '@/site-url';
import { getContent } from './(site)/content';

// Rendered per request so SITE_URL from the container's environment is used, not a build-time value.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { legal } = await getContent();
  return [
    { url: `${siteUrl()}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl()}/members`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl()}/events`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl()}/history`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    // Legal pages exist only once an admin has written them.
    ...(legal.legalNotice?.trim() ? [{ url: `${siteUrl()}/legal-notice`, changeFrequency: 'yearly' as const, priority: 0.2 }] : []),
    ...(legal.privacy?.trim() ? [{ url: `${siteUrl()}/privacy`, changeFrequency: 'yearly' as const, priority: 0.2 }] : []),
  ];
}
