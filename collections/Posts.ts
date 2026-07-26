import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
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
      name: 'category',
      type: 'select',
      options: [
        { label: 'Blog', value: 'blog' },
        { label: 'Sports Event', value: 'sports' },
        { label: 'Dancing Event', value: 'dancing' },
        { label: 'Singing Event', value: 'singing' },
        { label: 'General Announcement', value: 'announcement' },
      ],
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
