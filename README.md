# Company Website

The website for our software development and IT solutions company. It is built with [Astro](https://astro.build), which produces fast, static HTML pages that search engines and AI assistants can read easily.

## 1. Run it on your computer

You need **Node.js 22 (version 22.23.4 or newer)** — download the LTS version from https://nodejs.org. Check your version with `node -v`.

```bash
npm install      # first time only: downloads the libraries
npm run dev      # starts the site at http://localhost:4321
```

Open the folder in **Visual Studio Code** and install the recommended **Astro** extension when VS Code suggests it. While `npm run dev` is running, every file you save shows up in the browser immediately.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local preview while you edit |
| `npm run build` | Checks for errors and builds the final site into `dist/` |
| `npm run preview` | Shows the built site exactly as it will go live |

## 2. Before going live — fill in the placeholders

| What | Where |
| --- | --- |
| Company name, legal name, email, phone, address | `src/config/site.ts` |
| Your domain (e.g. `https://www.example.com.np`) | `astro.config.mjs` → `SITE_URL` |
| Social media links | `src/config/site.ts` → `social` |
| Contact form delivery (see below) | `src/config/site.ts` → `contactForm.endpoint` |
| Logo | `src/components/ui/Logo.astro` and `public/favicon.svg` |
| Social sharing picture | `public/og-image.png` (regenerate with `scripts/make-og-image.py`) |

Search the project for `TODO` and `[` to find every placeholder.

### Contact form

The site has no server. To receive enquiries by email, create a free form at a service such as **Formspree** or **Web3Forms**, copy the form's POST address and paste it into `contactForm.endpoint`. Until then, the Send button opens the visitor's email app with the message filled in.

## 3. Project structure

```
src/
  config/site.ts          Company details and default SEO text (edit this first)
  data/
    services.ts           Services → home page cards + a page each at /services/<slug>
    industries.ts         Industries → home page cards + a page each at /industries/<slug>
    navigation.ts         Main menu links
  components/
    sections/             Home page sections (Hero, Industries, About, Services, CIP, Mission, Why us, Contact)
    visuals/              The hero and CIP illustrations
    ui/                   Small reusable pieces (Icon, Logo, SectionHeader)
    Header, Footer, SEO, PageHero, ServiceCard, CtaBand
  layouts/BaseLayout.astro  Page shell: <head>, fonts, header, footer
  pages/                  Every file here becomes a page (index = home)
  content/blog/           Blog posts in Markdown
  styles/global.css       Colours, fonts and spacing (design tokens) for the whole site
  lib/schema.ts           Structured data for Google and AI search
public/                   Files served as-is (favicon, sharing image)
```

### Common changes

- **Change colours or fonts:** edit the variables at the top of `src/styles/global.css`.
- **Add a service:** copy an entry in `src/data/services.ts`. Its card, its own page, the footer link, the sitemap and the contact-form option are all created automatically.
- **Add an industry:** same, in `src/data/industries.ts`.
- **Add AI Solutions later:** add an entry to `services.ts` and, if you want a new icon, add it to `src/components/ui/icons.ts`.
- **Write a blog post:** copy `src/content/blog/_post-template.md`, rename it (the file name becomes the URL) and set `draft: false`. Until the first post exists, the build prints a harmless "collection is empty" notice.

## 4. SEO and AI search — what's built in

- One clear `<h1>` per page, logical headings and descriptive page titles and meta descriptions (set per page).
- **Separate pages for every service and industry** (e.g. `/industries/construction`, `/services/it-outsourcing`), each targeting its own search terms.
- **Structured data (JSON-LD):** Organization / ProfessionalService with address and services on every page, plus Service, SoftwareApplication (CIP), BlogPosting and breadcrumbs where relevant.
- Canonical URLs, Open Graph and X/Twitter tags for clean link previews.
- Automatic `sitemap-index.xml`, `robots.txt` (welcoming search and AI crawlers) and an RSS feed for the blog.
- **`/llms.txt`** — a plain-text company summary for AI assistants, generated from the same data as the site.
- Self-hosted fonts, almost no JavaScript, responsive layouts and accessible markup — all of which help page-speed and ranking scores.

### After launch

1. Add the site to **Google Search Console** and **Bing Webmaster Tools**, and submit `https://<your-domain>/sitemap-index.xml`.
2. Create a **Google Business Profile** for the Kathmandu office, using exactly the same name, address and phone number as the website.
3. Publish blog articles regularly on topics your clients search for (e.g. "construction management software in Nepal").
4. Collect client reviews and get listed on reputable Nepali business and tech directories.

## 5. Deploying

Run `npm run build` and upload the `dist/` folder to any static host. Free options that work out of the box: **Cloudflare Pages**, **Netlify** or **Vercel** — connect the Git repository, set the build command to `npm run build` and the output folder to `dist`.

## 6. Security

- The project contains no backend, database or passwords, and the build output is plain static files.
- All libraries come from the official npm registry. At delivery, `npm audit` reported **0 known vulnerabilities**.
- `package.json` pins `css-what` to a patched version through `overrides`; leave that in place.
- Every few months, run `npm outdated` and `npm audit`, update the packages, then run `npm run build` to confirm everything still works.
