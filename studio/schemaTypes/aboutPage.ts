import {defineField, defineType} from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({name: 'background', title: 'Our story', type: 'text', rows: 6, description: 'Background and history of the hospital.', validation: (r) => r.required()}),
    defineField({name: 'vision', title: 'Vision and mission', type: 'text', rows: 4}),
    defineField({name: 'teamOverview', title: 'About our team', type: 'text', rows: 4}),
    defineField({
      name: 'image',
      title: 'Page image',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Image description', type: 'string'})],
    }),
    defineField({name: 'seo', title: 'Search engine settings', type: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'About Page'})},
})
