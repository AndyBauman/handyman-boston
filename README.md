# Handyman Boston — Static Website

Fast, SEO-driven, high-trust static website for a Boston handyman business. Built with Astro.

## Tech Stack

- **Astro 6** — Static site generator
- **Zero JS frameworks** — Pure Astro components, minimal client JS
- **Content Collections** — Markdown-based content with typed schemas
- **@astrojs/sitemap** — Auto-generated sitemap
- **No database, no CMS, no backend, no SaaS dependencies**

## Quick Start

```bash
npm install
npm run dev      # Start dev server (http://localhost:4321)
npm run build    # Build static site to dist/
npm run preview  # Preview the built site
```

## Project Structure

```
src/
├── components/          # Reusable Astro components
│   ├── Header.astro
│   ├── Footer.astro
│   ├── Hero.astro
│   ├── TrustBar.astro
│   ├── ServiceCard.astro
│   ├── TestimonialCard.astro
│   ├── AreaCard.astro
│   ├── ProjectCard.astro
│   ├── FAQAccordion.astro
│   ├── CTASection.astro
│   ├── ContactForm.astro
│   └── Breadcrumbs.astro
├── content/             # Markdown content collections
│   ├── services/        # 8 service pages
│   ├── areas/           # 5 service area pages
│   ├── faqs/            # 65 FAQ entries
│   ├── projects/        # 10 past project examples
│   └── testimonials/    # 12 client testimonials
├── layouts/
│   └── BaseLayout.astro # Main HTML layout with SEO
├── pages/               # Route pages
│   ├── index.astro      # Homepage
│   ├── about.astro
│   ├── contact.astro
│   ├── faq.astro
│   ├── projects.astro
│   ├── reviews.astro
│   ├── services/
│   │   ├── index.astro
│   │   └── [...slug].astro
│   └── areas/
│       ├── index.astro
│       └── [...slug].astro
├── styles/
│   └── global.css       # Design system & global styles
└── content.config.ts    # Content collection schemas
```

## Pages (21 total)

| Page | URL |
|------|-----|
| Homepage | `/` |
| Services Index | `/services/` |
| Drywall & Plaster Repair | `/services/drywall-plaster-repair/` |
| Door Repair | `/services/door-repair/` |
| Trim Carpentry | `/services/trim-carpentry/` |
| Deck Repair | `/services/deck-repair/` |
| Condo Handyman | `/services/condo-handyman/` |
| Apartment Turnover | `/services/apartment-turnover/` |
| Punch List | `/services/punch-list/` |
| Window Repair | `/services/window-repair/` |
| Service Areas Index | `/areas/` |
| Boston | `/areas/boston/` |
| Cambridge | `/areas/cambridge/` |
| Somerville | `/areas/somerville/` |
| Brookline | `/areas/brookline/` |
| Newton | `/areas/newton/` |
| About | `/about/` |
| Reviews | `/reviews/` |
| Projects | `/projects/` |
| FAQ | `/faq/` |
| Contact | `/contact/` |

## Content System

All content is in Markdown files with YAML frontmatter. To edit:

- **Services**: `src/content/services/*.md`
- **Areas**: `src/content/areas/*.md`
- **FAQs**: `src/content/faqs/*.md` (65 entries across 11 categories)
- **Projects**: `src/content/projects/*.md`
- **Testimonials**: `src/content/testimonials/*.md`

Schemas are defined in `src/content.config.ts`.

## SEO Features

- Semantic HTML throughout
- LocalBusiness JSON-LD schema on every page
- FAQPage schema on pages with FAQs
- BreadcrumbList schema on interior pages
- Service schema on service and area pages
- Auto-generated `sitemap-index.xml`
- `robots.txt` with sitemap reference
- Canonical URLs on every page
- OpenGraph and Twitter meta tags
- Clean URL structure

## Design System

- **Palette**: Navy (#1B2A4A), Charcoal (#2D2D2D), Warm Gray, Muted Brick Red (#8B4A3B), White
- **Fonts**: Playfair Display (headings), Source Sans 3 (body)
- **CSS Variables**: All colors, spacing, typography in `src/styles/global.css`

## Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder, or connect Git repo
```

### Any Static Host
```bash
npm run build
# Upload contents of dist/ to your host
```

### GoDaddy / cPanel
```bash
npm run build
# Upload contents of dist/ via FTP to public_html/
```

## Customization Checklist

Before going live:

1. **Phone number**: Search and replace `(617) 555-0147` and `6175550147` with real number
2. **Email**: Replace `info@handyman-boston.com` with real email
3. **Contact form**: Replace `YOUR_FORM_ID` in `ContactForm.astro` with Formspree/Netlify form ID
4. **Domain**: Update `site` in `astro.config.mjs` if different
5. **Schema**: Update business details in `BaseLayout.astro`
6. **Content**: Review and customize all markdown content files
7. **Images**: Add real project photos to `public/images/`
