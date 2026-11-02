# CLAUDE.md — Alnahda Academy

Premium online Islamic academy (Quran & Islamic studies, 1-on-1 classes) — marketing / lead-gen site with a built-in CMS. Next.js 15 App Router · TypeScript · Tailwind v3 · shadcn-style components · Supabase.

## Commands

```bash
npm run dev                       # dev server (localhost:3000)
npm run build                     # production build — run this to verify changes
node scripts/migrate-content.mjs  # seed/re-seed CMS content (idempotent, skips existing slugs)
```

## Deployment

- **Vercel**, auto-deploys from GitHub `ahmadijaz001/abdullah-website` branch `main`.
- Domain `alnahdaacademy.com` (bought at Hostinger, DNS there).
- Supabase project ref: `ilojthbovzvggcqcalzi`.
- Env vars (in `.env.local` and Vercel): `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (server only), `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (admin login), `RESEND_API_KEY` (email — NOT configured yet).

## Architecture map

```
src/app/(site)/…          Public pages (home, courses, blog, teachers, testimonials,
                          pricing, contact, free-trial, register, legal). The (site)
                          layout holds ALL marketing chrome (header/footer/popups).
src/app/admin/…           CMS panel. login/ is public; (dashboard)/ is auth-guarded.
src/app/admin/actions.ts  All CMS mutations (server actions; zod-validated; service-role).
src/app/api/leads/        Lead submission endpoint.
src/middleware.ts         Protects /admin via Supabase Auth session cookie.
src/lib/cms.ts            Public-site data access: Supabase first → static /src/data fallback.
src/lib/cms-schemas.ts    Zod schemas for everything the admin panel saves.
src/lib/supabase/         server.ts (ssr client + admin client + requireAdmin/assertAdmin),
                          client.ts (browser client, login only).
src/lib/lead-schema.ts    Lead zod schema shared client+server; leads-store.ts writes to DB.
src/components/admin/     Admin forms (course/teacher/post/testimonial), leads table,
                          media grid, image-upload, shared fields.tsx primitives.
src/components/shared/    Public UI (course-card, blog-card, teacher-card, page-hero, faq…).
src/config/*              Owner-editable constants: site, contact, pricing, counters, nav.
src/data/*                Static content arrays — now the FALLBACK + type source only.
supabase/schema.sql       leads table.  supabase/cms-schema.sql — CMS tables + media bucket.
```

## CMS (live since 2026-07-06)

- Content (18 courses, 20 blog posts, teachers, testimonials, blog categories) lives in
  **Supabase**, edited at **/admin** (Supabase Auth; any auth user = admin).
- Tables: `courses`, `teachers`, `blog_posts`, `blog_categories`, `testimonials` — each with
  `status` (draft/published) + `sort_order`; `leads` has `status` pipeline + `notes`.
  Blog post bodies are jsonb block arrays: `{h2}` / `{p}` / `{ul}`.
- Images upload to the public `media` storage bucket (admin Media page / image-upload component).
- Contact settings (WhatsApp number/message, phone, emails, hours, address) are edited at
  /admin/settings and stored as `contact.json` in the **private `config` bucket** (no SQL
  table — created automatically). Read via `lib/site-settings.ts` `getContactSettings()`
  (fallback: `config/contact.ts`). WhatsApp links are built with `lib/whatsapp.ts`
  `buildWhatsappLink()`; `config/contact.ts` `whatsappLink()` remains only as the static
  fallback in `lead-form.tsx`.
- Public pages use ISR (`revalidate = 300`) and every admin save calls
  `revalidatePath("/", "layout")` → edits go live instantly, no redeploy.
- **Fallback rule**: if Supabase env is missing, a table is empty, or a query fails,
  `src/lib/cms.ts` silently serves the static `/src/data` content — the site can never break.
  Consequence: if you change a content type, update BOTH the DB schema/zod AND the
  `/src/data` types (they are the type source).
  Exception: **teachers** do NOT fall back when the table is empty (`fallbackWhenEmpty: false`)
  — deleting the last teacher in /admin hides the home "Our teachers" section and the
  /teachers grid instead of reviving the sample teachers. (Static samples still show if
  Supabase env is missing or the query errors.)
- Course cards/heroes show the course `image` when set (uploaded/pasted in /admin),
  otherwise fall back to the branded SVG cover (`components/brand/`,
  `shared/course-cover.tsx`). Legacy Unsplash placeholder URLs were cleared from the
  `courses` table on 2026-07-12 so the fallback stays in effect until the owner uploads.

## Conventions & gotchas

- **Config-first**: owner-editable values go in `src/config/*`, not inline in pages.
- Admin auth: `src/middleware.ts` is the authoritative per-request check (`getUser()`,
  network). `requireAdmin`/`assertAdmin` only verify the JWT locally via `getClaims()`
  for speed — do not remove the middleware matcher for `/admin`.
- Next 15: dynamic route `params` is a **Promise** — always `await params`.
- Fonts are self-hosted in `src/app/fonts` via `next/font/local` (Google Fonts fetch at
  build time failed on Vercel) — don't switch back to `next/font/google`.
- Khatam motif is deliberate lightweight SVG — do not reintroduce WebGL/Three.js.
- WhatsApp links need digits-only numbers → use `whatsappLink()` from `config/contact.ts`.
- ESLint: `@typescript-eslint/*` rules are NOT loaded — never add
  `eslint-disable @typescript-eslint/...` comments (the comment itself fails lint).
  `react/no-unescaped-entities` is enforced — escape apostrophes in JSX.
- Windows: file moves can hit transient "Permission denied" locks — retry with `Move-Item`.
- Lead flow degrades gracefully with no env vars (logs to console). Lead notifications
  go to alnahdaacademy99@gmail.com.
- SEO: `lib/seo.ts` buildMetadata + `lib/schema.ts` JSON-LD; sitemap/robots driven by
  `siteConfig.url`.
- Search `TODO(owner)` for pre-launch placeholders (real teachers, testimonials, legal review).

## Keep this file updated

When adding a feature or changing architecture, update this file (and README's CMS
section if setup steps change) in the same commit.
