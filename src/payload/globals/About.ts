import type { GlobalConfig } from 'payload';
import { isEditor, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
import { presentationAbout, membershipHistory } from '../presentation-2026';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: isEditor }, hooks: { afterChange: [revalidateGlobal] } };

export const About: GlobalConfig = {
  slug: 'about',
  label: '2. The club',
  admin: { group: 'Page sections', description: 'Rides on the second film clip. Everything here must fit one phone screen, so respect the limits.' },
  ...base,
  fields: [
    sectionLabel('01 / THE CLUB'),
    ...headingFields('A common interest.', 'Uncommon ambition.'),
    { name: 'lead', type: 'textarea', required: true, maxLength: 200, defaultValue: presentationAbout.lead, admin: { description: 'Larger first paragraph. Shown on phones.' } },
    { name: 'body', type: 'textarea', required: true, maxLength: 280, defaultValue: presentationAbout.body, admin: { description: 'Club history. Also shown on the Members page.' } },
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'Meet our community', maxLength: 30 },
    { name: 'stats', type: 'array', minRows: 2, maxRows: 4, defaultValue: presentationAbout.stats, fields: [
      { name: 'value', type: 'text', required: true, maxLength: 8 },
      { name: 'label', type: 'text', required: true, maxLength: 24 },
    ] },
    { name: 'membershipHistory', label: 'Membership history', type: 'array', maxRows: 20, defaultValue: membershipHistory, admin: { description: 'Membership totals for the History page and homepage preview. Keep oldest first and include a month when a year has multiple snapshots.' }, fields: [
      { name: 'period', type: 'text', required: true, maxLength: 20 },
      { name: 'members', type: 'number', required: true, min: 0 },
    ] },
  ],
};
