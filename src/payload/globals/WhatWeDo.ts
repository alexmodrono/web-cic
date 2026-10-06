import type { GlobalConfig } from 'payload';
import { isEditor, publishedOrStaff } from '../access';
import { headingFields, sectionLabel } from '../fields';
import { revalidateGlobal } from '../revalidate';
const base: Pick<GlobalConfig, 'versions' | 'access' | 'hooks'> = { versions: { drafts: true }, access: { read: publishedOrStaff, update: isEditor }, hooks: { afterChange: [revalidateGlobal] } };

export const WhatWeDo: GlobalConfig = {
  slug: 'what-we-do',
  label: '3. What we do',
  admin: { group: 'Page sections', description: 'Programme chooser over the auditorium film on desktop, and below it on mobile. Programmes themselves are edited under Content.' },
  ...base,
  fields: [
    sectionLabel('02 / WHAT WE DO'),
    ...headingFields('Find your place', 'at CIC.'),
    { name: 'eyebrow', type: 'text', maxLength: 30, admin: { description: 'Small caps line above the heading. Leave empty to count the programmes automatically, for example THREE WAYS IN.' } },
    { name: 'tagline', type: 'textarea', required: true, defaultValue: 'Membership is open to every Comillas student. Two selective programmes lead into the CIC–Azvalor fund.', maxLength: 140, admin: { description: 'One or two sentences.' } },
    { name: 'enquireLabel', type: 'text', required: true, defaultValue: 'Become a member', label: 'Button label', maxLength: 36, admin: { description: 'Button below the programmes. It opens the contact section.' } },
    { name: 'stepsLabel', type: 'text', required: true, defaultValue: 'How to join', maxLength: 24, admin: { description: 'Small caps label before each programme\'s selection steps.' } },
    { name: 'fundLinkLabel', type: 'text', required: true, defaultValue: 'How the fund works', maxLength: 36, admin: { description: 'Link beside the button. It scrolls to the fund.' } },
  ],
};
