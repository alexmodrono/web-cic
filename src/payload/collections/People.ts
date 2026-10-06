import type { CollectionConfig } from 'payload';
import { canWriteContent, isEditor, publishedOrStaff } from '../access';
import { revalidateAfterChange, revalidateAfterDelete } from '../revalidate';
import { validateLinkedIn } from '../linkedin';

export const People: CollectionConfig = {
  slug: 'people',
  labels: { singular: 'Profile', plural: 'Members & alumni' },
  orderable: true,
  versions: { drafts: true },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'group', 'featured', 'role', '_status'], group: 'Content', description: 'Add board members and alumni here. Choose the profile type, fill in their details and publish. Destacado includes a profile in its homepage showcase and gives it a larger portrait in its own section on the Members page. Drag to set the order.' },
  access: { read: publishedOrStaff, create: canWriteContent, update: canWriteContent, delete: isEditor },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'group', label: 'Profile type', type: 'select', required: true, defaultValue: 'board', options: [{ label: 'Leadership (executive board)', value: 'presidency' }, { label: 'Executive board', value: 'board' }, { label: 'Alumni', value: 'alumni' }], admin: { description: 'Choose Alumni for former members. Their profiles appear in the alumni section, separate from the current board.' } },
    { name: 'name', type: 'text', required: true, maxLength: 60 },
    { name: 'role', label: 'Position', type: 'text', maxLength: 40, admin: { description: 'Club position or, for alumni, an optional professional role.' } },
    { name: 'studies', label: 'Major / studies', type: 'text', maxLength: 120, admin: { description: 'Current or completed degree. You can include the graduation year and exchange universities, for example BBA ’28 · Wharton / SMU.' } },
    { name: 'companies', label: 'Previous companies', type: 'relationship', relationTo: 'organisations', hasMany: true, filterOptions: { type: { equals: 'company' } }, admin: { isSortable: true, description: 'Choose from Companies & universities, or create a new entry from here. Drag to set the order shown on the profile.' } },
    { name: 'linkedin', label: 'LinkedIn link', type: 'text', validate: validateLinkedIn, admin: { description: 'Full LinkedIn profile URL.' } },
    { name: 'featured', label: 'Destacado', type: 'checkbox', defaultValue: false, admin: { description: 'Highlight this profile with a larger portrait on the Members page. The homepage previews the first two highlighted board members and up to four alumni, prioritising highlighted alumni and filling remaining places in profile order.' } },
    { name: 'photo', type: 'upload', relationTo: 'media', admin: { description: 'Portrait, at least 800px tall. Shown for every member.' } },
  ],
};
