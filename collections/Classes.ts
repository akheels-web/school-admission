import type { CollectionConfig } from 'payload'

export const Classes: CollectionConfig = {
  slug: 'classes',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Class Name (e.g. Grade 10 - A)',
    },
    {
      name: 'gradeLevel',
      type: 'number',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
  ],
}
