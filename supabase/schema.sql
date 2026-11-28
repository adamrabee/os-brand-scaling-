-- UPSCALE Agency OS — Supabase schema
-- Project: upscale-os (eu-central-1)
-- Single-admin internal system: the first account that signs up becomes admin; any later sign-up stays "pending" with no data access.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text,
  role text not null default 'pending' check (role in ('admin','pending')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id,email,full_name,role)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name',
          case when exists(select 1 from public.profiles where role='admin') then 'pending' else 'admin' end);
  return new;
end $$;
revoke all on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  contact_name text, brand text not null default '', niche text,
  status text not null default 'lead',
  start_date date, end_date date, retainer numeric, ad_budget numeric, pct numeric,
  website text, shopify text, instagram text, tiktok text, facebook_ads text, phone text, email text,
  target_audience text, products text, competitors text, notes text,
  lead_source text, lead_value numeric, next_followup date,
  research jsonb not null default '{}'::jsonb,
  onboarding_created boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.contracts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  start_date date, end_date date, value numeric, status text default 'active', file_path text, notes text,
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  month text, due_date date, paid_date date, amount numeric, status text not null default 'pending', note text,
  created_at timestamptz not null default now()
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  date date, category text default 'software', name text, amount numeric, recurring boolean not null default false, note text,
  created_at timestamptz not null default now()
);

create table public.cycles (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  month text not null,
  items jsonb not null default '[]'::jsonb,
  goals text, testing_plan text, review text,
  created_at timestamptz not null default now(),
  unique(client_id, month)
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  title text not null default '', priority text not null default 'medium', due date,
  status text not null default 'todo', notes text, links text,
  recurring text not null default 'none', source text,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  name text not null default '', platform text default 'Meta', objective text default 'Sales', month text,
  active boolean not null default true,
  spend numeric default 0, results numeric default 0, revenue numeric default 0, ctr numeric,
  created_at timestamptz not null default now()
);

create table public.creatives (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  kind text not null default 'creative',
  name text not null default '', product text, type text, hook text, angle text, url text, file_path text,
  status text default 'testing', tested_at date,
  spend numeric, revenue numeric, ctr numeric, cpa numeric, notes text,
  created_at timestamptz not null default now()
);

create table public.metrics (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients(id) on delete cascade,
  month text not null,
  revenue numeric, ad_spend numeric, orders numeric, sessions numeric, new_customers numeric, returning_customers numeric, cogs numeric, goal numeric, milestone text,
  created_at timestamptz not null default now(),
  unique(client_id, month)
);

create table public.meetings (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  title text not null default '', date date, time text, link text, notes text,
  created_at timestamptz not null default now()
);

create table public.files (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  name text not null default '', kind text default 'other', path text, url text, size bigint,
  created_at timestamptz not null default now()
);

create table public.time_entries (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  date date, minutes numeric, note text,
  created_at timestamptz not null default now()
);

create table public.activity (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete set null,
  action text, entity text, detail text,
  created_at timestamptz not null default now()
);

create table public.settings (
  key text primary key, value jsonb, updated_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['clients','contracts','payments','expenses','cycles','tasks','campaigns','creatives','metrics','meetings','files','time_entries','activity','settings'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

alter table public.profiles enable row level security;
create policy own_read on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy admin_update on public.profiles for update to authenticated using (public.is_admin()) with check (public.is_admin());

create index on public.contracts(client_id); create index on public.payments(client_id); create index on public.cycles(client_id);
create index on public.tasks(client_id); create index on public.campaigns(client_id); create index on public.creatives(client_id);
create index on public.metrics(client_id); create index on public.meetings(client_id); create index on public.files(client_id);
create index on public.time_entries(client_id); create index on public.activity(client_id); create index on public.activity(created_at desc);

-- Private storage bucket for files, contracts and creatives
insert into storage.buckets (id, name, public, file_size_limit) values ('files','files', false, 52428800) on conflict (id) do nothing;
create policy files_admin on storage.objects for all to authenticated using (bucket_id='files' and public.is_admin()) with check (bucket_id='files' and public.is_admin());

-- ===== v2: outreach pipeline, free trial, 15% share, content calendar =====
alter table public.clients
  add column if not exists baseline numeric,
  add column if not exists trial_start date,
  add column if not exists trial_end date,
  add column if not exists trial_goal text,
  add column if not exists trial_sales numeric,
  add column if not exists trial_result text,
  add column if not exists last_contact date,
  add column if not exists gift_guide_at date,
  add column if not exists gift_photoshoot_at date,
  add column if not exists lost_reason text;

alter table public.payments add column if not exists kind text not null default 'retainer';

create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  title text not null default '', category text default 'dm', body text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.outreach (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete cascade,
  date date not null default current_date,
  kind text not null default 'dm',
  template_id uuid references public.templates(id) on delete set null,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.content (
  id uuid primary key default gen_random_uuid(),
  idea text not null default '', status text not null default 'idea',
  platform text, format text, content_type text, hook text, caption text,
  publish_date date, url text, views numeric, notes text,
  created_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['templates','outreach','content'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;
create index if not exists outreach_client_idx on public.outreach(client_id);
create index if not exists outreach_date_idx on public.outreach(date);
