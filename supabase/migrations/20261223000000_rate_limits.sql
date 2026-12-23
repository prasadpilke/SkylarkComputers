-- Short-lived counters that limit code sending and code guessing. Replaces Redis.
-- Only the server (service_role) may touch them. Safe to run more than once.
create table if not exists public.rate_limits (
  key text primary key,
  count integer not null,
  expires_at timestamptz not null
);
create index if not exists rate_limits_expires_at on public.rate_limits (expires_at);

alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from anon, authenticated;
grant select, insert, update, delete on public.rate_limits to service_role;

-- Adds one. An expired counter starts again; a live one keeps its first expiry.
create or replace function public.rate_incr(p_key text, p_ttl integer)
returns table (count integer, ttl integer)
language plpgsql set search_path = '' as $$
begin
  -- Occasional clean-up, so no scheduled job is needed.
  if random() < 0.01 then
    delete from public.rate_limits r where r.expires_at < now();
  end if;
  return query
  insert into public.rate_limits as r (key, count, expires_at)
  values (p_key, 1, now() + make_interval(secs => p_ttl))
  on conflict (key) do update set
    count = case when r.expires_at <= now() then 1 else r.count + 1 end,
    expires_at = case when r.expires_at <= now() then excluded.expires_at else r.expires_at end
  returning r.count, greatest(1, ceil(extract(epoch from r.expires_at - now()))::integer);
end $$;

create or replace function public.rate_decr(p_key text)
returns void language sql set search_path = '' as $$
  update public.rate_limits set count = count - 1 where key = p_key and expires_at > now();
$$;

-- True only for the first caller until the key expires.
create or replace function public.rate_claim(p_key text, p_ttl integer)
returns boolean language plpgsql set search_path = '' as $$
begin
  insert into public.rate_limits as r (key, count, expires_at)
  values (p_key, 1, now() + make_interval(secs => p_ttl))
  on conflict (key) do update set count = 1, expires_at = excluded.expires_at
    where r.expires_at <= now();
  return found;
end $$;

create or replace function public.rate_release(p_key text)
returns void language sql set search_path = '' as $$
  delete from public.rate_limits where key = p_key;
$$;

create or replace function public.rate_ttl(p_key text)
returns integer language sql set search_path = '' as $$
  select coalesce((select ceil(extract(epoch from expires_at - now()))::integer
    from public.rate_limits where key = p_key and expires_at > now()), 0);
$$;

revoke execute on function public.rate_incr(text, integer), public.rate_decr(text), public.rate_claim(text, integer), public.rate_release(text), public.rate_ttl(text) from public, anon, authenticated;
grant execute on function public.rate_incr(text, integer), public.rate_decr(text), public.rate_claim(text, integer), public.rate_release(text), public.rate_ttl(text) to service_role;
