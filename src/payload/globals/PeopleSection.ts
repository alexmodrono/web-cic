import type { GlobalConfig } from 'payload';
import { canWriteContent, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: canWriteContent }, hooks: { afterChange: [revalidateGlobal] } };

export const PeopleSection: GlobalConfig = {
  slug: 'people-section',
  label: '7. The people',
  admin: { group: 'Page sections', description: 'Heading for the board section. Board members are edited under Content.' },
  ...base,
  fields: [
    sectionLabel('06 / THE PEOPLE'),
    ...headingFields('Built by students.', 'For students.'),
    { name: 'note', type: 'textarea', required: true, defaultValue: 'Meet the presidency.\nBoard roster, 2025–2026.', maxLength: 70, admin: { description: 'Two short lines. Update the academic year here.' } },
    { name: 'widerLabel', type: 'text', required: true, defaultValue: 'THE EXECUTIVE BOARD', maxLength: 30, admin: { description: 'Small caps label above the board grid.' } },
  ],
};
