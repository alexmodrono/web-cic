import type { CollectionConfig } from 'payload';
import { canWriteContent, isEditor, publishedOrStaff } from '../access';
import { revalidateAfterChange, revalidateAfterDelete } from '../revalidate';

export const Programmes: CollectionConfig = {
  slug: 'programmes',
  orderable: true,
  versions: { drafts: true },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'summary', '_status'], group: 'Content', description: 'The programme list on the film. Drag rows to reorder. Keep descriptions short: they sit over the video on phones.' },
  access: { read: publishedOrStaff, create: canWriteContent, update: canWriteContent, delete: isEditor },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 40, admin: { description: 'Example: Analyst programme.' } },
    { name: 'summary', type: 'text', required: true, maxLength: 48, admin: { description: 'One line shown when the programme is opened. Example: Build your foundations.' } },
    { name: 'description', type: 'textarea', required: true, maxLength: 320, admin: { description: 'Two or three sentences at most.' } },
    { name: 'tags', type: 'text', maxLength: 80, admin: { description: 'Separate with a middle dot. Example: Accounting · Valuation · Stock pitches' } },
  ],
};
