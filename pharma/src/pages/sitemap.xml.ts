import type {APIRoute} from 'astro'
import {siteUrl} from '../data/company'
import {products} from '../data/products'

export const GET: APIRoute = () => {
  const paths = ['/', '/about/', '/products/', '/contact/', '/disclaimer/', '/privacy/', ...products.map((p) => `/products/${p.slug}/`)]
  const body = siteUrl
    ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
        .map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`)
        .join('\n')}\n</urlset>\n`
    : `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`
  return new Response(body, {headers: {'Content-Type': 'application/xml'}})
}
