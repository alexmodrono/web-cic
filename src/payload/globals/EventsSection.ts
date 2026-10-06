import type { GlobalConfig } from 'payload';
import { isEditor, publishedOrStaff } from '../access';
import { headingFields } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: isEditor }, hooks: { afterChange: [revalidateGlobal] } };

export const EventsSection: GlobalConfig = {
  slug: 'events-section',
  label: '6. Upcoming events',
  admin: { group: 'Page sections', description: 'Heading of the homepage events preview. The next three dated events appear automatically; events themselves are edited under Content → Events.' },
  ...base,
  fields: [
    ...headingFields('Upcoming events.', 'See what’s next.'),
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'View all events', maxLength: 30, admin: { description: 'Link to the Events page.' } },
    { name: 'emptyTitle', type: 'text', required: true, defaultValue: 'More conversations to come.', maxLength: 60, admin: { description: 'Shown when no upcoming event has a date yet.' } },
    { name: 'emptyText', type: 'textarea', required: true, defaultValue: 'New dates will be announced here soon. Explore our past events in the meantime.', maxLength: 160 },
  ],
};
