import type { GlobalConfig } from 'payload';
import { isEditor, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: isEditor }, hooks: { afterChange: [revalidateGlobal] } };

export const Careers: GlobalConfig = {
  slug: 'careers',
  label: '8. Careers and alumni',
  admin: { group: 'Page sections' },
  ...base,
  fields: [
    sectionLabel('05 / CAREERS & ALUMNI'),
    ...headingFields('Your next chapter', 'starts here.'),
    { name: 'lead', type: 'textarea', required: true, maxLength: 260, defaultValue: 'Discover where a career in finance can take you, with alumni mentoring, technical preparation and exposure to professionals in investment banking, private equity and asset management.' },
    { name: 'body', type: 'text', required: true, maxLength: 80, defaultValue: 'Our alumni’s paths include leading firms and universities.' },
    { name: 'alumniHeading', type: 'text', required: true, defaultValue: 'Our alumni', maxLength: 40, admin: { description: 'Heading above the alumni cards.' } },
    { name: 'alumniNote', type: 'text', required: true, defaultValue: 'Where they work, study and take their next step.', maxLength: 90 },
    { name: 'alumniLinkLabel', type: 'text', required: true, defaultValue: 'Meet all alumni', maxLength: 30, admin: { description: 'Link to the alumni on the Members page.' } },
    { name: 'moreLabel', type: 'text', required: true, defaultValue: 'And more…', maxLength: 30, admin: { description: 'Line above the logo slider, here and on the Members page.' } },
    { name: 'firmsLabel', type: 'text', required: true, defaultValue: 'Where our alumni work and study', maxLength: 50, admin: { description: 'Small line above the logo slider.' } },
    { name: 'firms', type: 'relationship', relationTo: 'organisations', hasMany: true, maxRows: 24, admin: { isSortable: true, description: 'Logos in the slider, in order. Choose from Companies & universities; entries without a logo are skipped.' } },
    { name: 'recognitionLabel', type: 'text', required: true, defaultValue: 'RECOGNITION / 2024–25', maxLength: 30 },
    { name: 'awards', type: 'array', maxRows: 5, defaultValue: [{ text: 'Best ICADE Business Club, 2025' }, { text: '2nd place · Sora Capital Stock Pitch, 2024' }, { text: '2nd place · BBVA Stock Pitch Iberia, 2024' }], fields: [{ name: 'text', type: 'text', required: true, maxLength: 60 }] },
  ],
};
