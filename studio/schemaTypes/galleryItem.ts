import {defineField, defineType} from 'sanity'

export const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Gallery item',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      description: 'Short description. Also used for visually impaired visitors.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {list: ['Hospital', 'Equipment', 'Amenities', 'Health awareness'], layout: 'radio'},
      initialValue: 'Hospital',
      validation: (r) => r.required(),
    }),
  ],
  preview: {select: {title: 'caption', subtitle: 'category', media: 'image'}},
})
