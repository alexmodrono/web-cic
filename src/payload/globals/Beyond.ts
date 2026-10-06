import type { GlobalConfig } from 'payload';
import { isEditor, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: isEditor }, hooks: { afterChange: [revalidateGlobal] } };

export const Beyond: GlobalConfig = {
  slug: 'beyond',
  label: 'Events page intro',
  admin: { group: 'Page sections', description: 'The lead line at the top of the Events page: the heading and its italic ending, shown on one line. The other fields are no longer displayed.' },
  ...base,
  fields: [
    sectionLabel('04 / BEYOND THE CLASSROOM'),
    ...headingFields('A seat at', 'the conversation.'),
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'Latest from the club', maxLength: 30 },
    { name: 'linkUrl', type: 'text', required: true, defaultValue: 'https://www.linkedin.com/company/comillas-investment-club' },
  ],
};
