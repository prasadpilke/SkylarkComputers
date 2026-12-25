-- Verified enquiries from the website forms. Only the server (service_role) may read or write them.
-- Safe to run more than once. Needs nothing from 20261223000000_rate_limits.sql.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  form_type text not null,          -- callback, registration, syllabus or demo
  name text not null,
  phone text not null,              -- +91XXXXXXXXXX, taken from the verified Firebase token
  email text,
  course text,
  batch_preference text,
  learning_mode text,
  message text,
  page_source text,
  firebase_uid text not null,
  slack_notified boolean not null default false,
  slack_error text
);

create index if not exists enquiries_created_at on public.enquiries (created_at desc);
create index if not exists enquiries_phone on public.enquiries (phone);
create index if not exists enquiries_form_type on public.enquiries (form_type);

-- No policies on purpose: with RLS on, anon and authenticated can see nothing.
alter table public.enquiries enable row level security;
revoke all on public.enquiries from public, anon, authenticated;
grant select, insert, update, delete on public.enquiries to service_role;
