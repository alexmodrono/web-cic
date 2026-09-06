import type { GlobalConfig } from 'payload';
import { canWriteContent, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: canWriteContent }, hooks: { afterChange: [revalidateGlobal] } };

export const Beyond: GlobalConfig = {
  slug: 'beyond',
  label: '5. Beyond the classroom',
  admin: { group: 'Page sections', description: 'Heading for the events section. The event cards are edited under Content.' },
  ...base,
  fields: [
    sectionLabel('04 / BEYOND THE CLASSROOM'),
    ...headingFields('A seat at', 'the conversation.'),
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'Latest from the club', maxLength: 30 },
    { name: 'linkUrl', type: 'text', required: true, defaultValue: 'https://www.linkedin.com/company/comillas-investment-club' },
  ],
};
