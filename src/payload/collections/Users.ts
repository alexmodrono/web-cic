import type { CollectionConfig } from 'payload';
import { isAdmin, isAdminField, isStaff, selfOrAdmin } from '../access';

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'email', 'role'], group: 'Administration' },
  access: {
    admin: () => true,
    read: selfOrAdmin,
    create: isAdmin,
    update: selfOrAdmin,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      // The very first account becomes the admin, whatever the form said.
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users' });
          if (totalDocs === 0) data.role = 'admin';
        }
        return data;
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Admin. Manages accounts, settings and all content.', value: 'admin' },
        { label: 'Editor. Edits and publishes all content.', value: 'editor' },
        { label: 'Contributor. Writes drafts; an editor publishes them.', value: 'contributor' },
      ],
      access: { create: isAdminField, update: isAdminField },
      admin: { description: 'Only admins can change roles.' },
    },
  ],
};
void isStaff;
