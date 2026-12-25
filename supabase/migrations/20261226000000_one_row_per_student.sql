-- Students now prove their email address instead of their mobile number, and each has one row.
-- Safe to run more than once. Run after 20261225000000_enquiries.sql.
alter table public.enquiries drop column if exists firebase_uid;
alter table public.enquiries alter column email set not null;
alter table public.enquiries add column if not exists updated_at timestamptz not null default now();
alter table public.enquiries add column if not exists syllabi text[] not null default '{}';  -- courses whose PDF they downloaded
create unique index if not exists enquiries_email on public.enquiries (email);

-- Notes a downloaded syllabus on the student's row, once per course.
create or replace function public.add_syllabus(p_email text, p_course text)
returns void language sql set search_path = '' as $$
  update public.enquiries set syllabi = array_append(syllabi, p_course), updated_at = now()
  where email = p_email and not (p_course = any(syllabi));
$$;
revoke execute on function public.add_syllabus(text, text) from public, anon, authenticated;
grant execute on function public.add_syllabus(text, text) to service_role;
