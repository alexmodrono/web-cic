import type { GlobalConfig } from 'payload';
import { isEditor, publishedOrStaff } from '../access';
import { headingFields } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: isEditor }, hooks: { afterChange: [revalidateGlobal] } };

export const HistorySection: GlobalConfig = {
  slug: 'history-section',
  label: '5. Our history',
  admin: { group: 'Page sections', description: 'The history introduction and membership chart on the homepage. Membership figures are edited under 2. The club; awards under 8. Careers and alumni.' },
  ...base,
  fields: [
    { name: 'kicker', type: 'text', required: true, defaultValue: 'OUR HISTORY / SINCE 2019', maxLength: 40, admin: { description: 'Small caps line above the heading.' } },
    ...headingFields('It started with', '15 students.'),
    { name: 'text', type: 'textarea', required: true, defaultValue: 'A university’s first finance society. Stock pitch podiums. A fund investing real capital. Get to know the club behind the numbers.', maxLength: 200 },
    { name: 'linkLabel', type: 'text', required: true, defaultValue: 'Read our story', maxLength: 30, admin: { description: 'Link to the History page.' } },
    { name: 'chartLabel', type: 'text', required: true, defaultValue: 'MEMBERSHIP THROUGH THE YEARS', maxLength: 40, admin: { description: 'Small caps line above the chart.' } },
    { name: 'awardsLabel', type: 'text', required: true, defaultValue: 'Awards & recognition', maxLength: 30, admin: { description: 'Caption under the number of awards.' } },
  ],
};
