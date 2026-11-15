import {client} from './sanity'
import type {AboutPage, Department, Doctor, GalleryItem, HomePage, SiteSettings} from './types'

const img = (field: string) =>
  `${field}{"url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, alt}`

const siteSettingsQuery = `*[_id == "siteSettings"][0]{
  hospitalName, ${img('logo')}, phone, whatsapp, emergencyPhone, email, address,
  mapEmbedUrl, googleBusinessUrl, socialLinks[]{platform, url}, openingHours[]{day, time}
}`

const homePageQuery = `*[_id == "homePage"][0]{
  heroHeading, heroSubheading, ${img('heroImage')}, keyFacilities,
  seo{metaTitle, metaDescription, ${img('shareImage')}}
}`

const aboutPageQuery = `*[_id == "aboutPage"][0]{
  background, vision, teamOverview, ${img('image')}
}`

const departmentsQuery = `*[_type == "department"] | order(name asc){
  name, "slug": slug.current, intro, conditions, procedures
}`

const doctorsQuery = `*[_type == "doctor"] | order(order asc){
  _id, name, ${img('photo')}, qualifications, specialityLine, bio,
  department->{name, "slug": slug.current}, consultingDays[]{day, time}
}`

const galleryQuery = `*[_type == "galleryItem"] | order(_createdAt asc){
  _id, caption, category, ${img('image')}
}`

export const getSiteSettings = () => client.fetch<SiteSettings>(siteSettingsQuery)
export const getHomePage = () => client.fetch<HomePage>(homePageQuery)
export const getAboutPage = () => client.fetch<AboutPage>(aboutPageQuery)
export const getDepartments = () => client.fetch<Department[]>(departmentsQuery)
export const getDoctors = () => client.fetch<Doctor[]>(doctorsQuery)
export const getGallery = () => client.fetch<GalleryItem[]>(galleryQuery)
