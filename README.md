# Ganpati Real Homes – Website

Static website for **Ganpati Real Homes**, a real estate developer in Ranchi, Jharkhand. Built with [Astro](https://astro.build) and hosted on **GitHub Pages**. Optimised for search engines and AI agents.

## Run locally

```powershell
npm install
npm run dev      # http://localhost:4321/ganpati-real-homes/
npm run build    # outputs to dist/
npm run preview  # serve the built site
```

Every push to `main` builds and deploys automatically via `.github/workflows/deploy.yml`.

## Where to edit

| What | File |
|---|---|
| Business name, phone, email, address, hours, projects, FAQs, social links | `src/config.ts` |
| Project photos | Put images in `src/assets/projects/<project>/` and list them in the project's `images` in `src/config.ts` (first image = cover). Astro converts them to AVIF/WebP automatically. |
| Site URL / custom domain | `astro.config.mjs` |
| Pages | `src/pages/*.astro` |
| SEO tags + JSON-LD structured data | `src/components/Seo.astro` |
| Header / footer | `src/layouts/BaseLayout.astro` |
| Styles | `src/styles/global.css` |
| Logo / favicon / social share image | Replace `brand/logo-source.jpeg`, then run `npm run brand` (regenerates everything in `public/`). If the new logo has a different layout, adjust the `FULL` and `MARK` crop boxes in `scripts/brand-assets.mjs`. |

Search for `TODO` to find every placeholder that must be replaced before launch.

## SEO & AI-agent features

- Static HTML, no client JavaScript; fast Core Web Vitals.
- Per-page title, description, canonical URL, Open Graph and Twitter cards.
- JSON-LD: `HomeAndConstructionBusiness`, `WebSite`, `WebPage`, `BreadcrumbList`, `FAQPage`, `ItemList`.
- `sitemap-index.xml` (auto-generated), `robots.txt` (allows search and AI crawlers), `llms.txt` (Markdown summary for LLMs).
- Semantic, accessible markup: landmarks, skip link, single `h1`, labelled navigation, focus styles.

## Connect a custom domain

1. Buy the domain (e.g. Cloudflare Registrar, Namecheap, GoDaddy).
2. At the registrar, add DNS records:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records for `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` record for `www` → `prash1107.github.io`
3. GitHub → your profile **Settings → Pages → Add a domain** and verify it (TXT record) to prevent takeover.
4. Repo **Settings → Pages → Custom domain** → enter the domain, save, then tick **Enforce HTTPS** once the certificate is issued.
5. In `astro.config.mjs`: set `site: 'https://yourdomain.com'` and delete the `base` line. Commit and push.
6. Add the domain to Google Search Console and Bing Webmaster Tools and submit `https://yourdomain.com/sitemap-index.xml`.

> Until a custom domain is connected, `robots.txt` and `llms.txt` live under `/ganpati-real-homes/`, which crawlers do not read as root files. They take full effect once the site is served from its own domain.

## After launch

- Create a **Google Business Profile** for the office and add its URL to `SOCIAL` and `CONTACT.mapUrl` in `src/config.ts`.
- Add real project photos with Astro's `<Image />` component (automatic WebP/AVIF and sizing).
- Add RERA registration numbers to project details where applicable.
