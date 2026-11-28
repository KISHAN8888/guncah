import type {ImageMetadata} from 'astro'
import vecrat from '../assets/products/vecrat.jpg'
import vaetoMr from '../assets/products/vaeto-mr.jpg'
import vaptein from '../assets/products/vaptein.jpg'
import vacomide from '../assets/products/vacomide.jpg'
import vatripPg from '../assets/products/vatrip-pg.jpg'

export type DosageForm = 'Tablet' | 'Capsule' | 'Injection' | 'Powder' | 'Other'

export type Product = {
  slug: string
  name: string
  form: DosageForm
  composition: string
  // Shown only where the product's pack or label supports it.
  detail?: string
  image?: ImageMetadata
  imageAlt?: string
  featured?: boolean
}

export const products: Product[] = [
  {
    slug: 'vatrip-pg',
    name: 'Vatrip PG',
    form: 'Tablet',
    composition: 'Nortriptyline + Pregabalin',
    image: vatripPg,
    imageAlt: 'Vatrip PG product artwork',
    featured: true,
  },
  {
    slug: 'vacomide',
    name: 'Vacomide',
    form: 'Tablet',
    composition: 'Acotiamide 100 mg',
    image: vacomide,
    imageAlt: 'Vacomide product artwork',
    featured: true,
  },
  {
    slug: 'vaeto-mr',
    name: 'Vaeto-MR',
    form: 'Tablet',
    composition: 'Etoricoxib 60 mg + Thiocolchicoside 4 mg',
    detail: 'Film-coated tablets, 10 x 10 pack.',
    image: vaetoMr,
    imageAlt: 'Vaeto-MR carton front panel',
    featured: true,
  },
  {
    slug: 'vadro-m',
    name: 'Vadro-M',
    form: 'Tablet',
    composition: 'Drotaverine + Mefenamic Acid',
  },
  {
    slug: 'vecrat',
    name: 'Vecrat',
    form: 'Capsule',
    composition: 'Pancreatin 150 mg',
    detail: '10 x 10 capsule pack. Nutraceutical.',
    image: vecrat,
    imageAlt: 'Vecrat carton front panel',
    featured: true,
  },
  {
    slug: 'vaptein',
    name: 'Vaptein',
    form: 'Powder',
    composition: 'Protein powder',
    image: vaptein,
    imageAlt: 'Vaptein product artwork',
  },
  {
    slug: 'vapozone-sb',
    name: 'Vapozone SB',
    form: 'Injection',
    composition: 'Cefoperazone + Sulbactam 1.5 g',
  },
  {
    slug: 'vaporich',
    name: 'Vaporich',
    form: 'Capsule',
    composition: 'Multivitamin',
  },
  {
    slug: 'vapodox-cv',
    name: 'Vapodox CV',
    form: 'Tablet',
    composition: 'Cefpodoxime 200 mg + Clavulanic Acid',
  },
  {
    slug: 'vapozole-dsr',
    name: 'Vapozole DSR',
    form: 'Other',
    composition: 'Pantoprazole combination',
  },
  {
    slug: 'vapolac-400',
    name: 'Vapolac 400',
    form: 'Tablet',
    composition: 'Etodolac 400 mg, extended release',
  },
  {
    slug: 'vapolac-600',
    name: 'Vapolac 600',
    form: 'Tablet',
    composition: 'Etodolac 600 mg, extended release',
  },
]

export const formOrder: DosageForm[] = ['Tablet', 'Capsule', 'Injection', 'Powder', 'Other']

export const formLabel = (f: DosageForm) => (f === 'Other' ? 'Form on request' : f)

export const formsInUse = formOrder.filter((f) => products.some((p) => p.form === f))

export const featuredProducts = products.filter((p) => p.featured)
