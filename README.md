# Gastro Uro Neuro Clinic and Hospital website

Static Next.js site (`web/`) with content in Sanity (`studio/`), hosted on Cloudflare.

A second, separate site for VMJ Pharmaceuticals lives in `pharma/` (Astro, no CMS). See [pharma/README.md](pharma/README.md); it deploys as its own Cloudflare Pages project.

## Run locally

```
cd web
npm install
npm run dev        # http://localhost:3000
npm run build      # static output in web/out
```

Copy `web/.env.example` to `web/.env.local` and fill it in.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project (defaults to `d3crp63w`) |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset, `production` |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Appointment form key from web3forms.com |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` until launch, then `true` |
| `NEXT_PUBLIC_SITE_URL` | Final site address, used in the sitemap |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics ID |

These are build-time variables: after changing them in Cloudflare, push a commit to rebuild.

## Studio

```
cd studio
npm install
npm run dev        # local Studio
npx sanity deploy  # publish the Studio
npm run seed       # load starting content (needs SANITY_WRITE_TOKEN in studio/.env)
```

Seed content marked `[PLACEHOLDER]` must be replaced before launch.

## How publishing works

Staff edit in the Studio and click Publish. A Sanity webhook calls the Cloudflare deploy hook, which rebuilds the site (1 to 2 minutes).

## Deploy

Cloudflare Workers build settings: root directory `web`, build command `npm run build`, deploy command `npx wrangler deploy`. Pushing to `main` deploys automatically. Do not use "Retry build" to pick up new code, as it rebuilds the old commit.
