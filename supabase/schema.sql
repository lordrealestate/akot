-- Lord Real Estate: broker portal database
-- Paste this whole file into Supabase > SQL Editor > New query, then press Run.
-- It creates the tables, the security rules and the photo storage bucket.
-- It is safe to run on a new, empty project.

-- =========================================================
-- 1. Broker and admin profiles (one row per signed-up user)
-- =========================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text not null default '',
  phone text not null default '',
  agency text not null default '',
  rera_no text not null default '',
  cities text[] not null default '{}',
  areas text not null default '',
  experience text not null default '',
  photo_path text not null default '',
  doc_path text not null default '',
  doc_name text not null default '',
  role text not null default 'broker' check (role in ('broker', 'admin')),
  status text not null default 'pending' check (status in ('pending', 'active', 'suspended')),
  created_at timestamptz not null default now()
);

-- helpers used by the security rules
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin' and status = 'active');
$$;

create or replace function public.is_active_broker() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and status = 'active');
$$;

-- create a profile automatically when someone registers
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone, agency, rera_no, cities, areas, experience)
  values (
    new.id, new.email,
    left(coalesce(new.raw_user_meta_data->>'full_name', ''), 80),
    left(coalesce(new.raw_user_meta_data->>'phone', ''), 20),
    left(coalesce(new.raw_user_meta_data->>'agency', ''), 100),
    left(coalesce(new.raw_user_meta_data->>'rera_no', ''), 30),
    coalesce(array(select jsonb_array_elements_text(
      case when jsonb_typeof(new.raw_user_meta_data->'cities') = 'array' then new.raw_user_meta_data->'cities' else '[]'::jsonb end)), '{}'),
    left(coalesce(new.raw_user_meta_data->>'areas', ''), 200),
    left(coalesce(new.raw_user_meta_data->>'experience', ''), 40)
  );
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- brokers can edit their name, phone and agency, but never their own role or status
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    new.role := old.role;
    new.status := old.status;
    new.email := old.email;
  end if;
  return new;
end; $$;

drop trigger if exists protect_profile on public.profiles;
create trigger protect_profile before update on public.profiles
  for each row execute function public.protect_profile();

alter table public.profiles enable row level security;

drop policy if exists "read own profile, admins read all" on public.profiles;
create policy "read own profile, admins read all" on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_admin());

drop policy if exists "update own profile, admins update all" on public.profiles;
create policy "update own profile, admins update all" on public.profiles
  for update to authenticated using (id = auth.uid() or public.is_admin());

-- =========================================================
-- 2. Listings
-- =========================================================
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  broker_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  broker_name text,
  broker_agency text,
  title text not null check (char_length(title) between 5 and 120),
  intent text not null check (intent in ('buy', 'rent')),
  type text not null check (type in ('apartment', 'villa', 'penthouse', 'rowhouse', 'plot', 'farmland', 'office', 'retail', 'warehouse')),
  city text not null,
  locality text not null,
  price numeric not null check (price > 0),
  area numeric,
  acres numeric,
  beds int not null default 0,
  baths int not null default 0,
  status text not null default 'ready' check (status in ('ready', 'construction')),
  furnishing text not null default 'unfurnished',
  description text not null default '',
  amenities text[] not null default '{}',
  farm jsonb,
  images text[] not null default '{}',
  review_status text not null default 'pending' check (review_status in ('pending', 'approved', 'rejected')),
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  approved_at timestamptz
);
create index if not exists listings_review_status_idx on public.listings (review_status);
create index if not exists listings_broker_idx on public.listings (broker_id);

-- Every insert or edit by a broker goes back to "pending".
-- Only an admin can approve, reject or write the admin note.
create or replace function public.guard_listing() returns trigger
language plpgsql security definer set search_path = public as $$
declare p public.profiles;
begin
  new.updated_at := now();
  if auth.uid() is null then
    return new;                      -- run from the SQL editor or a server key
  end if;
  if public.is_admin() then
    if new.review_status = 'approved' and (tg_op = 'INSERT' or old.review_status <> 'approved') then
      new.approved_at := now();
    elsif new.review_status <> 'approved' then
      new.approved_at := null;
    end if;
    return new;
  end if;
  select * into p from public.profiles where id = auth.uid();
  if p.id is null or p.status <> 'active' then
    raise exception 'Your broker account is not active yet.';
  end if;
  new.broker_id := auth.uid();
  new.broker_name := p.full_name;
  new.broker_agency := p.agency;
  new.review_status := 'pending';
  new.admin_note := null;
  new.approved_at := null;
  if tg_op = 'UPDATE' then
    new.created_at := old.created_at;
  end if;
  return new;
end; $$;

drop trigger if exists guard_listing on public.listings;
create trigger guard_listing before insert or update on public.listings
  for each row execute function public.guard_listing();

alter table public.listings enable row level security;

-- anyone can see approved listings; brokers also see their own; admins see everything
drop policy if exists "read approved, own, or all for admins" on public.listings;
create policy "read approved, own, or all for admins" on public.listings
  for select using (review_status = 'approved' or broker_id = auth.uid() or public.is_admin());

drop policy if exists "active brokers add their own listings" on public.listings;
create policy "active brokers add their own listings" on public.listings
  for insert to authenticated with check (broker_id = auth.uid() and public.is_active_broker());

drop policy if exists "brokers edit own, admins edit all" on public.listings;
create policy "brokers edit own, admins edit all" on public.listings
  for update to authenticated using (broker_id = auth.uid() or public.is_admin());

drop policy if exists "brokers delete own, admins delete all" on public.listings;
create policy "brokers delete own, admins delete all" on public.listings
  for delete to authenticated using (broker_id = auth.uid() or public.is_admin());

grant select on public.listings to anon, authenticated;
grant insert, update, delete on public.listings to authenticated;
grant select, update on public.profiles to authenticated;

-- =========================================================
-- 3. Photo storage
-- =========================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('listing-images', 'listing-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "active brokers upload to their own folder" on storage.objects;
create policy "active brokers upload to their own folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text and public.is_active_broker());

drop policy if exists "brokers delete own photos, admins any" on storage.objects;
create policy "brokers delete own photos, admins any" on storage.objects
  for delete to authenticated
  using (bucket_id = 'listing-images' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- Agent photos and proof documents: PRIVATE. Only the agent and admins can open them.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('agent-documents', 'agent-documents', false, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do nothing;

drop policy if exists "agents upload their own documents" on storage.objects;
create policy "agents upload their own documents" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'agent-documents' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "agents replace their own documents" on storage.objects;
create policy "agents replace their own documents" on storage.objects
  for update to authenticated
  using (bucket_id = 'agent-documents' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "agents and admins read documents" on storage.objects;
create policy "agents and admins read documents" on storage.objects
  for select to authenticated
  using (bucket_id = 'agent-documents' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

drop policy if exists "admins delete documents" on storage.objects;
create policy "admins delete documents" on storage.objects
  for delete to authenticated
  using (bucket_id = 'agent-documents' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- =========================================================
-- 4. Make yourself the admin (run separately, AFTER you register on broker.html)
-- =========================================================
-- update public.profiles set role = 'admin', status = 'active' where email = 'your-email@example.com';
