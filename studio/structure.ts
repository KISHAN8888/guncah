import type {StructureResolver} from 'sanity/structure'

export const SINGLETON_TYPES = ['siteSettings', 'homePage', 'aboutPage']

const singleton = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.documentTypeListItem('doctor').title('Doctors'),
      S.documentTypeListItem('department').title('Departments'),
      S.documentTypeListItem('galleryItem').title('Gallery'),
      S.divider(),
      singleton(S, 'siteSettings', 'Site Settings'),
      singleton(S, 'homePage', 'Home Page'),
      singleton(S, 'aboutPage', 'About Page'),
    ])
