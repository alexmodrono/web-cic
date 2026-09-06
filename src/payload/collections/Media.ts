import type { CollectionConfig } from 'payload';
import { isEditor, isStaff } from '../access';

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content', description: 'Photographs for events and portraits. Use landscape images around 1400px wide for events and portraits at least 800px tall.' },
  access: { read: () => true, create: isStaff, update: isEditor, delete: isEditor },
  // SVG logos are often sniffed as XML, so XML is allowed alongside images.
  upload: { staticDir: 'public/media', mimeTypes: ['image/*', 'application/xml', 'text/xml'] },
  fields: [{ name: 'alt', type: 'text', required: true, admin: { description: 'Describe the image for screen readers.' } }],
};
