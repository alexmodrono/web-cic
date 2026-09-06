import type { GlobalConfig } from 'payload';
import { canWriteContent, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: canWriteContent }, hooks: { afterChange: [revalidateGlobal] } };

export const About: GlobalConfig = {
  slug: 'about',
  label: '2. The club',
  admin: { group: 'Page sections', description: 'Rides on the second film clip. Everything here must fit one phone screen, so respect the limits.' },
  ...base,
  fields: [
    sectionLabel('01 / THE CLUB'),
    ...headingFields('A common interest.', 'Uncommon ambition.'),
    { name: 'lead', type: 'textarea', required: true, maxLength: 200, defaultValue: 'We are a student community united by a curiosity for financial markets and the ambition to put our learning into practice.', admin: { description: 'Larger first paragraph. Shown on phones.' } },
    { name: 'body', type: 'textarea', required: true, maxLength: 280, defaultValue: 'Founded in 2019, Comillas Investment Club brings together students across ICAI–ICADE through investment research, conversations with industry leaders and a network that extends beyond university.', admin: { description: 'Second paragraph. Hidden on phones.' } },
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'Meet our community', maxLength: 30 },
    { name: 'stats', type: 'array', minRows: 2, maxRows: 4, defaultValue: [{ value: '1,300+', label: 'Members' }, { value: '20', label: 'Analysts' }, { value: '10', label: 'Associates' }, { value: '2019', label: 'Our founding year' }], fields: [
      { name: 'value', type: 'text', required: true, maxLength: 8 },
      { name: 'label', type: 'text', required: true, maxLength: 24 },
    ] },
  ],
};
