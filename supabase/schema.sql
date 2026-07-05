-- Alnahda Academy — leads table (Supabase / Postgres).
-- Run this in the Supabase SQL editor, then set SUPABASE_URL and
-- SUPABASE_SERVICE_ROLE_KEY in your environment. See README.

create table if not exists public.leads (
  id          uuid primary key,
  name        text not null,
  email       text not null,
  phone       text not null,
  country     text not null,
  age_group   text not null,
  course      text not null,
  message     text,
  source      text not null default 'website',
  created_at  timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_email_idx on public.leads (email);

-- Row Level Security: writes happen only via the service-role key on the server,
-- so RLS stays enabled with no public policies (no client ever reads leads).
alter table public.leads enable row level security;
