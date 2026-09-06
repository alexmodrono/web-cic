import type { CollectionConfig } from 'payload';
import { canWriteContent, isEditor, publishedOrStaff } from '../access';
import { revalidateAfterChange, revalidateAfterDelete } from '../revalidate';

export const People: CollectionConfig = {
  slug: 'people',
  orderable: true,
  versions: { drafts: true },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'role', 'group', '_status'], group: 'Content', description: 'The presidency shows portraits; the wider board is a list of names. Drag to reorder.' },
  access: { read: publishedOrStaff, create: canWriteContent, update: canWriteContent, delete: isEditor },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 60 },
    { name: 'role', type: 'text', maxLength: 40, admin: { description: 'Shown under presidency portraits. Example: Co-Vice President.' } },
    { name: 'group', type: 'select', required: true, defaultValue: 'board', options: [{ label: 'Presidency (portrait)', value: 'presidency' }, { label: 'Wider board (name only)', value: 'board' }] },
    { name: 'photo', type: 'upload', relationTo: 'media', admin: { description: 'Portrait, at least 800px tall. Shown for the presidency.' } },
    { name: 'studies', type: 'text', maxLength: 80, admin: { description: 'Current studies. Example: Bachelor of Business Administration' } },
    { name: 'occupations', type: 'textarea', maxLength: 200, admin: { description: 'Current or previous roles outside the club, one per line.' } },
    { name: 'linkedin', type: 'text', admin: { description: 'LinkedIn profile URL.' } },
  ],
};
