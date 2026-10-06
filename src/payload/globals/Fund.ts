import type { GlobalConfig } from 'payload';
import { isEditor, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
import { presentationFund } from '../presentation-2026';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: isEditor }, hooks: { afterChange: [revalidateGlobal] } };

export const Fund: GlobalConfig = {
  slug: 'fund',
  label: '4. The investment fund',
  admin: { group: 'Page sections' },
  ...base,
  fields: [
    sectionLabel('03 / THE INVESTMENT FUND'),
    ...headingFields('Fund with real capital.\nIndependent thinking.', 'Long-term conviction.'),
    { name: 'lead', type: 'textarea', required: true, maxLength: 260, defaultValue: presentationFund.lead },
    { name: 'body', type: 'textarea', required: true, maxLength: 220, defaultValue: presentationFund.body },
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'Explore the fund with us', maxLength: 30 },
    { name: 'steps', type: 'array', minRows: 4, maxRows: 4, defaultValue: presentationFund.steps, fields: [
      { name: 'title', type: 'text', required: true, maxLength: 16 },
      { name: 'text', type: 'text', required: true, maxLength: 60 },
    ], admin: { description: 'Exactly four steps.' } },
    { name: 'universeLabel', type: 'text', required: true, defaultValue: 'OUR SECTORS', maxLength: 30 },
    { name: 'universe', type: 'text', required: true, defaultValue: 'TMT / Industrials / Real estate / Natural resources / Consumer', maxLength: 90 },
  ],
};
