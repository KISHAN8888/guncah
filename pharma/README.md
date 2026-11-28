# VMJ Pharmaceuticals website

Static Astro site. All content lives in code (no CMS, no backend). Independent of the clinic site in `web/`.

## Run locally

```
cd pharma
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + static output in pharma/dist
npm run preview
```

## Editing content

- Company name, phone, address and navigation: `src/data/company.ts`
- Products (name, composition, dosage form, image): `src/data/products.ts`. Add an entry and the catalogue, detail page and sitemap update automatically.
- Colours and layout: `src/styles/global.css`
- Product images: `npm run images` crops the supplied artwork from `../pharma_company_details` into `src/assets/`. Only add an image when it matches the product exactly.

Do not publish claims, strengths or certifications that are not on the product label or approved by the company.

## Environment variables (build time)

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Site address for canonical links and sitemap. Defaults to `https://vmjpharmaceuticals.com` |
| `ALLOW_INDEXING` | Set to `false` to block crawlers (e.g. a staging build). Indexing is on by default |

## Deploy on Cloudflare Pages

Create a new Pages project (separate from the clinic) and connect `KISHAN8888/guncah`:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | `pharma` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variables | `NODE_VERSION=22`, `SITE_URL`, `ALLOW_INDEXING` |
| Build watch paths (include) | `pharma/*` |

Security headers are in `public/_headers`.
