import type { GlobalConfig } from 'payload';
import { canWriteContent, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: canWriteContent }, hooks: { afterChange: [revalidateGlobal] } };

export const Contact: GlobalConfig = {
  slug: 'contact',
  label: '8. Your next move',
  admin: { group: 'Page sections', description: 'The closing panel. The email address itself lives in Site settings.' },
  ...base,
  fields: [
    sectionLabel('07 / YOUR NEXT MOVE'),
    ...headingFields('Good company.', 'Better possibilities.'),
    { name: 'text', type: 'textarea', required: true, maxLength: 160, defaultValue: 'Interested in joining, sharing your experience or collaborating with the club? Let’s start a conversation.' },
    { name: 'buttonLabel', type: 'text', required: true, defaultValue: 'Get in touch', maxLength: 24 },
  ],
};
