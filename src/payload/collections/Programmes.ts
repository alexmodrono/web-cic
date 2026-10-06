import type { CollectionConfig } from 'payload';
import { canWriteContent, isEditor, publishedOrStaff } from '../access';
import { revalidateAfterChange, revalidateAfterDelete } from '../revalidate';

export const Programmes: CollectionConfig = {
  slug: 'programmes',
  orderable: true,
  versions: { drafts: true },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'audience', '_status'], group: 'Content', description: 'Ways to join, shown as numbered rows in the blue panel. Drag rows to reorder.' },
  access: { read: publishedOrStaff, create: canWriteContent, update: canWriteContent, delete: isEditor },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 40, admin: { description: 'Example: Analyst Programme.' } },
    { name: 'audience', type: 'text', required: true, maxLength: 90, admin: { description: 'Who it is for, in one line. Example: Every Comillas student.' } },
    { name: 'description', type: 'textarea', required: true, maxLength: 160, admin: { description: 'What members do, in one sentence.' } },
    { name: 'selection', type: 'textarea', required: true, maxLength: 140, admin: { description: 'How to join. One step per line; the steps are joined with arrows.' } },
    // Retained for compatibility; the programme rows no longer display them.
    { name: 'summary', type: 'text', maxLength: 48, admin: { hidden: true } },
    { name: 'tags', type: 'text', maxLength: 80, admin: { hidden: true } },
  ],
};
