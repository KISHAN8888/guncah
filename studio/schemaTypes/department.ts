import {defineField, defineType} from 'sanity'

export const department = defineType({
  name: 'department',
  title: 'Department',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Department name',
      type: 'string',
      description: 'For example: Gastroenterology.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address (slug)',
      type: 'slug',
      options: {source: 'name', maxLength: 60},
      description: 'Click Generate. This becomes the page address, so do not change it after publishing.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Introduction',
      type: 'text',
      rows: 4,
      description: 'A short paragraph shown at the top of the department page.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'conditions',
      title: 'Conditions treated',
      type: 'array',
      of: [{type: 'string'}],
      description: 'One item per condition. Example: Gallbladder stones.',
    }),
    defineField({
      name: 'procedures',
      title: 'Procedures offered',
      type: 'array',
      of: [{type: 'string'}],
      description: 'One item per procedure or operation.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Top banner image',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Image description', type: 'string', description: 'Describe the image for visually impaired visitors.'})],
      validation: (r) => r.required(),
    }),
    defineField({name: 'seo', title: 'Search engine settings', type: 'seo'}),
  ],
  preview: {select: {title: 'name', media: 'heroImage'}},
})
