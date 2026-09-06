import config from '@payload-config';
import { unstable_cache } from 'next/cache';
import { getPayload } from 'payload';
import type { LandingContent } from './Landing';

// One cached read of everything the landing page shows. Payload hooks invalidate the tag on every
// publish, so an edit is live on the next request while ordinary requests skip the database entirely.
export const CONTENT_TAG = 'content';

export const getContent = unstable_cache(
  async (): Promise<LandingContent> => {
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
    return { hero, about, what, fund, beyond, careers, peopleSection, contact, settings, programmes: programmes.docs, events: events.docs, people: people.docs };
  },
  ['landing-content'],
  { tags: [CONTENT_TAG] },
);
