-- Portfolio content schema for Supabase (PostgreSQL).
-- Run this once in Supabase Dashboard > SQL Editor, then run seed.sql.
-- Every table is readable by anyone (the public website) and writable
-- only from the Supabase dashboard / service role. There is no public write access.

create table if not exists public.profile (
  id              int primary key default 1 check (id = 1), -- single row
  name            text not null,
  role            text not null,
  status          text,
  email           text,
  location        text,
  company         text,
  studied         text,
  github          text,
  linkedin        text,
  headline_words  jsonb not null default '[]'::jsonb,  -- ["products,", "platforms,", ...]
  about           jsonb not null default '[]'::jsonb,  -- paragraphs
  updated_at      timestamptz not null default now()
);

create table if not exists public.deployments (
  id          bigint generated always as identity primary key,
  sort        int not null default 0,
  name        text not null,
  subtitle    text,
  stack       text,
  status      text,
  status_kind text not null default 'live' check (status_kind in ('live','internal','wip')),
  category    text not null default 'web' check (category in ('web','ai','rnd')),
  details     text,
  links       jsonb not null default '[]'::jsonb       -- [{ "label": "Demo", "url": "https://..." }]
);

create table if not exists public.experiences (
  id        bigint generated always as identity primary key,
  sort      int not null default 0,
  icon      text not null default 'brief' check (icon in ('brief','code','sign','scroll','board','flask')),
  type      text not null,          -- Professional, Internship, Practicum, Thesis, Teaching
  period    text not null,          -- "Sep 2026 – Present"
  title     text not null,
  org       text,
  location  text,
  summary   text,
  bullets   jsonb not null default '[]'::jsonb,
  links     jsonb not null default '[]'::jsonb
);

create table if not exists public.education (
  id          bigint generated always as identity primary key,
  sort        int not null default 0,
  degree      text not null,
  institution text,
  period      text
);

create table if not exists public.projects (
  id          bigint generated always as identity primary key,
  sort        int not null default 0,
  art         text check (art in ('health','board','school','cells','ev','water')), -- fallback illustration
  screenshot  text,                 -- "/healthflow.webp" (in /public) or a full https URL
  name        text not null,
  badge       text,                 -- "BSc Practicum", "BSc Thesis"
  kind        text,
  tags        jsonb not null default '[]'::jsonb,
  description text,
  links       jsonb not null default '[]'::jsonb
);

create table if not exists public.papers (
  id      bigint generated always as identity primary key,
  sort    int not null default 0,
  venue   text,
  title   text not null,
  summary text,
  pending boolean not null default false
);

create table if not exists public.skill_groups (
  id    bigint generated always as identity primary key,
  sort  int not null default 0,
  title text not null,
  items jsonb not null default '[]'::jsonb
);

-- Row Level Security: public read-only
do $$
declare t text;
begin
  foreach t in array array['profile','deployments','experiences','education','projects','papers','skill_groups']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "Public read" on public.%I', t);
    execute format('create policy "Public read" on public.%I for select to anon, authenticated using (true)', t);
    -- Expose the table to the Data API as read-only (needed when "auto grant" is off)
    execute format('grant select on public.%I to anon, authenticated', t);
  end loop;
end $$;
