import type { GlobalConfig } from 'payload';
import { canWriteContent, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: canWriteContent }, hooks: { afterChange: [revalidateGlobal] } };

export const WhatWeDo: GlobalConfig = {
  slug: 'what-we-do',
  label: '3. What we do',
  admin: { group: 'Page sections', description: 'Rides on the third film clip, next to the programme list. Programmes themselves are edited under Content.' },
  ...base,
  fields: [
    sectionLabel('02 / WHAT WE DO'),
    ...headingFields('Curiosity, put', 'into practice.'),
    { name: 'tagline', type: 'textarea', required: true, defaultValue: 'Find your starting point.\nBuild the knowledge to go further.', maxLength: 90, admin: { description: 'Two short lines.' } },
    { name: 'enquireLabel', type: 'text', required: true, defaultValue: 'Enquire about the programme', maxLength: 36, admin: { description: 'Link under each opened programme. It opens an email to the club.' } },
  ],
};
