import type { GlobalConfig } from 'payload';
import { canWriteContent, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: canWriteContent }, hooks: { afterChange: [revalidateGlobal] } };

export const Careers: GlobalConfig = {
  slug: 'careers',
  label: '6. Careers and alumni',
  admin: { group: 'Page sections' },
  ...base,
  fields: [
    sectionLabel('05 / CAREERS & ALUMNI'),
    ...headingFields('Your next chapter', 'starts here.'),
    { name: 'lead', type: 'textarea', required: true, maxLength: 260, defaultValue: 'Discover where a career in finance can take you, with alumni mentoring, technical preparation and exposure to professionals in investment banking, private equity and asset management.' },
    { name: 'body', type: 'text', required: true, maxLength: 80, defaultValue: 'Our alumni’s paths include leading firms and universities.' },
    { name: 'firmsLabel', type: 'text', required: true, defaultValue: 'Where our alumni work and study', maxLength: 50, admin: { description: 'Small line above the logo slider.' } },
    { name: 'firms', type: 'array', maxRows: 24, admin: { description: 'Logos in the slider, in order. Upload SVG logos where possible; they are shown in one tone and in colour on hover.' }, fields: [
      { name: 'name', type: 'text', required: true, maxLength: 40, admin: { description: 'Used as the accessible name of the logo.' } },
      { name: 'logo', type: 'upload', relationTo: 'media', required: true },
      { name: 'url', type: 'text', admin: { description: 'Optional link, for example the firm\'s website.' } },
    ] },
    { name: 'recognitionLabel', type: 'text', required: true, defaultValue: 'RECOGNITION / 2024–25', maxLength: 30 },
    { name: 'awards', type: 'array', maxRows: 5, defaultValue: [{ text: 'Best ICADE Business Club, 2025' }, { text: '2nd place · Sora Capital Stock Pitch, 2024' }, { text: '2nd place · BBVA Stock Pitch Iberia, 2024' }], fields: [{ name: 'text', type: 'text', required: true, maxLength: 60 }] },
  ],
};
