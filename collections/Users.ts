import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Teacher', value: 'teacher' },
        { label: 'Parent', value: 'parent' },
      ],
      required: true,
      defaultValue: 'admin',
      access: {
        update: ({ req: { user } }) => user?.role === 'admin',
      },
    },
    {
      name: 'firstName',
      type: 'text',
      required: true,
      admin: {
        placeholder: 'Enter first name (e.g. John)',
      }
    },
    {
      name: 'lastName',
      type: 'text',
      required: true,
      admin: {
        placeholder: 'Enter last name (e.g. Doe)',
      }
    },
    {
      name: 'assignedClasses',
      type: 'relationship',
      relationTo: 'classes',
      hasMany: true,
      admin: {
        condition: (data) => data.role === 'teacher',
        placeholder: 'Select assigned classes...',
      },
    },
    {
      name: 'children',
      type: 'relationship',
      relationTo: 'students',
      hasMany: true,
      admin: {
        condition: (data) => data.role === 'parent',
        placeholder: 'Select children...',
      },
    },
  ],
}
