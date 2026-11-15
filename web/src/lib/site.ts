export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '')
