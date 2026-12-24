# A2 Commercial Fit Out

**Commercial fit out, delivered on a fixed price.**

[![A2 Commercial Fit Out](public/og-image.jpg)](https://commercialfitout.co.uk)

**[Visit commercialfitout.co.uk →](https://commercialfitout.co.uk)** · [Get a fixed-price quote](https://commercialfitout.co.uk/contact)

A2 Commercial Fit Out is a Maidstone-based fit out contractor. We deliver offices, retail units, healthcare spaces and more across London, Kent, Essex and the South East. Give us the brief and the drawings, and we build to spec, on budget and on time.

This repository holds the source code for our website.

## Why Clients Choose A2

- **Fixed-price quotes.** Cost certainty from day one: the price you agree is the price you pay, with no hidden variations.
- **In-house trades.** Dry lining, suspended ceilings, tape & jointing and tiling are delivered by our own tradespeople, not subcontractors, so we keep direct control of quality and programme.
- **Out-of-hours working.** Evening and weekend delivery keeps your operations, staff or tenants running throughout the works.
- **Speed of delivery.** Fast turnaround from survey to handover, without compromising on quality or Building Regulations compliance.

Over 15 years' experience · CHAS Accredited · SafeContractor Approved · Building Regulations, fire safety and CDM 2015 compliant · No minimum project value

## What We Do

| Service | |
|---|---|
| [Office Fit Out](https://commercialfitout.co.uk/services/office-fit-out) | Cat A, Cat B and turnkey office fit out, delivered to a fixed price |
| [Office Refurbishment](https://commercialfitout.co.uk/services/office-refurbishment) | Refurbishment of existing office space with minimal disruption to your team |
| [Landlord Refurbishment](https://commercialfitout.co.uk/services/landlord-refurbishment) | Landlord, Cat A and dilapidations works that shorten void periods |
| [Retail Fit Out](https://commercialfitout.co.uk/services/retail-fit-out) | Shop and retail unit fit out, delivered fast to protect your opening date |
| [Healthcare Fit Out](https://commercialfitout.co.uk/services/healthcare-fit-out) | Compliant healthcare and clinical fit out, including hospital settings |
| [Industrial Fit Out](https://commercialfitout.co.uk/services/industrial-fit-out) | Warehouse offices, welfare and light-industrial units |
| [Higher Education Fit Out](https://commercialfitout.co.uk/services/higher-education-fit-out) | Education fit out and refurbishment, built around term dates |

We're a fit out contractor, not a design house. We build agreed designs for businesses, landlords, developers, main contractors, architects and designers.

Read our guides on fit out costs, Cat A vs. Cat B and project planning in [Insights](https://commercialfitout.co.uk/insights), or see the latest [commercial fit out statistics](https://commercialfitout.co.uk/commercial-fit-out-statistics).

---

## About This Website

A fast, static site built with [Astro](https://astro.build) and hosted on [Krystal](https://krystal.io). Every push to `main` builds the site and deploys it automatically.

- **Framework:** Astro v5, `output: 'static'`, `trailingSlash: 'never'`, `build.format: 'file'`
- **Styling:** hand-written CSS design tokens (`src/styles/global.css`) plus scoped component styles, with no CSS framework
- **Fonts:** self-hosted Barlow, Barlow Condensed and IBM Plex Mono
- **Content:** Markdown Content Collections with zod schemas for projects and insights articles
- **Images:** real photography through `astro:assets` and Sharp, with AVIF/WebP generated at build time
- **Forms:** Web3Forms with hCaptcha spam protection
- **Privacy:** a cookie banner, with Google Analytics 4 loaded only after a visitor consents
- **Security:** a strict self-only Content-Security-Policy, with no inline scripts or styles

### Site Map

- **Core:** `/`, `/about`, `/contact`, `/press`, `/commercial-fit-out-statistics`, `/privacy-policy`, `/modern-slavery-statement`
- **Services:** `/services` hub plus the seven service pages above
- **Projects:** `/projects`, with three pages labelled "Example project" until real case studies replace them
- **Insights:** `/insights`, with six articles

## Getting Started

Requires Node.js 22.x (the deploy workflow uses the same version) and npm.

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build to `dist/`, then fail if any internal URL ends in `/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```
src/
├─ consts.ts               # site name, email, analytics ID, nav and service links (edit here first)
├─ content.config.ts       # Content Collections schemas
├─ content/
│  ├─ caseStudies/         # project pages
│  ├─ insights/            # articles
│  └─ locations/           # location pages (content kept, routes disabled)
├─ layouts/BaseLayout.astro# <head>, CSP, header/footer, cookie banner
├─ components/             # Header, Footer, Hero, cards, forms, FAQ, schema (JSON-LD) and more
├─ styles/global.css       # design tokens and base styles
├─ scripts/                # mobile nav, hero video, cookie consent, analytics, captcha guard
├─ assets/                 # logo artwork and site photography
└─ pages/                  # routes
public/                    # .htaccess, robots.txt, favicon, og-image, fonts, hero video
```

## Editing Content

Run `npm run build` locally before pushing to catch errors. The live site updates a few minutes after a push to `main`.

### Projects

Each project is a Markdown file in `src/content/caseStudies/<slug>.md`. Its frontmatter must match the schema in `src/content.config.ts`. To publish a real project, replace the example figures with verified ones and set `placeholder: false`, which removes the "Example project" label.

### Insights Articles

Create `src/content/insights/<slug>.md` with `title`, `metaDescription`, `publishDate` (YYYY-MM-DD), `summary` and `order`. `metaTitle`, `readTime` and `faqs` (a list of `question`/`answer` pairs) are optional.

### Service Pages

`src/pages/services/office-fit-out.astro` is the design template and is locked. Every other service page is a small data file that renders `src/components/ServicePage.astro`, whose "What's Included" grid expects exactly five items. To add a service, create a page that renders `ServicePage`, add it to `SERVICE_LINKS` in `src/consts.ts` and add a card to `src/pages/services/index.astro`.

### Images

Put photography in `src/assets/images/` and import it statically. Use 16:9 for heroes and 3:2 elsewhere. Don't run `scripts/generate-placeholders.mjs`, because it overwrites the real photos.

### Brand Rules

All copy follows the A2 Brand Kit (`A2 Brand Kit.md`): AP title case for headings, "fit out" (not "fit-out"), UK English, and blue for actions with orange for emphasis only.

## URLs: No Trailing Slashes

**Page URLs never end in a slash.** The homepage `/` is the only exception. Write `/services/office-fit-out`, never `/services/office-fit-out/`. This applies to every `href`, Markdown link, `src/consts.ts` nav list, `Breadcrumbs` item, `ServiceSchema` URL and `canonicalPath`.

How it's enforced:

- `astro.config.mjs` sets `trailingSlash: 'never'` and `build.format: 'file'`, which emits `about.html` rather than `about/index.html`.
- `public/.htaccess` serves `/about` from `about.html` and 301-redirects `/about/` and `/about.html` to `/about`.
- `Seo.astro` normalises canonical and `og:url` values.
- `npm run build` runs `scripts/check-trailing-slashes.mjs`, which fails the build (and so the deploy) if any internal URL in `dist/` ends in `/`.

## Hosting & Deployment

The site is hosted on Krystal (LiteSpeed). The **Deploy to Krystal** workflow (`.github/workflows/deploy.yml`) runs on every push to `main`: it builds the site on Node 22 and uploads `dist/` over FTPS. A green tick in the **Actions** tab means the change is live. You can also run it by hand from **Actions → Deploy to Krystal → Run workflow**.

- **Server rules** (HTTPS and `www.` redirects, the 404 page and the URL rules) live in `public/.htaccess`. Edit that file, not the copy on the server, because each deploy overwrites it.
- **Uploads are incremental.** The action tracks its files in `.ftp-deploy-sync-state.json` on the server. Don't delete it, or the next deploy re-uploads everything.
- **FTP login** is stored in repository secrets: `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`. If the password changes in Krystal, update the secret too.

### Contact Forms

`ContactForm.astro` (contact page and homepage) and `QuoteForm.astro` (Office Fit Out page) post to Web3Forms, which emails each enquiry to the registered inbox. The access key in `src/consts.ts` is public by design. Manage the recipient and settings at [app.web3forms.com](https://app.web3forms.com), and keep hCaptcha selected as the captcha there. After sending, visitors go to `/thank-you`. If the form provider changes, update the CSP in `BaseLayout.astro` and the privacy policy.

---

**A2 Commercial Fit Out LTD** · Maidstone, Kent · [commercialfitout.co.uk](https://commercialfitout.co.uk) · [info@commercialfitout.co.uk](mailto:info@commercialfitout.co.uk)
