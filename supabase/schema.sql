create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.apps (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  app_type text not null check (app_type in ('mobile', 'web')),
  description text not null,
  long_description text,
  tech_stack text[] not null default '{}',
  preview_image_url text,
  web_url text,
  apk_path text,
  version text,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_visits (
  id bigserial primary key,
  app_id uuid not null references public.apps(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.app_downloads (
  id bigserial primary key,
  app_id uuid not null references public.apps(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create or replace view public.app_stats as
select
  a.id as app_id,
  coalesce(v.total_visits, 0)::int as total_visits,
  coalesce(d.total_downloads, 0)::int as total_downloads
from public.apps a
left join (
  select app_id, count(*) as total_visits
  from public.app_visits
  group by app_id
) v on v.app_id = a.id
left join (
  select app_id, count(*) as total_downloads
  from public.app_downloads
  group by app_id
) d on d.app_id = a.id;

alter table public.profiles enable row level security;
alter table public.apps enable row level security;
alter table public.app_visits enable row level security;
alter table public.app_downloads enable row level security;

drop policy if exists "Public can read published apps" on public.apps;
create policy "Public can read published apps"
  on public.apps
  for select
  using (is_published = true);

drop policy if exists "Admin full apps access" on public.apps;
create policy "Admin full apps access"
  on public.apps
  for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "Authenticated can insert visits" on public.app_visits;
create policy "Authenticated can insert visits"
  on public.app_visits
  for insert
  with check (auth.uid() is not null);

drop policy if exists "Authenticated can insert downloads" on public.app_downloads;
create policy "Authenticated can insert downloads"
  on public.app_downloads
  for insert
  with check (auth.uid() is not null);

drop policy if exists "Admins read analytics" on public.app_visits;
create policy "Admins read analytics"
  on public.app_visits
  for select
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "Admins read download analytics" on public.app_downloads;
create policy "Admins read download analytics"
  on public.app_downloads
  for select
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

insert into storage.buckets (id, name, public)
values ('apks', 'apks', false)
on conflict (id) do nothing;

drop policy if exists "Admins manage apks" on storage.objects;
create policy "Admins manage apks"
  on storage.objects
  for all
  using (bucket_id = 'apks' and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (bucket_id = 'apks' and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role)
  values (new.id, 'user')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
