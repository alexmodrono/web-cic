import type { GlobalConfig } from 'payload';
import { isEditor, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: isEditor }, hooks: { afterChange: [revalidateGlobal] } };

export const PeopleSection: GlobalConfig = {
  slug: 'people-section',
  label: '7. The people',
  admin: { group: 'Page sections', description: 'Heading for the board section. Board members are edited under Content.' },
  ...base,
  fields: [
    sectionLabel('06 / THE PEOPLE'),
    ...headingFields('Built by students.', 'For students.'),
    { name: 'note', type: 'textarea', required: true, defaultValue: 'Meet the executive board.\nBoard roster, 2026–2027.', maxLength: 70, admin: { description: 'Two short lines. Update the academic year here.' } },
    { name: 'widerLabel', type: 'text', required: true, defaultValue: 'THE EXECUTIVE BOARD', maxLength: 30, admin: { description: 'Small caps label above the board grid.' } },
    { name: 'featuredLabel', type: 'text', required: true, defaultValue: 'Featured members', maxLength: 40, admin: { description: 'Heading above the two highlighted members.' } },
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'Meet all members', maxLength: 30, admin: { description: 'Link to the Members page.' } },
  ],
};
