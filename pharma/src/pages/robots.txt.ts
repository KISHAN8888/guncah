import type {APIRoute} from 'astro'
import {allowIndexing, siteUrl} from '../data/company'

export const GET: APIRoute = () => {
  const lines = allowIndexing ? ['User-agent: *', 'Allow: /'] : ['User-agent: *', 'Disallow: /']
  if (allowIndexing && siteUrl) lines.push(`Sitemap: ${siteUrl}/sitemap.xml`)
  return new Response(lines.join('\n') + '\n', {headers: {'Content-Type': 'text/plain'}})
}
