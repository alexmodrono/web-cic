import { siteUrl } from '@/site-url';
import { getContent } from './content';
import Landing from './Landing';
import SiteFooter from './SiteFooter';
import { madridDate } from './event-dates';

// The route is dynamic so the image builds without a database; the content itself is served from
// Next's data cache and refreshed by Payload's publish hooks, so most requests never touch Postgres.
export const dynamic = 'force-dynamic';

export default async function Page() {
  const content = await getContent();
  const { settings } = content;
  // Structured data so search engines and assistants can identify the club, its logo and its profiles.
  const organisation = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Comillas Investment Club',
    url: `${siteUrl()}/`,
    logo: `${siteUrl()}/images/crest.webp`,
    email: settings.email,
    foundingDate: '2019',
    description: settings.metaDescription,
    sameAs: settings.socialLinks?.map(({ url }) => url) ?? [],
    address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      <Landing content={content} today={madridDate(new Date())} />
      {/* Rendered on the server, outside the interactive landing page, so the QR code is drawn there. */}
      <SiteFooter settings={settings} legal={content.legal} showForm={false} />
    </>
  );
}
