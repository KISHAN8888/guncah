export type SanityImage = {
  url: string
  width: number
  height: number
  alt?: string
}

export type OpeningHours = {day: string; time: string}

export type SiteSettings = {
  hospitalName: string
  logo?: SanityImage
  phone: string
  whatsapp: string
  emergencyPhone: string
  email: string
  address: string
  mapEmbedUrl?: string
  googleBusinessUrl?: string
  socialLinks?: {platform: string; url: string}[]
  openingHours?: OpeningHours[]
}

export type HomePage = {
  heroHeading: string
  heroSubheading: string
  heroImage: SanityImage
  keyFacilities?: string[]
  seo?: {metaTitle?: string; metaDescription?: string; shareImage?: SanityImage}
}

export type AboutPage = {
  background: string
  vision?: string
  teamOverview?: string
  image?: SanityImage
}

export type Department = {
  name: string
  slug: string
  intro: string
  conditions?: string[]
  procedures?: string[]
}

export type Doctor = {
  _id: string
  name: string
  photo: SanityImage
  qualifications: string
  specialityLine: string
  bio?: string
  department?: {name: string; slug: string}
  consultingDays?: {day: string; time: string}[]
}

export type GalleryItem = {
  _id: string
  caption: string
  category: string
  image: SanityImage
}
