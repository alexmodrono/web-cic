import type { CollectionConfig } from 'payload';
import { isEditor, isStaff } from '../access';

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content', description: 'Photographs for events and portraits. Use landscape images around 1400px wide for events and portraits at least 800px tall.' },
  access: { read: () => true, create: isStaff, update: isEditor, delete: isEditor },
  // SVG logos are often sniffed as XML, so XML is allowed alongside images.
  upload: {
    staticDir: 'public/media',
    mimeTypes: ['image/*', 'application/xml', 'text/xml'],
    // Very large photographs are scaled down on upload; the site serves resized copies anyway.
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
    // Filenames change when a file is replaced, so browsers and a CDN may keep a copy for a week.
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
      return headers;
    },
  },
  fields: [{ name: 'alt', type: 'text', required: true, admin: { description: 'Describe the image for screen readers.' } }],
};
