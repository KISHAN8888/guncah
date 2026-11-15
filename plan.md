# Gastro Uro Neuro Hospital: Website Build Plan

Hand this file to Claude Code and work through it phase by phase. Do not skip ahead, and commit after each phase.

## What we're building

A fast, mobile-first brochure site for a multi-speciality hospital (Gastroenterology, Urology, Neurology). It is not a web app: no patient logins, no payments, no custom backend. Staff edit doctors, departments and contact info in Sanity Studio, and the site rebuilds when they hit Publish.

**Stack:** Next.js (App Router, TypeScript, Tailwind) as a static export, Sanity for content, Cloudflare Pages for hosting, Web3Forms for the appointment form.

**Pages (8):** Home, About Us, Gastroenterology, Urology, Neurology, Our Doctors, Gallery & Facilities, Contact & Appointment. Plus Privacy Policy and Disclaimer pages in standard wording.

**Design direction:** calm, clean medical look in blue and white, large readable text, big tap targets, lots of white space. The audience is mostly worried people on phones, so speed and clarity beat flashy animation. Use placeholder logo and colours until the hospital sends the real ones, and keep them in one theme file so swapping is a 2-minute job.

## Repo layout

One repo, two folders:

```
/web      Next.js site
/studio   Sanity Studio (schemas live here)
```

## Phase 0: Prerequisites (I will do these by hand)

- GitHub repo created
- Sanity account, and a new project created under MY account (I must be the owner). Free plan, public dataset named `production`
- Cloudflare account
- Web3Forms access key (free, tied to the hospital's email; use my own email while testing)

Claude Code: ask me for the Sanity project ID and Web3Forms key when you need them, and keep everything in `.env.local` plus an `.env.example`. Never commit secrets.

## Phase 1: Sanity Studio and schemas

Scaffold the Studio in `/studio` and define these document types. Every field gets a plain-English title and a short description, because the hospital staff will be reading them.

- **Doctor:** name, slug, photo, qualifications, speciality line, department (reference), consulting days (array of day + time range), short bio (optional), display order
- **Department:** name, slug, intro text, conditions treated (list), procedures offered (list), hero image, SEO fields
- **Site Settings (singleton):** hospital name, logo, phone, WhatsApp number, emergency number, email, address, Google Maps embed URL, Google Business Profile URL, social links (optional), opening hours
- **Page content (singletons):** Home (hero text, key facilities list), About (background, vision, team overview)
- **Gallery item:** image, caption, category (Hospital / Equipment / Amenities)
- **SEO object** (reusable): meta title, meta description, share image. Attach it to every page-level type.

Studio structure: customise the desk so the sidebar reads Doctors, Departments, Gallery, Site Settings, Home Page, About Page. Singletons must not show a "create new" button. Add document validation (required name, photo, department for doctors, etc.) so staff can't publish half-empty entries.

Then write a **seed script** that fills the dataset with realistic placeholder content: 3 departments, about 6 doctors with obviously fake names and placeholder photos, and fake contact details. Mark placeholders clearly so nothing fake survives to launch.

Deploy the Studio with `sanity deploy` to a free `*.sanity.studio` address.

## Phase 2: Next.js site

- Next.js App Router with `output: 'export'` (static), TypeScript, Tailwind
- `next.config`: `images.unoptimized = true` because of the static export. Serve images from the Sanity CDN with width/format params (`@sanity/image-url`) and always set `width`, `height` and `alt`
- Fetch content with `next-sanity` or `@sanity/client` at build time using GROQ queries. Keep all queries in one `lib/queries.ts`
- Shared layout: header with nav, footer with address, phone and hours. A **sticky mobile bar with Call and WhatsApp buttons on every page**, plus an emergency button on the Home page
- Build the 8 pages from the content above. Department pages list their doctors. The doctors page can filter by department. Contact page has the appointment form, phone, WhatsApp, address and Google Map embed
- Doctor cards show photo, qualifications, speciality and consulting days. Handle a missing optional field gracefully
- Accessibility basics: semantic HTML, visible focus states, colour contrast, 16px+ body text

## Phase 3: Appointment form

- Fields: name, phone, preferred department, preferred doctor (optional), preferred date, message
- Submit to Web3Forms from the client, with a honeypot field for spam, validation (Indian 10-digit phone), a clear success message and an error state with a "call us instead" fallback
- Add a line saying this is a request, not a confirmed booking, and that for emergencies they should call the emergency number

## Phase 4: SEO

- Per-page metadata (title, description, Open Graph image) pulled from the Sanity SEO fields, with sensible fallbacks
- One H1 per page and a sensible heading hierarchy
- `sitemap.xml` and `robots.txt` generated automatically
- **JSON-LD structured data:** `Hospital`/`MedicalOrganization` on the site (name, address, phone, hours), `Physician` for each doctor, `MedicalSpecialty` for departments
- Google Analytics via env var (`NEXT_PUBLIC_GA_ID`); skip loading it if the variable is empty
- **`noindex` is ON by default** while we're on the `*.pages.dev` address. Control it with an env var (`NEXT_PUBLIC_ALLOW_INDEXING=false`) in both the meta tag and `robots.txt`. At launch I flip it to `true`

## Phase 5: Deploy and wire up publishing

- Connect the GitHub repo to Cloudflare Pages. Build command in `/web`, output directory `out`. Set the env vars there
- In Cloudflare, create a **Deploy Hook**. In Sanity (manage.sanity.io, API, Webhooks), add a webhook that calls that URL on create/update/delete/publish
- Test the loop: edit a doctor in the Studio, click Publish, and confirm the live site updates within 1-2 minutes
- Add the Sanity CORS origin for the final domain when we attach it

## Phase 6: Polish and QA

- Lighthouse on mobile for every page: aim for 90+ on Performance, Accessibility and SEO
- Test on a real Android phone, an iPhone if possible, and Chrome, Safari, Edge and Firefox
- Check every Call, WhatsApp and map link, and submit the form end to end
- Write a short `README.md` covering how to run it locally, the env vars, and how content publishing works
- Write a one-page **staff guide** (plain language, with screenshots later) for the Studio: how to log in, change a doctor's visiting days, swap a photo, and hit Publish

## Definition of done

- All 8 pages plus privacy and disclaimer pages live on the `pages.dev` URL
- Publishing in Sanity updates the site automatically
- Form submissions reach the email inbox
- Placeholder content is clearly marked and easy to replace
- `noindex` is on until launch, with one env var to turn it off

## Launch checklist (later, with the real domain)

1. Replace all placeholder content, logo and colours with the hospital's real ones
2. Add the custom domain in Cloudflare Pages and add it to Sanity CORS
3. Set `NEXT_PUBLIC_ALLOW_INDEXING=true`, redeploy, and submit the sitemap in Google Search Console
4. Make sure the Google Business Profile has the same name, address and phone as the site
5. Switch the Web3Forms key to the hospital's email
6. Run the staff training on the Studio, and decide on admin access (start with 1-2 trusted staff as Administrators, with me as owner)

## Rules for Claude Code

- Work one phase at a time and stop at the end of each so I can review
- Prefer boring, simple solutions; no extra libraries unless they clearly earn their place
- Ask before adding anything that costs money or changes the scope in the proposal
- Do not invent medical information. Use obviously fake placeholder text and flag it