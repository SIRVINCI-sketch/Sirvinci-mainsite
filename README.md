# SIRVINCI Creative Studio website

This is the rebuilt sirvincistudio.com, following the "Clear form." creative direction.

**Stack:** Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, GSAP 3 and Lenis (used sparingly), and Formspree for form delivery. Deploy to Vercel.

The previous site is archived, untouched, at `../sirvinci-mainsite-legacy-2026-11-18/`.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in FORMSPREE_FORM_ID (see Contact form below)
npm run dev                  # http://localhost:3000
npm run lint                 # ESLint (Next.js core-web-vitals + TypeScript rules)
npm run typecheck            # tsc --noEmit
npm run build && npm start   # production build; also validates portfolio content
```

Requires Node.js 20.9 or newer.

## Where things live

| Path | What it is |
| --- | --- |
| `src/content/site.ts` | Site copy: navigation, services, process, FAQ, studio text, and the client logos and testimonials (both empty until permission is given) |
| `src/content/work/` | Portfolio content, schema, categories and validation. See [src/content/work/README.md](src/content/work/README.md) |
| `src/components/work/` | Cards, collection layout, filters, gallery, lightbox and media frames |
| `src/components/work/case/` | The three case-study templates and their shared parts |
| `src/app/` | Routes: `/`, `/work`, `/work/[slug]`, `/services`, `/studio`, `/contact`, `/privacy`, `/api/contact` |
| `src/app/globals.css` | Design tokens (colour, type, easing) and the few global components |
| `src/lib/email.ts` | Formspree integration (server-only) |
| `src/lib/seo.ts` | Per-page metadata (canonical, Open Graph, Twitter) and JSON-LD helpers |
| `public/brand/` | Logo files (navy and white) |

## Portfolio

One canonical record per project. The primary discipline chooses the template:

- **Websites:** `WebsiteCaseStudy`, presenting an implemented experience.
- **UI/UX:** `ProductDesignCaseStudy`, a design case study with a mandatory product-stage notice.
- **Graphic design:** `GraphicDesignCaseStudy`, an exhibition of numbered, uncropped figures.

`/work` filters by discipline and subcategory through the URL (`/work?d=ui-ux&s=dashboard-design`) without reloading the page. Back and forward step through filters, and every filter view can be linked to. Disciplines with no published work show an empty state rather than stand-in projects.

Only `publication: "published"` projects are built. Drafts, hidden and restricted projects have no route, no listing and no sitemap entry. The build fails if published content breaks the integrity rules (missing permission, missing alt text, UI/UX work without a stage, and so on).

## Contact form

### Chosen solution: Formspree, through the site's own server route

The brief form on `/contact` posts to `/api/contact`. That route validates the input, applies a spam trap, a timing check and a per-IP rate limit, then forwards the enquiry to Formspree. Formspree emails it to the studio and keeps a copy in its dashboard.

**Why Formspree:**

- **Proportional:** a hosted form-to-email service. There's no mail server, no DNS records to publish and no sending domain to verify.
- **Free:** 50 submissions a month on the free plan, which suits a studio portfolio. Paid plans exist if volume grows.
- **Verified recipient:** Formspree only delivers to addresses you have linked and confirmed in your account, which also proves the studio inbox is receiving mail.
- **Private configuration:** the form ID lives in a server environment variable and never reaches the browser.
- **No dependencies added:** it's a single HTTPS request.

### Honest results

**The site shows "sent" only when Formspree responds with success.** Every other outcome shows "Not sent", the reason, and the studio email address (hellosirvinci@gmail.com, set in `src/content/site.ts`) to write to directly:

| Situation | Response to the browser |
| --- | --- |
| `FORMSPREE_FORM_ID` missing or malformed | 503 `not_configured` |
| Formspree rejects the submission (unknown form, inactive form, blocked…) | 502 `provider_error`; Formspree's error code is logged on the server |
| Formspree rate limit | 429 |
| Invalid fields | 422, with per-field messages |
| Spam trap filled, or submitted within 2 seconds | 400 |
| Too many submissions from one address | 429 |

### Setup (about 10 minutes)

1. Create a free account at https://formspree.io.
2. On the **Account** page, add **hellosirvinci@gmail.com** as a linked email and click the confirmation link Formspree sends to that inbox. This confirms the mailbox exists and receives mail.
3. Create a new form. Set its **target email** to hellosirvinci@gmail.com and name it "Website enquiries".
4. In the form's **Settings → Spam protection**, **turn reCAPTCHA off**. Submissions come from the website's server, which can't complete a reCAPTCHA. Spam is filtered by the site's own honeypot, timing check and rate limit, plus Formspree's own filtering.
5. Copy the form ID: the part after `/f/` in the endpoint, e.g. `https://formspree.io/f/xyzabcde` → `xyzabcde`.
6. In Vercel → Project → Settings → Environment Variables, add:
   - `FORMSPREE_FORM_ID`: the form ID
   - `NEXT_PUBLIC_SITE_URL`: `https://sirvincistudio.com`
7. Redeploy. Send a real test brief from `/contact` and confirm it arrives at hellosirvinci@gmail.com, with the sender in Reply-To.

**Known limits:**

- On the free plan, submissions past 50 a month are held in Formspree's "Over Limit" folder, not emailed. Formspree warns by email at 50%, 75% and 90% of the limit.
- Formspree's documentation doesn't spell out its exact success response. The site treats a 2xx reply without errors as success. Step 7 is the confirmation that it works end to end.

## Deploying to Vercel

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel, choose **Add New → Project**, import the repository and keep the defaults (framework: Next.js).
3. Add the environment variables above.
4. Add the domain `sirvincistudio.com` under Project → Domains and update DNS as Vercel instructs.

## Principles kept in the code

- No invented clients, logos, testimonials, metrics, screenshots or placeholder projects. Sections with no real content don't render.
- Content is visible without JavaScript. Scroll reveals only hide elements that start below the fold, and only once scripts run.
- `prefers-reduced-motion` turns off smooth scrolling, reveals, the scroll-linked statement and video autoplay. Lenis runs only on fine pointers, so touch devices keep native scrolling.
- GSAP loads on demand for one effect (the homepage statement). The lightbox uses the native `<dialog>` element, with no library.
