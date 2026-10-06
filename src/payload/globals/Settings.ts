import type { GlobalConfig } from 'payload';
import { isAdmin } from '../access';
import { revalidateGlobal } from '../revalidate';
import { socialPlatforms } from '../social';

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Site settings',
  admin: { group: 'Administration', description: 'Contact details, social links, footer and search-engine text. Admins only.' },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'email', type: 'email', required: true, defaultValue: 'contact@comillasinvestmentclub.com', admin: { description: 'Used by every contact button and enquiry link.' } },
    { name: 'joinLabel', type: 'text', required: true, defaultValue: 'Join the club', maxLength: 24, admin: { description: 'Join button in the top navigation and the footer.' } },
    { name: 'socialLinks', label: 'Social links', type: 'array', maxRows: 10, labels: { singular: 'Social link', plural: 'Social links' }, defaultValue: [
      { platform: 'linkedin', url: 'https://www.linkedin.com/company/comillas-investment-club' },
      { platform: 'instagram', url: 'https://www.instagram.com/comillas.investmentclub/' },
    ], admin: { description: 'Icons in the footer, in this order. Drag to reorder; leave empty to hide them.' }, fields: [
      { name: 'platform', type: 'select', required: true, options: socialPlatforms.map(({ value, label }) => ({ value, label })) },
      { name: 'url', label: 'Link', type: 'text', required: true, validate: (value: unknown) => typeof value === 'string' && /^https:\/\//.test(value) ? true : 'Use a full https:// link.' },
      { name: 'label', type: 'text', maxLength: 40, validate: (value: unknown, { siblingData }: { siblingData: { platform?: string } }) => siblingData?.platform !== 'other' || (typeof value === 'string' && value.trim()) ? true : 'Name the site, for example Substack.', admin: { description: 'Read aloud by screen readers. Required for Other; otherwise the platform name is used.' } },
    ] },
    // Replaced in the footer by the full address below; kept so its saved value is not lost.
    { name: 'footerLocation', type: 'text', required: true, defaultValue: 'Madrid, Spain', maxLength: 40, admin: { hidden: true } },
    { name: 'address', type: 'textarea', required: true, defaultValue: 'Universidad Pontificia Comillas – ICADE\nCalle de Alberto Aguilera, 23\n28015 Madrid', maxLength: 160, admin: { description: 'Shown in the footer, one line per row.' } },
    { name: 'mapsUrl', label: 'Map link', type: 'text', required: true, defaultValue: 'https://www.google.com/maps/search/?api=1&query=Universidad+Pontificia+Comillas+ICADE%2C+Calle+de+Alberto+Aguilera+23%2C+28015+Madrid', validate: (value: unknown) => typeof value === 'string' && /^https:\/\//.test(value) ? true : 'Use a full https:// link.', admin: { description: 'Opened by the address in the footer. Any https map link works.' } },
    { name: 'contactHeading', type: 'text', required: true, defaultValue: 'Write to us', maxLength: 30, admin: { description: 'Heading of the footer\'s email form.' } },
    { name: 'contactText', type: 'text', required: true, defaultValue: 'Choose a topic and your mail app opens with the email ready to send.', maxLength: 120 },
    { name: 'contactTopics', type: 'array', maxRows: 6, labels: { singular: 'Topic', plural: 'Topics' }, admin: { description: 'Topics in the footer\'s email form. The subject line is used in the drafted email. Leave empty to use the standard topics.' }, fields: [
      { name: 'label', type: 'text', required: true, maxLength: 40 },
      { name: 'subject', type: 'text', required: true, maxLength: 80 },
    ] },
    { name: 'whatsappUrl', label: 'WhatsApp invite link', type: 'text', validate: (value: unknown) => !value || (typeof value === 'string' && /^https:\/\/(chat\.whatsapp\.com|whatsapp\.com\/channel)\//.test(value)) ? true : 'Use a chat.whatsapp.com invite link or a whatsapp.com/channel link.', admin: { description: 'Leave empty to hide the WhatsApp card. A group link published here lets anyone join, and in a WhatsApp group every member sees the others\' phone numbers. A WhatsApp channel, or a community with an announcements group, avoids that.' } },
    { name: 'whatsappHeading', type: 'text', required: true, defaultValue: 'Join us on WhatsApp', maxLength: 40 },
    { name: 'whatsappText', type: 'text', required: true, defaultValue: 'Join the club’s WhatsApp group from your phone.', maxLength: 100 },
    { name: 'footerTagline', type: 'text', required: true, defaultValue: 'A student community. Since 2019.', maxLength: 60 },
    { name: 'footerExploreLabel', type: 'text', required: true, defaultValue: 'Explore', maxLength: 24, admin: { description: 'Footer column heading above the page links.' } },
    { name: 'footerClubLabel', type: 'text', required: true, defaultValue: 'The club', maxLength: 24, admin: { description: 'Footer column heading above the links into the homepage.' } },
    { name: 'footerJoinHeading', type: 'text', required: true, defaultValue: 'Join us', maxLength: 24, admin: { description: 'Footer column heading above the invitation.' } },
    { name: 'footerJoinText', type: 'text', required: true, defaultValue: 'Membership is open to every Comillas student, whatever you study.', maxLength: 120, admin: { description: 'Short italic invitation above the join button in the footer.' } },
    { name: 'legal', type: 'textarea', required: true, maxLength: 240, defaultValue: 'Comillas Investment Club. Independent student association. This website does not imply institutional endorsement by Universidad Pontificia Comillas.', admin: { description: 'Shown after the © year in the footer.' } },
    { name: 'metaTitle', type: 'text', required: true, defaultValue: 'Comillas Investment Club | Invest in your potential', maxLength: 70, admin: { description: 'Browser tab and search result title.' } },
    { name: 'metaDescription', type: 'textarea', required: true, defaultValue: 'The student finance community at Comillas ICAI–ICADE. Discover our investment programmes, events and alumni network. Founded in Madrid in 2019.', maxLength: 170, admin: { description: 'Search result description.' } },
  ],
};
