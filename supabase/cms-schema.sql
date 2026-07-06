-- ─────────────────────────────────────────────────────────────────────────────
-- Alnahda Academy — CMS schema (run AFTER supabase/schema.sql).
-- Paste this whole file into the Supabase SQL editor and run it once.
-- Creates content tables mirroring /src/data/*.ts, extends leads with a status
-- pipeline, and sets up the public "media" storage bucket.
-- Safe to re-run: everything is IF NOT EXISTS / idempotent.
-- ─────────────────────────────────────────────────────────────────────────────

-- ── Courses ──────────────────────────────────────────────────────────────────
create table if not exists public.courses (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  name             text not null,
  short_name       text not null,
  category         text not null check (category in ('Quran','Arabic','Islamic Studies','Programs')),
  level            text not null,
  duration         text not null,
  price_plan_id    text not null check (price_plan_id in ('starter','standard','plus','intensive','hifz')),
  tagline          text not null,
  seo_title        text not null,
  meta_description text not null,
  keywords         text[] not null default '{}',
  image            text not null default '',
  image_alt        text not null default '',
  overview         text[] not null default '{}',
  who_for          text[] not null default '{}',
  benefits         text[] not null default '{}',
  outcomes         text[] not null default '{}',
  faqs             jsonb  not null default '[]',   -- [{ "q": "...", "a": "..." }]
  related          text[] not null default '{}',   -- course slugs
  featured         boolean not null default false,
  status           text not null default 'published' check (status in ('draft','published')),
  sort_order       integer not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- ── Teachers ─────────────────────────────────────────────────────────────────
create table if not exists public.teachers (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  name             text not null,
  gender           text not null check (gender in ('male','female')),
  title            text not null,
  country          text not null,
  languages        text[] not null default '{}',
  specialties      text[] not null default '{}',
  credentials      text[] not null default '{}',
  experience_years integer not null default 0,
  bio              text not null default '',
  image            text not null default '',
  featured         boolean not null default false,
  status           text not null default 'published' check (status in ('draft','published')),
  sort_order       integer not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- ── Blog categories ──────────────────────────────────────────────────────────
create table if not exists public.blog_categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  description text not null default '',
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

-- ── Blog posts ───────────────────────────────────────────────────────────────
create table if not exists public.blog_posts (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  title            text not null,
  category_slug    text not null,
  excerpt          text not null default '',
  seo_title        text not null default '',
  meta_description text not null default '',
  keywords         text[] not null default '{}',
  image            text not null default '',
  image_alt        text not null default '',
  author           text not null default '',
  date_published   date not null default current_date,
  reading_minutes  integer not null default 5,
  related_courses  text[] not null default '{}',  -- course slugs
  content          jsonb  not null default '[]',  -- [{ "h2": ".." } | { "p": ".." } | { "ul": [".."] }]
  status           text not null default 'published' check (status in ('draft','published')),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index if not exists blog_posts_category_idx on public.blog_posts (category_slug);
create index if not exists blog_posts_date_idx on public.blog_posts (date_published desc);

-- ── Testimonials ─────────────────────────────────────────────────────────────
create table if not exists public.testimonials (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  role       text not null default '',
  location   text not null default '',
  rating     integer not null default 5 check (rating between 1 and 5),
  body       text not null,
  course     text,
  status     text not null default 'published' check (status in ('draft','published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Leads: status pipeline + notes ───────────────────────────────────────────
alter table public.leads add column if not exists status text not null default 'new';
alter table public.leads add column if not exists notes  text not null default '';
do $$ begin
  alter table public.leads add constraint leads_status_check
    check (status in ('new','contacted','trial_booked','enrolled','closed'));
exception when duplicate_object then null; end $$;

-- ── Row Level Security ───────────────────────────────────────────────────────
-- Writes always go through the server with the service-role key (bypasses RLS).
-- Public (anon) may read published content only. Leads stay fully locked.
alter table public.courses         enable row level security;
alter table public.teachers        enable row level security;
alter table public.blog_categories enable row level security;
alter table public.blog_posts      enable row level security;
alter table public.testimonials    enable row level security;

drop policy if exists "public read published courses" on public.courses;
create policy "public read published courses" on public.courses
  for select using (status = 'published');

drop policy if exists "public read published teachers" on public.teachers;
create policy "public read published teachers" on public.teachers
  for select using (status = 'published');

drop policy if exists "public read blog categories" on public.blog_categories;
create policy "public read blog categories" on public.blog_categories
  for select using (true);

drop policy if exists "public read published blog posts" on public.blog_posts;
create policy "public read published blog posts" on public.blog_posts
  for select using (status = 'published');

drop policy if exists "public read published testimonials" on public.testimonials;
create policy "public read published testimonials" on public.testimonials
  for select using (status = 'published');

-- ── Storage: public "media" bucket for uploaded images ───────────────────────
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "public read media" on storage.objects;
create policy "public read media" on storage.objects
  for select using (bucket_id = 'media');

-- ── updated_at maintenance ───────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

do $$ declare t text;
begin
  foreach t in array array['courses','teachers','blog_posts','testimonials'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I
                    for each row execute function public.set_updated_at()', t);
  end loop;
end $$;
