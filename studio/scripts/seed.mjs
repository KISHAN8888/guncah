// Loads content taken from the clinic's own signboards and posters, plus [PLACEHOLDER] items. Run: npm run seed
import {createClient} from '@sanity/client'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const token = process.env.SANITY_WRITE_TOKEN
if (!token) {
  console.error('Set SANITY_WRITE_TOKEN in studio/.env (see .env.example).')
  process.exit(1)
}

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
})

const imagesDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'images')
const uploaded = new Map()

async function fileImage(name, alt) {
  if (!uploaded.has(name)) {
    const buf = await readFile(path.join(imagesDir, name))
    const asset = await client.assets.upload('image', buf, {filename: name})
    uploaded.set(name, asset._id)
  }
  return {_type: 'image', asset: {_type: 'reference', _ref: uploaded.get(name)}, ...(alt ? {alt} : {})}
}

async function placeholderImage(label) {
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#dbeafe"/><text x="300" y="300" font-size="40" text-anchor="middle" fill="#1e3a8a" font-family="Arial">PLACEHOLDER</text><text x="300" y="350" font-size="28" text-anchor="middle" fill="#1e3a8a" font-family="Arial">${label}</text></svg>`,
  )
  const asset = await client.assets.upload('image', svg, {filename: `placeholder-${label}.svg`, contentType: 'image/svg+xml'})
  return {_type: 'image', asset: {_type: 'reference', _ref: asset._id}}
}

const F = {
  building: '4be7ebac-ebf3-4139-a2e2-34db21e69f80.jpg',
  entrance: 'd3133082-bde0-46c6-a1b6-c076a7927e63.jpg',
  signboard: '692054b6-1569-425a-8684-80f08e62e987.jpg',
  neuro: '475983428_8243093995792936_5892547860623084643_n.jpg',
  fistula: '476240537_8262549607180708_8008111685723511743_n.jpg',
  uterine: '476360290_8260548144047521_7507979893596899589_n.jpg',
  hernia: '476609479_8262549427180726_4379039564966281807_n.jpg',
  bph: '480276054_8316706858431649_7134769424192477534_n.jpg',
  hydrocele: '480368224_8317729954996006_5600244329553609504_n.jpg',
  surgery: '480377332_8317729948329340_4414940207152284638_n.jpg',
  turp: '480481942_8316706845098317_7270174636683186009_n.jpg',
  slowUrine: '480501190_8312031522232516_5760698795487537198_n.jpg',
  prostateCancer: '480582946_8316706548431680_1286178894483939891_n.jpg',
}

const departments = [
  {
    id: 'dept-gastro',
    name: 'Gastroenterology',
    slug: 'gastroenterology',
    intro: 'Diagnosis and treatment of liver, stomach and bowel related problems, with endoscopic examination and 24-hour emergency operation facilities.',
    conditions: ['Gall bladder stones', 'Hernia', 'Appendix', 'Perforation', 'Liver abscess', 'Intestinal obstruction', 'Piles', 'Anal fissure', 'Anal fistula'],
    procedures: ['Gall bladder stone surgery', 'Hernia surgery', 'Appendix surgery', 'Anal fistula surgery'],
    hero: F.hernia,
  },
  {
    id: 'dept-uro',
    name: 'Urology',
    slug: 'urology',
    intro: 'Diagnosis and treatment of kidney, urinary tract and prostate problems, with 24-hour emergency operation facilities.',
    conditions: ['Kidney stone', 'Prostate problems', 'Hydrocele', 'Urethral stricture'],
    procedures: ['Kidney stone surgery', 'TURP (prostate surgery)', 'Hydrocele surgery', 'Urethroplasty'],
    hero: F.bph,
  },
  {
    id: 'dept-neuro',
    name: 'Neurology',
    slug: 'neurology',
    intro: 'Diagnosis and treatment of brain and nervous system disorders, from diagnosis to treatment.',
    conditions: ['Neurological disorders'],
    procedures: ['[PLACEHOLDER] Add procedures confirmed by the doctor'],
    hero: F.neuro,
  },
]

const gallery = [
  [F.building, 'Clinic building, Block Road, Kathinaiya, Deoria', 'Hospital'],
  [F.entrance, 'Main entrance of the clinic', 'Hospital'],
  [F.signboard, 'Information board listing the operations available', 'Hospital'],
  [F.surgery, 'General surgery', 'Health awareness'],
  [F.hernia, 'Hernia: what it is and recovery', 'Health awareness'],
  [F.fistula, 'Fistula: what it is and recovery', 'Health awareness'],
  [F.hydrocele, 'Hydrocele treatment', 'Health awareness'],
  [F.bph, 'Enlarged prostate (BPH)', 'Health awareness'],
  [F.slowUrine, 'Weak urine flow and prostate problems', 'Health awareness'],
  [F.turp, 'Prostate operation (TURP)', 'Health awareness'],
  [F.prostateCancer, 'Causes of prostate cancer', 'Health awareness'],
  [F.uterine, 'Uterine bleeding disorders', 'Health awareness'],
  [F.neuro, 'Neurological disorders: diagnosis to treatment', 'Health awareness'],
]

const tx = client.transaction()

for (let i = 1; i <= 6; i++) tx.delete(`doctor-placeholder-${i}`)

for (const d of departments) {
  tx.createOrReplace({
    _id: d.id,
    _type: 'department',
    name: d.name,
    slug: {_type: 'slug', current: d.slug},
    intro: d.intro,
    conditions: d.conditions,
    procedures: d.procedures,
    heroImage: await fileImage(d.hero, `${d.name} information poster`),
  })
}

tx.createOrReplace({
  _id: 'doctor-bk-mishra',
  _type: 'doctor',
  name: 'Dr. B. K. Mishra',
  slug: {_type: 'slug', current: 'dr-b-k-mishra'},
  photo: {...(await placeholderImage('Dr B K Mishra')), alt: 'Placeholder photo of Dr. B. K. Mishra'},
  qualifications: 'MBBS, MS (KGMC Lucknow)',
  specialityLine: 'Interventional Neurologist',
  department: {_type: 'reference', _ref: 'dept-neuro'},
  consultingDays: [],
  order: 1,
})

for (const [i, [file, caption, category]] of gallery.entries()) {
  tx.createOrReplace({
    _id: `gallery-${i + 1}`,
    _type: 'galleryItem',
    image: await fileImage(file),
    caption,
    category,
  })
}

const hours = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => ({
  _key: day.toLowerCase(),
  day,
  time: '8:00 AM - 10:00 PM (emergency service 24 hours)',
}))

tx.createOrReplace({
  _id: 'siteSettings',
  _type: 'siteSettings',
  hospitalName: 'Gastro Uro Neuro Clinic and Hospital',
  phone: '9453435932',
  whatsapp: '917985398338',
  emergencyPhone: '9453435932',
  email: 'placeholder@example.com',
  address: 'Opposite Jail Police Chowki, Block Road, Kathinaiya, Deoria',
  mapEmbedUrl: 'https://www.google.com/maps?q=Gastro+Uro+Neuro+Clinic+Block+Road+Kathinaiya+Deoria&output=embed',
  openingHours: hours,
})

tx.createOrReplace({
  _id: 'homePage',
  _type: 'homePage',
  heroHeading: 'Complete care for liver, kidney and brain related diseases',
  heroSubheading: 'Examination, treatment and 24-hour operation and emergency services in Deoria.',
  heroImage: await fileImage(F.building, 'Gastro Uro Neuro Clinic and Hospital building'),
  keyFacilities: [
    '24-hour emergency service',
    '24-hour operation facility and admission of serious patients',
    'Endoscopic examination and treatment',
    'Gall bladder stone, kidney stone, prostate, hernia and hydrocele surgery',
    'Piles, anal fissure and anal fistula surgery',
    'Appendix, fibroid, hysterectomy, breast lump and varicose vein surgery',
  ],
})

tx.createOrReplace({
  _id: 'aboutPage',
  _type: 'aboutPage',
  background:
    'Gastro Uro Neuro Clinic is run by Jwala Seva Sansthan in Deoria. [PLACEHOLDER] Add the history of the clinic, when it started and what it stands for.',
  vision: '[PLACEHOLDER] Replace with the vision and mission.',
  teamOverview: '[PLACEHOLDER] Replace with a team overview.',
  image: await fileImage(F.entrance, 'Main entrance of the clinic'),
})

await tx.commit()
console.log('Seeded. Replace everything marked [PLACEHOLDER] before launch.')
