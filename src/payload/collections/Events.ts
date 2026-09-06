import type { CollectionConfig } from 'payload';
import { canWriteContent, isEditor, publishedOrStaff } from '../access';
import { revalidateAfterChange, revalidateAfterDelete } from '../revalidate';

export const Events: CollectionConfig = {
  slug: 'events',
  orderable: true,
  versions: { drafts: true },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'tag', '_status'], group: 'Content', description: 'Cards in "Beyond the classroom". The first three published events are shown, in this order.' },
  access: { read: publishedOrStaff, create: canWriteContent, update: canWriteContent, delete: isEditor },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 70 },
    { name: 'tag', type: 'text', required: true, maxLength: 48, admin: { description: 'Category and date in caps. Example: PRIVATE EQUITY / APRIL 2025' } },
    { name: 'text', type: 'textarea', required: true, maxLength: 280 },
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
  ],
};
