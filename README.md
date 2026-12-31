# CloudTech Analytics — website

The official website for CloudTech Analytics, the parent company of The Counsel and The Manifest.

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Lucide icons.

## Commands

```bash
npm install
npm run dev            # local development
npm run build          # typecheck, production build, then prerender every page into dist/
npm run preview        # serve the production build
npm run brand:assets   # regenerate favicon PNGs, OG image and social profile image
```

## Search engines (SEO)

- `npm run build` prerenders every route to static HTML (`scripts/prerender.mjs`), so each page ships its own
  title, description, canonical URL, Open Graph tags, schema.org structured data and full text. It also writes
  `sitemap.xml`, `robots.txt` and `404.html`.
- Page titles, descriptions and structured data are set per page with `useSeo()`; the schema.org data lives in
  `src/lib/schema.ts`.
- Vercel serves the prerendered files at clean URLs (`vercel.json`: `cleanUrls`, `trailingSlash: false`);
  unknown addresses get `404.html` with a real 404 status.

Environment variables (Vercel → Project → Settings → Environment Variables, then redeploy):

| Variable | Purpose |
| :-- | :-- |
| `VITE_SITE_URL` | Public address used in canonical URLs, previews and the sitemap. Defaults to `https://www.cloudtechanalytics.com`; set it when a custom domain is connected. |
| `VITE_GOOGLE_SITE_VERIFICATION` | The code from Google Search Console's "HTML tag" verification method (only the `content` value). |

Contact details and social links live in `src/lib/site.ts`.

## Structure

```
src/
  components/   Navbar, Footer, CloudTechLogo, ProductCard, ServiceCard, SectionHeading,
                CTASection, PageHero, Reveal, HeroVisual, ProductPreview, Button, Layout
  sections/     Homepage sections (also reused on inner pages)
  pages/        Home, Products, Services, About, Insights, Contact, NotFound
  lib/          content.ts (all product/service copy), site.ts (email, links), seo.ts (per-route metadata)
public/
  brand/        Logo files: full lockup, mark, reversed, mono, brass, social profile PNG
```

Copy for products, services, industries and values lives in `src/lib/content.ts`. Training courses
(prices, durations, curricula), training numbers and partners live in `src/lib/training.ts`; they were carried
over from the previous site (github.com/CloudTechAnalytics/cloudtech-website). Partner logos are in
`public/partners/`.

## Contact form

The form has no backend. It validates the fields, then opens either a WhatsApp chat or an email draft with
the message pre-filled; the page says clearly that nothing is sent until the visitor sends it. Links like
`/contact?topic=Data%20Science%20course` pre-select the topic (used by the course pages).

## Meet CloudTech page

`/meet-cloudtech` (`src/pages/MeetCloudTech.tsx`) is a founder-led introduction for sharing in communities and with partners.
Its Zoom interest form is the one form that saves to a backend: it calls `submit_introduction_request` in the CloudTech
Academy's Supabase project (migration `0038_introduction_requests.sql` in the cloudtech-academy repo), using the public anon
key in `src/lib/site.ts` (override with `VITE_FORMS_SUPABASE_URL` / `VITE_FORMS_SUPABASE_ANON_KEY`). Requests appear in the
Academy at Admin → Zoom interest. Links with `?utm_source=...` record where a request came from. If saving fails, the form
offers WhatsApp or email with the details filled in. The link preview image is `public/meet-cloudtech-og.jpg`; regenerate it
with `npm run brand:meet-og`.

## Brand

CloudTech shares its visual system with The Counsel and The Manifest:

- Type: Playfair Display at 600–700 for headlines, Inter for everything else (self-hosted via Fontsource).
- Colors: ivory `#F8F5EF`, ink `#171717`, brass `#B38A3E`. Buttons use brass-dark `#8C6A2C` so white text
  passes WCAG AA; large brass text uses `#A67E35`.
- Logo: the CloudTech mark (an open "C" with a data line to a connected node) set in a brass rounded tile, the same
  app-icon format the products use. Files are in `public/brand/`. The SVG lockups set their text in Playfair
  Display/Inter; for print or design tools, install those fonts or convert the text to outlines.
- Product pages follow each product's own look: The Counsel light, The Manifest dark.
