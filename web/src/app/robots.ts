import type {MetadataRoute} from 'next'
import {allowIndexing, siteUrl} from '@/lib/site'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) return {rules: {userAgent: '*', disallow: '/'}}
  return {
    rules: {userAgent: '*', allow: '/'},
    ...(siteUrl && {sitemap: `${siteUrl}/sitemap.xml`}),
  }
}
