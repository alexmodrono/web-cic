import type { GlobalConfig } from 'payload';
import { canWriteContent, publishedOrStaff } from '../access';
import { headingFields } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: canWriteContent }, hooks: { afterChange: [revalidateGlobal] } };

export const Hero: GlobalConfig = {
  slug: 'hero',
  label: '1. Hero',
  admin: { group: 'Page sections', description: 'The opening screen over the campus film.' },
  ...base,
  fields: [
    { name: 'eyebrow', type: 'text', required: true, defaultValue: 'COMILLAS INVESTMENT CLUB', maxLength: 40 },
    ...headingFields('Invest in\nyour', 'potential.'),
    { name: 'tagline', type: 'textarea', required: true, defaultValue: 'A shared curiosity for finance.\nA community that takes you further.', maxLength: 90, admin: { description: 'Two short lines.' } },
    { name: 'buttonLabel', type: 'text', required: true, defaultValue: 'Discover the club', maxLength: 30 },
    { name: 'topLeft', type: 'text', required: true, defaultValue: 'STUDENT LED. COMILLAS ROOTED.', maxLength: 40 },
    { name: 'topRight', type: 'text', required: true, defaultValue: 'MADRID, EST. 2019', maxLength: 30 },
    { name: 'footLeft', type: 'text', required: true, defaultValue: 'UNIVERSIDAD PONTIFICIA COMILLAS · ICAI–ICADE', maxLength: 60 },
    { name: 'scrollHint', type: 'text', required: true, defaultValue: 'SCROLL TO MOVE THROUGH CAMPUS', maxLength: 40 },
  ],
};
