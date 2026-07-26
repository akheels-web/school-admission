import type { CollectionConfig } from 'payload'

export const ClassUpdates: CollectionConfig = {
  slug: 'class-updates',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Remark', value: 'remark' },
        { label: 'Score', value: 'score' },
        { label: 'Announcement', value: 'announcement' },
        { label: 'Homework', value: 'homework' },
        { label: 'Photo/Event', value: 'photo' },
      ],
      required: true,
    },
    {
      name: 'class',
      type: 'relationship',
      relationTo: 'classes',
      required: true,
    },
    {
      name: 'student',
      type: 'relationship',
      relationTo: 'students',
      admin: {
        condition: (data) => data.type === 'remark' || data.type === 'score',
        description: 'Leave empty if this applies to the whole class',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'attachments',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
  ],
}
