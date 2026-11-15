import {defineArrayMember, defineField, defineType} from 'sanity'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const doctor = defineType({
  name: 'doctor',
  title: 'Doctor',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full name',
      type: 'string',
      description: 'Include "Dr." at the start. Example: Dr. B. K. Mishra.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address (slug)',
      type: 'slug',
      options: {source: 'name', maxLength: 60},
      description: 'Click Generate. Do not change it after publishing.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {hotspot: true},
      description: 'A clear, front-facing photo. Square or portrait works best.',
      fields: [defineField({name: 'alt', title: 'Image description', type: 'string'})],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'qualifications',
      title: 'Qualifications',
      type: 'string',
      description: 'Example: MBBS, MS (KGMC Lucknow).',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'specialityLine',
      title: 'Speciality (one line)',
      type: 'string',
      description: 'Shown under the name on doctor cards.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'department',
      title: 'Department',
      type: 'reference',
      to: [{type: 'department'}],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'consultingDays',
      title: 'Consulting days and timings',
      type: 'array',
      description: 'Add one row per day the doctor sees patients.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'slot',
          fields: [
            defineField({name: 'day', title: 'Day', type: 'string', options: {list: DAYS}, validation: (r) => r.required()}),
            defineField({name: 'time', title: 'Time', type: 'string', description: 'Example: 10:00 AM - 2:00 PM', validation: (r) => r.required()}),
          ],
          preview: {select: {title: 'day', subtitle: 'time'}},
        }),
      ],
    }),
    defineField({
      name: 'bio',
      title: 'Short bio (optional)',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      description: 'Lower numbers appear first. Example: 1, 2, 3.',
      initialValue: 100,
      validation: (r) => r.required().integer().min(0),
    }),
  ],
  orderings: [{title: 'Display order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'specialityLine', media: 'photo'}},
})
