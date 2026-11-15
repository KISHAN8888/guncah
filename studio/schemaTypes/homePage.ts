import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({name: 'heroHeading', title: 'Main heading', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'heroSubheading', title: 'Text under the heading', type: 'text', rows: 3, validation: (r) => r.required()}),
    defineField({
      name: 'heroImage',
      title: 'Main banner image',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Image description', type: 'string'})],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'keyFacilities',
      title: 'Key facilities',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Short points shown on the home page. Example: 24-hour emergency service.',
    }),
    defineField({name: 'seo', title: 'Search engine settings', type: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Home Page'})},
})
