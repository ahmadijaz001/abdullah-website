# Alnahda Academy — Premium Online Islamic Academy

A production-ready marketing & lead-generation website for **Alnahda Academy**, a premium online Islamic education platform offering one-on-one Quran and Islamic studies with certified teachers.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui-style components**, **Framer Motion**, **React Hook Form + Zod**, and a Supabase-/Resend-ready lead pipeline. Optimised for SEO, accessibility and Core Web Vitals.

---

## ✨ What's included

- **12 page types + 18 course landing pages + 20 seeded blog posts** — all with real copy (no lorem ipsum).
- **Design system** — emerald + royal-gold brand tokens, Cormorant Garamond / Plus Jakarta Sans / Amiri typography, and the signature animated **khatam** (eight-point star) motif rendered as crisp, lightweight SVG.
- **Lead system** — Zod-validated forms on the hero, every course page, teachers, contact, free-trial and registration. Submits to `/api/leads` → stores the lead → emails admin + student → returns a WhatsApp follow-up link.
- **Conversion elements** — sticky header CTA, floating WhatsApp button, exit-intent popup (once per session, in-memory), configurable urgency banner, trust badges, and the 3-free-trial offer throughout.
- **SEO** — per-page metadata, canonical URLs, Open Graph (auto-generated image) + Twitter cards, JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `Course`, `FAQPage`, `Article`, `Review`), `sitemap.xml`, `robots.txt`, and a 100+ keyword strategy file.
- **Accessibility** — keyboard focus rings, skip link, AA-minded contrast, `prefers-reduced-motion` respected, responsive to 360px.

---

## 🚀 Quick start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) configure env — the site runs fine without it
cp .env.example .env.local

# 3. Run the dev server
npm run dev          # http://localhost:3000

# Production build
npm run build && npm start
```

> Requires Node.js 18.18+ (Node 20+ recommended).

---

## 🛠️ Owner configuration (no coding required)

Everything an owner typically changes lives in **`/src/config`**:

| File | What to edit |
|---|---|
| `config/site.ts` | Site name, tagline, production URL, social links |
| `config/contact.ts` | **WhatsApp number** (digits only, no `+`), phone, emails, hours, address |
| `config/pricing.ts` | Plans, prices (USD/GBP/AED), family discount, free-trial count |
| `config/counters.ts` | Homepage trust-bar figures |
| `config/nav.ts` | Header & footer navigation |
| `components/layout/urgency-banner.tsx` | Enable/disable & edit the urgency banner |

Content data lives in **`/src/data`**: `courses.ts`, `teachers.ts`, `testimonials.ts`, `blog.ts`, `keywords.ts`.

### Things to replace before launch (search the codebase for `TODO(owner)`)
- Real **WhatsApp number**, phone and email in `config/contact.ts`.
- Real **teacher** names, photos, bios and **verified credentials** in `data/teachers.ts`.
- Real, consented **testimonials** in `data/testimonials.ts` (and a video ID if you have one).
- Honest **counter** figures in `config/counters.ts`.
- Validate **prices** in `config/pricing.ts`.
- Have **Privacy Policy** and **Terms** reviewed by a legal professional and set their dates.
- Replace royalty-free **placeholder imagery** (Unsplash) with your own licensed photos.

---

## 📨 Lead capture, email & database

The lead flow degrades gracefully: with **no** environment variables set, submissions are validated, logged to the server console, and the user still gets a WhatsApp follow-up — so you can deploy first and connect services later.

**Email (Resend):** set `RESEND_API_KEY` and verify your sending domain, then update `fromEmail` in `config/contact.ts`. Templates live in `src/lib/email-templates.ts` (admin notification, student confirmation, trial-booking confirmation).

**Database (Supabase):** run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL editor, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. Storage is isolated in `src/lib/leads-store.ts` — swap in any database without touching the API route.

The typed `Lead` model lives in `src/lib/lead-schema.ts`.

---

## 🗂️ CMS — manage everything at `/admin`

Courses, teachers, blog posts & categories, testimonials, leads and images are all editable from a built-in admin panel at **`/admin`**, backed by Supabase. The public site reads from Supabase with a static fallback to `/src/data`, so it can never break — and every admin save revalidates the live pages instantly (no redeploy).

**One-time setup:**

1. **Create the tables** — open the Supabase dashboard → SQL editor and run
   [`supabase/schema.sql`](./supabase/schema.sql) (if you haven't already), then
   [`supabase/cms-schema.sql`](./supabase/cms-schema.sql). This also creates the public
   `media` storage bucket for image uploads.
2. **Set the env vars** (in `.env.local` and on Vercel):
   - `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (secret key — server only)
   - `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publishable key — used by the admin sign-in)
3. **Create your admin user** — Supabase → Authentication → Users → *Add user*
   (email + password, check “Auto confirm”). Anyone with a Supabase auth user can access `/admin`.
4. **Import the existing content** into the database:

   ```bash
   node scripts/migrate-content.mjs
   ```

   Idempotent and non-destructive — it skips anything already in the database, so it never
   overwrites edits made in the admin panel.

**How it works:** `/admin` is protected by Supabase Auth (middleware in `src/middleware.ts`). All writes go through server actions (`src/app/admin/actions.ts`) validated with zod (`src/lib/cms-schemas.ts`) using the service-role key. The public site reads through `src/lib/cms.ts` (published rows only) with ISR (`revalidate = 300`) plus instant revalidation on save. Leads gain a status pipeline (new → contacted → trial booked → enrolled / closed), notes and CSV export.

---

## ▲ Deploy to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. In [Vercel](https://vercel.com/new), **Import** the project (framework auto-detected as Next.js).
3. Add environment variables (Settings → Environment Variables) from `.env.example` — all optional.
4. Set the production domain, then update `url` in `config/site.ts` to match (drives canonical URLs & sitemap).
5. **Deploy.** `sitemap.xml` and `robots.txt` are generated automatically.

---

## 📁 Project structure

```
src/
├─ app/                    # App Router pages, API routes, sitemap, robots, OG image
│  ├─ courses/[slug]/      # Dynamic course landing pages (18)
│  ├─ blog/[slug]/         # Article template (20 seeded)
│  ├─ blog/category/[slug] # Category pages
│  └─ api/leads/           # Lead intake endpoint
├─ components/
│  ├─ ui/                  # Button, Input, Select, Accordion, Dialog, Card…
│  ├─ brand/               # Khatam motif
│  ├─ layout/              # Header, Footer, WhatsApp, exit-intent, banner
│  ├─ forms/               # LeadForm, NewsletterForm
│  ├─ shared/              # Cards, hero, breadcrumbs, FAQ, CTA band…
│  └─ seo/                 # JSON-LD renderer
├─ config/                 # Owner-editable configuration
├─ data/                   # Courses, teachers, testimonials, blog, keywords
└─ lib/                    # utils, seo, schema, email, lead schema, store
```

---

## 🧱 Tech & notable decisions

- **Khatam motif in SVG, not WebGL/Three.js** — razor-sharp, near-zero weight, never blocks LCP. Three.js was intentionally omitted to protect the performance budget; it can be added later for a hero flourish if desired.
- **Data-driven courses & blog** — one template + a typed data file each, so all content is editable in one place.
- **Single source of truth for validation** — the same Zod schema runs on the client and the API route.

---

_May Allah make it a means of benefit. Ameen._
