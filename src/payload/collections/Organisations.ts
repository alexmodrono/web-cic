import type { CollectionConfig } from 'payload';
import { isEditor } from '../access';
import { revalidateAfterChange, revalidateAfterDelete } from '../revalidate';

/** One logo library for profiles and the alumni slider: pick an entry instead of retyping a name. */
export const Organisations: CollectionConfig = {
  slug: 'organisations',
  labels: { singular: 'Company or university', plural: 'Companies & universities' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'type', 'logo'], group: 'Content', description: 'Logos chosen on member and alumni profiles and in the alumni logo slider. Add an entry once; profiles then pick it from a list. Upload SVG logos where possible. An entry without a logo shows its name.' },
  access: { read: () => true, create: isEditor, update: isEditor, delete: isEditor },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true, maxLength: 60, admin: { description: 'Used as the accessible name of the logo, for example J.P. Morgan.' } },
    { name: 'type', type: 'select', required: true, defaultValue: 'company', options: [{ label: 'Company', value: 'company' }, { label: 'University', value: 'university' }] },
    { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'SVG or a transparent PNG. Logos appear in one tone and take their colour on hover.' } },
    { name: 'url', label: 'Website', type: 'text', admin: { description: 'Optional. The alumni slider links the logo here.' } },
  ],
};
