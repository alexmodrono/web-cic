import type { GlobalConfig } from 'payload';
import { isAdmin } from '../access';
import { revalidateGlobal } from '../revalidate';

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Site settings',
  admin: { group: 'Administration', description: 'Contact details, social links, footer and search-engine text. Admins only.' },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'email', type: 'email', required: true, defaultValue: 'contact@comillasinvestmentclub.com', admin: { description: 'Used by every contact button and enquiry link.' } },
    { name: 'joinLabel', type: 'text', required: true, defaultValue: 'Join the club', maxLength: 24, admin: { description: 'Button in the top navigation.' } },
    { name: 'instagram', type: 'text', required: true, defaultValue: 'https://www.instagram.com/comillas.investmentclub/' },
    { name: 'linkedin', type: 'text', required: true, defaultValue: 'https://www.linkedin.com/company/comillas-investment-club' },
    { name: 'footerLocation', type: 'text', required: true, defaultValue: 'Madrid, Spain', maxLength: 40 },
    { name: 'footerTagline', type: 'text', required: true, defaultValue: 'A student community. Since 2019.', maxLength: 60 },
    { name: 'legal', type: 'textarea', required: true, maxLength: 240, defaultValue: 'Comillas Investment Club. Independent student association. This website does not imply institutional endorsement by Universidad Pontificia Comillas.', admin: { description: 'Shown after the © year in the footer.' } },
    { name: 'metaTitle', type: 'text', required: true, defaultValue: 'Comillas Investment Club | Invest in your potential', maxLength: 70, admin: { description: 'Browser tab and search result title.' } },
    { name: 'metaDescription', type: 'textarea', required: true, defaultValue: 'The student finance community at Comillas ICAI–ICADE. Discover our investment programmes, events and alumni network. Founded in Madrid in 2019.', maxLength: 170, admin: { description: 'Search result description.' } },
  ],
};
