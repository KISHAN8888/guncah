import {defineField, defineType} from 'sanity'

export const seo = defineType({
  name: 'seo',
  title: 'Search engine settings',
  type: 'object',
  description: 'Optional. Controls how this page appears on Google and when shared on WhatsApp or Facebook.',
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Page title for Google',
      type: 'string',
      description: 'Keep under 60 characters. Leave empty to use the default title.',
      validation: (r) => r.max(60).warning('Longer than 60 characters may be cut off on Google.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Short description for Google',
      type: 'text',
      rows: 3,
      description: 'One or two sentences, under 160 characters.',
      validation: (r) => r.max(160).warning('Longer than 160 characters may be cut off on Google.'),
    }),
    defineField({
      name: 'shareImage',
      title: 'Image shown when shared',
      type: 'image',
      options: {hotspot: true},
      description: 'Shown when the page link is shared on WhatsApp or Facebook. Best size 1200 x 630.',
    }),
  ],
})
