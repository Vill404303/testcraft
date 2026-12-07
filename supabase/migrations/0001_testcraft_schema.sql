-- TestCraft Database Schema (PostgreSQL / Supabase)
-- Mengikuti Supabase & Postgres Best Practices:
-- 1. RLS wajib aktif di semua tabel public
-- 2. Menggunakan `TO authenticated` + `(select auth.uid()) = user_id`
-- 3. Policy UPDATE memiliki USING dan WITH CHECK
-- 4. Tidak menggunakan SECURITY DEFINER yang tidak perlu

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  xp integer not null default 0 check (xp >= 0),
  coins integer not null default 0 check (coins >= 0),
  equipped_title text not null default 'apprentice_tester',
  unlocked_titles text[] not null default array['apprentice_tester']::text[],
  unlocked_cheatsheets text[] not null default array[]::text[],
  completed_lessons text[] not null default array[]::text[],
  completed_bva_labs text[] not null default array[]::text[],
  found_bugs text[] not null default array[]::text[],
  completed_automation text[] not null default array[]::text[],
  completed_api_missions text[] not null default array[]::text[],
  trial_quest_done boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bug_reports (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  case_slug text not null,
  bug_id text not null,
  title text not null,
  area text not null,
  severity text not null,
  priority text not null,
  steps_and_notes text not null,
  triage_score integer not null default 0 check (triage_score between 0 and 100),
  created_at timestamptz not null default now(),
  unique (user_id, case_slug, bug_id)
);

-- Index untuk query berdasarkan user_id
create index if not exists idx_bug_reports_user_id on public.bug_reports (user_id);

-- Aktifkan Row Level Security (RLS)
alter table public.user_progress enable row level security;
alter table public.bug_reports enable row level security;

-- Grant akses eksplisit untuk role authenticated pada schema public
grant select, insert, update on public.user_progress to authenticated;
grant select, insert, update, delete on public.bug_reports to authenticated;
grant usage, select on sequence public.bug_reports_id_seq to authenticated;

-- RLS Policies: user_progress
create policy "Users can view own progress"
  on public.user_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own progress"
  on public.user_progress
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own progress"
  on public.user_progress
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- RLS Policies: bug_reports
create policy "Users can view own bug reports"
  on public.bug_reports
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own bug reports"
  on public.bug_reports
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own bug reports"
  on public.bug_reports
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own bug reports"
  on public.bug_reports
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
