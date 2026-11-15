import {defineArrayMember, defineField, defineType} from 'sanity'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const phone = (r: any) =>
  r.required().regex(/^\+?[0-9]{10,13}$/, {name: 'phone'}).error('Digits only, no spaces. Example: 9453435932 or 919453435932.')

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name: 'hospitalName', title: 'Hospital name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'logo', title: 'Logo', type: 'image', description: 'Square or wide PNG with transparent background works best.'}),
    defineField({name: 'phone', title: 'Main phone number', type: 'string', description: 'Digits only. Used by the Call button.', validation: phone}),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp number',
      type: 'string',
      description: 'Digits only. Include country code, for example 917985398338.',
      validation: phone,
    }),
    defineField({name: 'emergencyPhone', title: 'Emergency number', type: 'string', description: 'Digits only.', validation: phone}),
    defineField({name: 'email', title: 'Email', type: 'string', validation: (r) => r.required().email()}),
    defineField({name: 'address', title: 'Address', type: 'text', rows: 3, validation: (r) => r.required()}),
    defineField({
      name: 'mapEmbedUrl',
      title: 'Google Maps embed link',
      type: 'url',
      description: 'On Google Maps: Share > Embed a map > copy only the link inside src="...".',
      validation: (r) => r.uri({scheme: ['https']}),
    }),
    defineField({name: 'googleBusinessUrl', title: 'Google Business Profile link', type: 'url', validation: (r) => r.uri({scheme: ['https']})}),
    defineField({
      name: 'socialLinks',
      title: 'Social media links (optional)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'social',
          fields: [
            defineField({name: 'platform', title: 'Platform', type: 'string', options: {list: ['Facebook', 'Instagram', 'YouTube', 'X']}, validation: (r) => r.required()}),
            defineField({name: 'url', title: 'Link', type: 'url', validation: (r) => r.required().uri({scheme: ['https']})}),
          ],
          preview: {select: {title: 'platform', subtitle: 'url'}},
        }),
      ],
    }),
    defineField({
      name: 'openingHours',
      title: 'Opening hours',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'hours',
          fields: [
            defineField({name: 'day', title: 'Day', type: 'string', options: {list: DAYS}, validation: (r) => r.required()}),
            defineField({name: 'time', title: 'Time', type: 'string', description: 'Example: 8:00 AM - 10:00 PM, or Open 24 hours.', validation: (r) => r.required()}),
          ],
          preview: {select: {title: 'day', subtitle: 'time'}},
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})
