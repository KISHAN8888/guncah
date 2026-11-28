# VMJ Pharmaceuticals: website and visual design plan

Status: detailed proposal ready for review; implementation has not started.

## 1. Objective and agreed scope

Build a distinctive, professional pharmaceutical company website in this repository, separate from the existing clinic website.

- Audience: healthcare/business visitors seeking a company overview, product information and business enquiries.
- Content lives in the website source; no Sanity, CMS, database, API server or Azure services.
- Deployment: a separate Cloudflare Pages project connected to the same GitHub repository.
- Business phone supplied by the owner: **9415617718**, linked as `tel:+919415617718`.
- No email has been supplied. Do not invent an email or show an email button.
- Direct contact only. No enquiry form or external form service.
- Do not assume the phone supports WhatsApp. Show a WhatsApp action only if the owner confirms it.
- Initial language: English.
- No medicine checkout, payment, prices, patient intake, dosing guidance or medical diagnosis.
- No unsupported franchise/PCD offers, customer testimonials, company milestones or certification claims.
- This document is the planning deliverable. Build only after approval.

## 2. Evidence reviewed

Reviewed `pharma_company_details/info.txt` and all 20 supplied images, starting with the logo.

### Brand evidence

- `image.png`: burgundy VMJ monogram with a pharmaceutical/mortar motif, surrounded by white and pale lavender screenshot margins.
- VAETO-MR packaging identifies **VMJ PHARMACEUTICALS PVT. LTD.** as the marketer.
- That packaging gives **C-91, XU-2, Greater Noida, Uttar Pradesh**. Treat this as a packaging-sourced address awaiting owner confirmation, not automatically as a registered office.
- Repeated product graphics use white backgrounds, flowing burgundy/red ribbons and yellow/orange accents.
- Brochure cyan, grey and green are product-specific artwork, not a reason to make the whole site multicoloured.
- No verified company history, leadership, manufacturing capability, laboratory photographs or regulatory credentials were supplied.

### Complete image inventory and intended use

All WhatsApp filenames below have the prefix `WhatsApp Image 2026-11-27 at `.

| Filename suffix / file | Observed content | Planned treatment |
| --- | --- | --- |
| `image.png` | VMJ logo screenshot | Crop surrounding screenshot margins; preserve actual mark and its colours |
| `10.17.20 AM (1).jpeg` | VECRAT packaging dieline, pancreatin capsules 150 mg | Crop a clean front panel; do not present the dieline as a finished box photo |
| `10.17.20 AM (2).jpeg` | VAETO-MR packaging dieline, etoricoxib 60 mg + thiocolchicoside 4 mg | Crop a clean front panel; preserve readable label |
| `10.17.20 AM.jpeg` | VAETO-MR product graphic in phone gallery screenshot | Crop phone UI; secondary alternative to the packaging panel |
| `10.17.21 AM.jpeg` | VAVOPENEM graphic | Hold outside initial catalogue: composition and inclusion unconfirmed |
| `10.17.22 AM.jpeg` | VAPTEIN graphic | Crop phone UI; nutrition product identity image |
| `10.17.23 AM.jpeg` | VACOMIDE graphic | Crop phone UI; product identity image |
| `10.17.25 AM.jpeg` | VATRIP PG graphic | Crop phone UI; product identity image |
| `10.17.26 AM.jpeg` | VAVOPENEM graphic repeated | Exclude duplicate |
| `10.17.27 AM.jpeg` | VACOMIDE graphic repeated | Exclude duplicate |
| `10.17.28 AM.jpeg` | VAPODOX graphic, not explicitly CV | Do not represent this as a verified VAPODOX CV pack; use a neutral typed card for CV pending matching artwork |
| `10.17.59 AM (1).jpeg` | VAPOLAC brochure, etodolac 400 mg ER | Source for 400 mg variant identity; do not publish unreviewed comparative safety claims |
| `10.17.59 AM (2).jpeg` | VADRO-M brochure | Source for product identity; avoid publishing clinical promotional copy |
| `10.17.59 AM.jpeg` | VAPOZONE SB brochure; text calls it tablets | Conflicts with injection in text inventory; do not reuse its formulation text without confirmation |
| `10.18.00 AM (1).jpeg` | Blank cyan panel | Exclude |
| `10.18.00 AM (2).jpeg` | VAPOLAC brochure repeated | Exclude duplicate |
| `10.18.00 AM.jpeg` | VAETO MR brochure | Secondary identity reference; do not publish unsupported superiority/approval claims |
| `10.18.01 AM (1).jpeg` | Blank cyan panel | Exclude |
| `10.18.01 AM.jpeg` | VADRO-M brochure repeated | Exclude duplicate |
| `10.18.13 AM.jpeg` | Existing clinic building photo | Exclude: unrelated to pharma company identity |

VAPOMAX is visible only as a tiny gallery thumbnail. It is not a usable standalone asset or sufficient product evidence.

### Product catalogue reconciliation

The owner's response to conflicting product details was "we have both". Plan both VAPOLAC strengths; do not interpret that reply as confirming every other conflicting formulation.

| Product | Evidence available | Initial publication rule |
| --- | --- | --- |
| VATRIP PG | Nortriptyline + pregabalin; tablets in text inventory | Display supplied combination, no invented strengths |
| VACOMIDE | Acotiamide 100 mg; tablets | Display supplied identity and strength |
| VAETO-MR | Packaging and brochure agree on etoricoxib 60 mg + thiocolchicoside 4 mg tablets | Display label-backed formulation |
| VADRO-M | Drotaverine + mefenamic acid; brochure states 80 mg + 250 mg | Display combination; hold strengths for owner verification |
| VECRAT | Text calls it a tablet; actual packaging says pancreatin capsules 150 mg | Use label-backed capsule identity in draft; flag for approval |
| VAPTEIN | Protein powder | Display supplied form; no invented nutrient table, flavour or serving instructions |
| VAPOZONE SB | Text: cefoperazone + sulbactam 1.5 g injection; brochure incorrectly/alternatively calls it tablets | Draft from text inventory, mark formulation/form as pending confirmation before public release |
| VAPORICH | Multivitamin capsules | Neutral typed card; no matching image, ingredient list or strengths supplied |
| VAPODOX CV | Cefpodoxime 200 + clavulanic acid; tablet | Draft says cefpodoxime 200 mg + clavulanic acid; do not invent clavulanic acid strength or use unmatched VAPODOX pack |
| VAPOZOLE DSR | Pantoprazole + "DSR" in text inventory | Brand identity only until actual ingredients, strengths and dosage form are verified; DSR is not an ingredient |
| VAPOLAC 400 ER | Etodolac 400 mg extended-release tablets in brochure | Include 400 mg variant subject to final catalogue review |
| VAPOLAC 600 ER | Etodolac 600 mg ER in text inventory | Include separate 600 mg variant per owner's "both" response |
| VAVOPENEM / VAPOMAX | Screenshot identity/thumbnail only | Exclude until owner supplies formulation and confirms catalogue inclusion |

The baseline is 11 brand families and 12 entries if both VAPOLAC variants are approved. These are not "12 verified products" for a marketing counter.

## 3. Creative direction: warm precision

A premium, editorial pharmaceutical identity: bright ivory and white, deep burgundy typography and calls to action, restrained amber ribbon details, carefully composed product artwork.

This is not a recoloured clinic template. No emergency banner, doctor appointments, hospital photography or generic blue medical landing page.

### Proposed palette

These are design tokens inspired by the supplied assets, not asserted exact official brand specifications.

| Token | Colour | Role |
| --- | --- | --- |
| Brand burgundy | `#7A171D` | Primary buttons, wordmark treatment, key headings |
| Deep wine | `#401317` | Dark feature panels and footer |
| Warm ivory | `#FAF7F3` | Main editorial background |
| White | `#FFFFFF` | Product panels, header and clean contrast |
| Graphite | `#29262A` | Body copy |
| Muted text | `#69616A` | Secondary copy, subject to contrast verification |
| Warm border | `#E6DDD6` | Rules and card boundaries |
| Amber | `#D99428` | Decorative ribbon/highlights, not small body text |
| Soft blush | `#F3E6E6` | Subtle brand background blocks |

Use burgundy consistently; product graphics may retain their own packaging colours. Avoid red-on-red buttons, bright yellow text and colour-only status indicators.

### Typography

- Large editorial serif headings, paired with a clean sans-serif for navigation, product data and body copy.
- Initial direction: locally bundled, permissively licensed Source Serif 4 and Inter, with robust system fallbacks.
- Typography remains actual HTML, never baked into hero images.
- Desktop hero heading approximately 60-72 px; mobile 36-42 px with fluid sizing.
- Body text approximately 16-18 px with generous line spacing.
- Product compositions are readable metadata, not tiny decorative captions.

### Layout and visual language

- Content width approximately 1200 px; generous 80-112 px desktop section spacing.
- Desktop 12-column composition; mobile single column with logical content order.
- Thin editorial rules, modest 12-20 px card radii and restrained shadows.
- A custom flowing ribbon motif echoes supplied product graphics without copying a screenshot background.
- Simple original line icons for dosage forms and contact; no dependency-heavy icon or animation library.
- Subtle short transitions; respect reduced-motion settings.
- No auto-rotating carousel, autoplay video, intrusive popup or fabricated statistics.

## 4. Page architecture and content design

### Shared navigation

White header with cropped logo and legible company name, Home / About / Products / Contact, and burgundy "Call us" action.

Mobile uses a keyboard-accessible menu button with accurate expanded state, visible focus and a clear close interaction.

Footer: company identity, concise navigation, confirmed phone, medical-information disclaimer and policy links. No made-up email, social links or opening hours.

### Home `/`

1. **Hero:** asymmetric split layout. Left: company name, proposed headline "A focused pharmaceutical portfolio.", short factual introduction and "Explore products" / "Business enquiries" actions. Right: a curated composition of actual cropped packaging/product panels on ivory with an original burgundy/amber ribbon.
2. **Portfolio overview:** dosage-form links such as tablets, capsules, injection and nutrition, only where reviewed catalogue data supports them. Keep taxonomy functional, not a claim about treating diseases.
3. **Selected products:** four visually distinct cards chosen for usable imagery, for example VAETO-MR, VECRAT, VACOMIDE and VATRIP PG. Selection is an editorial choice, not a "best sellers" claim.
4. **Company introduction:** factual brand overview with link to About. Proposed copy requires owner review; do not invent founding year, geographic reach or manufacturing ownership.
5. **Information approach:** short explanation of clear product identities and professional enquiries. Avoid claiming independently proven safety or quality standards.
6. **Business contact panel:** deep-wine section with the supplied phone and product catalogue link.
7. **Disclaimer and footer.**

Target: professional identity and a clear catalogue path within the first screen, without clinical promises.

### About `/about/`

- A restrained branded page introduction and oversized cropped logo detail.
- Explain the company through its supplied portfolio and marketer identity.
- Show a factual portfolio overview and a business-enquiry route.
- Add history, leadership, mission or manufacturing information only if approved text is supplied later.
- Omit empty timeline, factory images, ISO/WHO/GMP badges and unverifiable distribution claims.
- Until the address is confirmed, do not label it a registered office or put it in structured data.

### Products `/products/`

- Searchable catalogue: match brand name and composition.
- Filter by verified dosage form; All is the default.
- Cards show brand, formulation where verified, dosage form and clean product image or deliberate text-led identity panel.
- VAPOLAC 400 and 600 appear as clearly distinguished variants.
- Search/filter state is announced accessibly; include a real empty-state message and reset control.
- Every product card links to a real static detail page; never a fake button.
- Catalogue is rendered as HTML first. Products remain available with JavaScript disabled; search/filter is progressive enhancement.
- No prices, buy buttons, star ratings, treatment recommendations or unsupported "Rx" badges.

### Product details `/products/[slug]/`

- Static route for each approved catalogue entry.
- Brand identity, verified formulation, dosage form and applicable strength.
- Clean cropped artwork where appropriate; otherwise an intentional typography-led brand panel.
- Product-information/business-enquiry phone action.
- Related products may be linked by dosage form; label them "Other products", not therapeutic alternatives.
- Plain-language notice: information is not medical advice; consult a qualified healthcare professional; use medicines as prescribed.
- No dosage schedules, efficacy comparisons or patient suitability advice.
- Entries with unresolved composition/form must not publish detailed claims. Resolve before release or publish owner-approved brand-only information without implying missing details are verified.

### Contact `/contact/`

- Prominent confirmed phone: 9415617718.
- Clear business-enquiry context and direct call button.
- No fake email, form, success toast, map or clinic contact reuse.
- WhatsApp can be added only after confirmation.
- Address/map can be added only after confirming the pharma business location.

### Policies

- `/disclaimer/`: company/product information scope, no self-medication guidance, prescription caution where appropriate, and no emergency support promise.
- `/privacy/`: truthful description of a static informational site, no enquiry collection by this application, and third-party hosting/direct-link implications.
- Do not claim hosting creates no logs. No analytics or marketing cookies in the initial release; no unnecessary cookie banner.
- Custom static 404 with links to Home and Products.

## 5. Image and logo preparation

1. Preserve source files unchanged in `pharma_company_details`.
2. Crop the supplied logo; remove pale screenshot margins without redrawing or inventing the mark.
3. Use the cropped logo with accessible company-name text because the original wordmark is small/low resolution.
4. Crop phone gallery controls and black margins from usable product graphics.
5. Crop packaging front panels from dielines rather than displaying entire print sheets.
6. Do not upscale blurry source images into full-screen hero photographs or create fictional product pack photography.
7. Do not embed complete brochures containing unreviewed comparative claims into public pages.
8. Prepare descriptive asset names, responsive sizes and modern image output; keep readable original product identity.
9. Use explicit dimensions/aspect ratios; product panels use contain rather than destructive cropping.
10. Load the main hero image promptly and below-fold images lazily.
11. For products without matching imagery, use attractive branded text panels, not broken images or unrelated packs.
12. Deduplicate the build assets and exclude blank images, unrelated clinic photography and original phone screenshots.

No verified pharma office/factory photograph was supplied. The design does not depend on one.

## 6. Technical implementation

### Recommended stack

**Astro, TypeScript and custom CSS, with static output.**

- Fits an image-rich corporate/catalogue site without shipping a full React runtime.
- Generates real HTML for each page and product route.
- Small vanilla client scripts are sufficient for menu and catalogue search/filter.
- No Cloudflare SSR adapter, Pages Functions, runtime secrets or server framework needed.
- No shared workspace setup or changes to the clinic's dependencies.
- Independent lockfile and pinned supported Node runtime for repeatable builds.
- Content in typed source objects; build validates unique slugs and required published fields.

### Proposed independent directory

```text
pharma/
  package.json
  package-lock.json
  astro.config.mjs
  tsconfig.json
  README.md
  public/
    favicon.*
    _headers
    robots.txt
  src/
    assets/
      brand/
      products/
    components/
      Header.astro
      Footer.astro
      ProductCard.astro
      ProductArtwork.astro
    data/
      company.ts
      products.ts
    layouts/
      SiteLayout.astro
    pages/
      index.astro
      about.astro
      contact.astro
      products/
        index.astro
        [slug].astro
      disclaimer.astro
      privacy.astro
      404.astro
    styles/
      global.css
```

Exact component boundaries may be simplified during implementation. No generic component framework or unnecessary configuration layer.

### Content model

- Company: approved name, supplied phone, optional confirmed WhatsApp/address, approved overview.
- Product: stable slug, brand, dosage form, composition, optional verified strength, optional matching image and its alt text.
- Keep source/verification notes out of public marketing copy, but track unresolved facts during drafting.
- All pages reference the same company/product data to prevent inconsistent phone numbers or formulations.
- No CMS query helpers, Sanity clients, seed scripts or runtime content fetches.

## 7. Accessibility, performance and SEO

- Semantic header/nav/main/footer, skip link, one H1 per page and logical headings.
- WCAG AA contrast, usable focus states, approximately 44 px mobile controls.
- Menu, links and search work by keyboard; use labels and accessible result announcements.
- Respect reduced motion; no information relies only on colour.
- Verify layouts at 360, 390, 768, 1024 and 1440 px, including long compositions and 200% zoom.
- No horizontal overflow, missing images or layout shift caused by image dimensions.
- Prefer minimal JavaScript, local fonts, compressed responsive images and no third-party trackers.
- Working target on a representative mobile Lighthouse run: performance >=90, accessibility >=95, best practices >=95 and SEO >=95. Record measured results; these are targets, not preclaimed achievements.
- Per-page titles/descriptions, share image and production-domain canonical URLs.
- Generate sitemap from published routes once the domain is known.
- Organization structured data uses only confirmed facts. No unsupported MedicalOrganization, ratings, offers, certifications or manufacturer assertions.
- Preview pages should not be indexed; verify production indexing/canonical setup before custom-domain launch.
- Static security headers compatible with the generated assets and scripts; test rather than adding an unverified restrictive CSP.

## 8. Cloudflare Pages deployment, same repository

Create a **new** Pages application, not a replacement for the clinic.

| Setting | Proposed value |
| --- | --- |
| GitHub repository | `KISHAN8888/guncah` |
| Pages project name | `vmj-pharmaceuticals` if available |
| Production branch | Existing agreed production branch, expected `main` |
| Root directory | `pharma` |
| Build command | `npm run build` |
| Output directory | `dist` relative to the pharma root |
| Runtime | Supported Node version pinned to match local validation |
| Build watch paths | Include `pharma/*` and any genuinely shared build inputs |
| Domain | Pages preview initially; custom domain after owner confirmation |

- Pages supports multiple applications from one repository with separate root directories.
- Default repository pushes can trigger all connected builds; configure pharma watch paths to avoid rebuilding it for clinic-only changes.
- Existing clinic documentation says it uses **Cloudflare Workers Builds**, not Pages. Preserve that existing setup; do not copy its `npx wrangler deploy` command into the new Pages project.
- Do not change existing clinic Workers build settings or its Sanity webhook.
- Root README receives a concise second-site section during implementation, preserving clinic instructions.
- New `pharma/README.md` documents local commands, content editing and exact Pages settings.
- No new Git repository or nested `.git` folder.
- Do not commit build outputs, dependencies or secrets. Review source asset inclusion before staging.
- Commit/push and provisioning are separate approved steps after code validation and design review; no publication in this planning phase.

References checked:

- [Cloudflare Pages: Astro](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)
- [Cloudflare Pages: monorepos](https://developers.cloudflare.com/pages/configuration/monorepos/)

## 9. Implementation phases and acceptance gates

### Phase 1: approve design and resolve publication facts

- Approve burgundy/ivory/amber editorial direction and separate static Astro app.
- Confirm public company name and address if displaying it.
- Review catalogue reconciliation, especially VECRAT, VAPOZONE SB, VAPODOX CV and VAPOZOLE DSR.
- Confirm whether the supplied phone is also WhatsApp; otherwise retain phone only.
- Missing company history/email does not prevent a polished build. Do not fill gaps with invented facts.

### Phase 2: prepare assets and site foundation

- Clean/crop real logo and selected product artwork; preserve originals.
- Establish design tokens, typography, layout, header/footer and responsive menu.
- Add typed company/product data and static route generation.
- Verify build produces standalone assets with no Sanity/runtime dependencies.

### Phase 3: implement the approved visual design

- Build the complete homepage first and inspect desktop/mobile rendering.
- Build About, catalogue, product details, Contact and policies consistently.
- Implement progressive search/filter and no-results UX.
- Check image pairing, readable compositions and direct-contact links.

### Phase 4: verify, refine and review

- Run Astro type/content checks and production build.
- Check each generated route and product link, including direct page reloads.
- Verify phone links, search/filter combinations, empty results and keyboard menu behavior.
- Inspect real browser screenshots at target widths; fix spacing, crops and overflow rather than relying on compilation alone.
- Check browser console, image loading, title/meta tags, heading order and accessibility.
- Measure performance and document results honestly.
- Review final public product copy with the owner; unresolved facts block those detailed entries from release.
- Confirm no functional or configuration changes to the clinic/Sanity apps.

### Phase 5: publish after approval

- Review the scoped diff and stage only intended files.
- Commit and push on the agreed branch after approval.
- Configure separate Cloudflare Pages project and deploy.
- Verify live homepage, catalogue, detail URLs, 404, phone action and asset loading.
- Add/verify custom domain, canonical URLs and indexing when supplied.

## 10. Definition of done

- A genuinely distinct pharma design grounded in the VMJ logo and supplied artwork.
- Fully working responsive static website, not just a homepage mockup.
- No invented corporate claims, unsupported medicine advice or misleading product imagery.
- Both VAPOLAC variants represented when approved; remaining conflicting formulations resolved or safely excluded from detailed publication.
- Phone is consistent; no nonexistent email or pretend enquiry form.
- Accessible navigation and working catalogue search/filter with real static detail routes.
- Type/content checks and production build pass; browser validation and performance results recorded.
- Deployable independent `pharma/dist` output with documented Pages configuration.
- Existing clinic and Sanity projects remain unchanged.
- Final code is published only after review/approval.
