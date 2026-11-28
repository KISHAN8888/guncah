export const company = {
  name: 'VMJ Pharmaceuticals Pvt. Ltd.',
  shortName: 'VMJ Pharmaceuticals',
  phoneDisplay: '94156 17718',
  phoneTel: '+919415617718',
  // Printed on the "Marketed by" panel of the supplied product packaging.
  address: ['C-91, XU-2, Greater Noida', 'Uttar Pradesh'],
}

export const nav = [
  {href: '/', label: 'Home'},
  {href: '/about/', label: 'About'},
  {href: '/products/', label: 'Products'},
  {href: '/contact/', label: 'Contact'},
]

export const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '')
export const allowIndexing = process.env.ALLOW_INDEXING === 'true'
