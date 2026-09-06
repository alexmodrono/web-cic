import type { GlobalConfig } from 'payload';
import { canWriteContent, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: canWriteContent }, hooks: { afterChange: [revalidateGlobal] } };

export const Fund: GlobalConfig = {
  slug: 'fund',
  label: '4. The investment fund',
  admin: { group: 'Page sections' },
  ...base,
  fields: [
    sectionLabel('03 / THE INVESTMENT FUND'),
    ...headingFields('Real research.\nIndependent thinking.', 'Long-term conviction.'),
    { name: 'lead', type: 'textarea', required: true, maxLength: 260, defaultValue: 'Our student-managed fund initiative brings the discipline of value investing into university life. Its purpose is to bridge classroom learning and real investment decisions.' },
    { name: 'body', type: 'textarea', required: true, maxLength: 220, defaultValue: 'Sector teams develop an investment thesis, challenge assumptions and present their analysis to an investment committee.' },
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'Explore the fund with us', maxLength: 30 },
    { name: 'steps', type: 'array', minRows: 4, maxRows: 4, defaultValue: [
      { title: 'Source', text: 'Identify opportunities within a sector.' },
      { title: 'Research', text: 'Study the business, valuation and risks.' },
      { title: 'Challenge', text: 'Test the thesis with sector leadership.' },
      { title: 'Decide', text: 'Present to the investment committee.' },
    ], fields: [
      { name: 'title', type: 'text', required: true, maxLength: 16 },
      { name: 'text', type: 'text', required: true, maxLength: 60 },
    ], admin: { description: 'Exactly four steps.' } },
    { name: 'universeLabel', type: 'text', required: true, defaultValue: 'OUR RESEARCH UNIVERSE', maxLength: 30 },
    { name: 'universe', type: 'text', required: true, defaultValue: 'Industrials / TMT / Natural resources / Real assets / Consumer', maxLength: 90 },
  ],
};
