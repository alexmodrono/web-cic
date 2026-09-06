import config from '@payload-config';
import { getPayload } from 'payload';
import { siteUrl } from '@/site-url';
import Landing from './Landing';

// Content comes from Payload on every request, so the container image builds without a database
// and a published change is live immediately. A dozen local queries cost a few milliseconds.
export const dynamic = 'force-dynamic';

export default async function Page() {
  const payload = await getPayload({ config });
  const published = { _status: { equals: 'published' as const } };
  const [hero, about, what, fund, beyond, careers, peopleSection, contact, settings, programmes, events, people] = await Promise.all([
    payload.findGlobal({ slug: 'hero' }),
    payload.findGlobal({ slug: 'about' }),
    payload.findGlobal({ slug: 'what-we-do' }),
    payload.findGlobal({ slug: 'fund' }),
    payload.findGlobal({ slug: 'beyond' }),
    payload.findGlobal({ slug: 'careers' }),
    payload.findGlobal({ slug: 'people-section' }),
    payload.findGlobal({ slug: 'contact' }),
    payload.findGlobal({ slug: 'settings' }),
    payload.find({ collection: 'programmes', where: published, sort: '_order', limit: 12, depth: 0 }),
    payload.find({ collection: 'events', where: published, sort: '_order', limit: 3, depth: 1 }),
    payload.find({ collection: 'people', where: published, sort: '_order', limit: 40, depth: 1 }),
  ]);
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
    sameAs: [settings.instagram, settings.linkedin],
    address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      <Landing
        content={{ hero, about, what, fund, beyond, careers, peopleSection, contact, settings, programmes: programmes.docs, events: events.docs, people: people.docs }}
      />
    </>
  );
}
