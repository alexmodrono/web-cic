import type { GlobalConfig } from 'payload';
import { isAdmin } from '../access';
import { revalidateGlobal } from '../revalidate';

const body = (name: string, label: string, path: string) => ({
  name, label, type: 'textarea' as const,
  admin: { rows: 18, description: `Shown at ${path}. Leave empty to hide the page and its footer link. Separate paragraphs with a blank line; start a line with "## " for a heading.` },
});

/** Legal notice and privacy pages. Empty until the club's board approves the wording. */
export const Legal: GlobalConfig = {
  slug: 'legal',
  label: 'Legal pages',
  admin: { group: 'Administration', description: 'Legal notice and privacy policy. Admins only. Each page and its footer link appear once its text is filled in.' },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'legalNoticeTitle', label: 'Legal notice title', type: 'text', required: true, defaultValue: 'Legal notice', maxLength: 40 },
    body('legalNotice', 'Legal notice', '/legal-notice'),
    { name: 'privacyTitle', label: 'Privacy title', type: 'text', required: true, defaultValue: 'Privacy', maxLength: 40 },
    body('privacy', 'Privacy policy', '/privacy'),
  ],
};
