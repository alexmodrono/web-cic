import type { CollectionConfig } from 'payload';
import { canWriteContent, isEditor, publishedOrStaff } from '../access';
import { revalidateAfterChange, revalidateAfterDelete } from '../revalidate';
import { validateLinkedIn } from '../linkedin';

export const Events: CollectionConfig = {
  slug: 'events',
  orderable: true,
  versions: { drafts: true },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'date', '_status'], group: 'Content', description: 'Add an event and publish it to show it on /events. Upcoming events are determined automatically from the event date (Madrid time) and also appear on the homepage.' },
  access: { read: publishedOrStaff, create: canWriteContent, update: canWriteContent, delete: isEditor },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 70 },
    { name: 'text', label: 'Brief description', type: 'textarea', required: true, maxLength: 280 },
    { name: 'date', label: 'Event date', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' }, description: 'Today and future dates appear as upcoming automatically. Leave blank when the exact date is unknown or still to be confirmed; explain the known month in the description.' } },
    { name: 'linkedin', label: 'LinkedIn link', type: 'text', validate: validateLinkedIn, admin: { description: 'Link to the event announcement or post on LinkedIn.' } },
    { name: 'image', label: 'Picture', type: 'upload', relationTo: 'media', required: true },
    { type: 'collapsible', label: 'Optional category and archive details', admin: { initCollapsed: true }, fields: [
      { name: 'tag', label: 'Category', type: 'text', maxLength: 48, admin: { description: 'Optional short category, such as PRIVATE EQUITY.' } },
      { name: 'year', type: 'number', min: 1900, max: 2200, admin: { description: 'For historical events with no exact date. A confirmed Event date takes precedence.' } },
    ] },
  ],
};
