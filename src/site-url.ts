/** Public origin of the site, used for canonical URLs, sitemap, Open Graph and Payload's CSRF/CORS lists. */
export const siteUrl = () => (process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '');
