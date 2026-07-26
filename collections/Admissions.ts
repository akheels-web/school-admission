import type { CollectionConfig } from 'payload'

export const Admissions: CollectionConfig = {
  slug: 'admissions',
  admin: {
    useAsTitle: 'applicantName',
  },
  fields: [
    {
      name: 'applicantName',
      type: 'text',
      required: true,
    },
    {
      name: 'parentName',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'gradeAppliedFor',
      type: 'number',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Enquiry', value: 'enquiry' },
        { label: 'Form Submitted', value: 'form_submitted' },
        { label: 'Under Review', value: 'under_review' },
        { label: 'Approved (Pending Payment)', value: 'approved' },
        { label: 'Enrolled (Paid)', value: 'enrolled' },
        { label: 'Rejected', value: 'rejected' },
      ],
      defaultValue: 'enquiry',
      required: true,
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
}
