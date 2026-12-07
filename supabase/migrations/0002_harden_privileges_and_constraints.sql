-- Security Hardening Migration: Least-Privilege Grants & Column Length Bounds
-- 1. Cabut seluruh hak akses dari role anon dan public (mencegah TRUNCATE / akses tak perlu)
revoke all on table public.user_progress from anon, public;
revoke all on table public.bug_reports from anon, public;
revoke all on sequence public.bug_reports_id_seq from anon, public;

-- 2. Cabut privilege berbahaya dari authenticated (TRUNCATE bypasses RLS di Postgres!)
revoke truncate, trigger, references, delete on table public.user_progress from authenticated;
revoke truncate, trigger, references on table public.bug_reports from authenticated;

-- 3. Tambahkan batas panjang teks & array untuk mencegah storage exhaustion di Free Tier
alter table public.user_progress
  add constraint chk_user_progress_display_name_len check (display_name is null or char_length(display_name) <= 80),
  add constraint chk_user_progress_equipped_title_len check (char_length(equipped_title) <= 64),
  add constraint chk_user_progress_unlocked_titles_len check (coalesce(array_length(unlocked_titles, 1), 0) <= 50),
  add constraint chk_user_progress_unlocked_cheatsheets_len check (coalesce(array_length(unlocked_cheatsheets, 1), 0) <= 50),
  add constraint chk_user_progress_completed_lessons_len check (coalesce(array_length(completed_lessons, 1), 0) <= 100),
  add constraint chk_user_progress_completed_bva_len check (coalesce(array_length(completed_bva_labs, 1), 0) <= 100),
  add constraint chk_user_progress_found_bugs_len check (coalesce(array_length(found_bugs, 1), 0) <= 200),
  add constraint chk_user_progress_completed_auto_len check (coalesce(array_length(completed_automation, 1), 0) <= 100),
  add constraint chk_user_progress_completed_api_len check (coalesce(array_length(completed_api_missions, 1), 0) <= 100);

alter table public.bug_reports
  add constraint chk_bug_reports_case_slug_len check (char_length(case_slug) between 1 and 80),
  add constraint chk_bug_reports_bug_id_len check (char_length(bug_id) between 1 and 80),
  add constraint chk_bug_reports_title_len check (char_length(title) between 1 and 200),
  add constraint chk_bug_reports_area_len check (char_length(area) between 1 and 80),
  add constraint chk_bug_reports_severity_valid check (severity in ('Critical', 'Major', 'Minor')),
  add constraint chk_bug_reports_priority_valid check (priority in ('High', 'Medium', 'Low')),
  add constraint chk_bug_reports_steps_len check (char_length(steps_and_notes) <= 2000);
