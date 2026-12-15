-- Cryonex v2 schema
-- Reference data (campuses, exam windows, objectives, variants) is publicly readable.
-- Every user-owned table is locked to auth.uid() = user_id by strict RLS.
-- Writes to reference data are service-role only (no insert/update/delete policies).

-- ---------------------------------------------------------------------------
-- Reference data
-- ---------------------------------------------------------------------------

create table if not exists public.campuses (
  id text primary key,
  name text not null,
  city text not null,
  country text not null,
  tracks text[] not null default '{}',
  sections_by_grade jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_windows (
  id text primary key,
  campus_id text not null references public.campuses (id) on delete cascade,
  grade text not null,
  subject_code text not null check (subject_code in ('english_0500', 'math_0580', 'combined_0653', 'ict_0417', 'biology_0610', 'physics_0625', 'chemistry_0620', 'business_0450', 'french_0520', 'urdu_0539', 'arabic_sa', 'asl_ar')),
  title text not null,
  exam_date timestamptz not null,
  is_active boolean not null default true,
  last_synced_label text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists exam_windows_campus_grade_idx on public.exam_windows (campus_id, grade);

create table if not exists public.study_objectives (
  id text primary key,
  exam_window_id text not null references public.exam_windows (id) on delete cascade,
  subject_code text not null check (subject_code in ('english_0500', 'math_0580', 'combined_0653', 'ict_0417', 'biology_0610', 'physics_0625', 'chemistry_0620', 'business_0450', 'french_0520', 'urdu_0539', 'arabic_sa', 'asl_ar')),
  syllabus_code text not null,
  unit_name text not null,
  title text not null,
  sniper_card jsonb not null,
  rubric_keywords text[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists study_objectives_exam_window_idx on public.study_objectives (exam_window_id);

create table if not exists public.question_variants (
  id text primary key,
  objective_id text not null references public.study_objectives (id) on delete cascade,
  difficulty text not null check (difficulty in ('core', 'extended', 'challenge')),
  marks integer not null check (marks > 0),
  command_word text not null check (command_word in ('CALCULATE', 'EXPLAIN', 'STATE', 'DESCRIBE', 'SHOW', 'WRITE')),
  prompt_md text not null,
  diagram_svg text,
  scalpel_hint text not null,
  rubric jsonb not null default '[]'::jsonb,
  model_answer text not null,
  created_at timestamptz not null default now()
);

create index if not exists question_variants_objective_idx on public.question_variants (objective_id);

-- Rubric and model answer are the mark scheme. The product gate forbids revealing
-- them before a real attempt, so anon/authenticated clients must never SELECT them.
-- The grader reads them with the service role.
revoke select (rubric, model_answer) on public.question_variants from anon, authenticated;

-- ---------------------------------------------------------------------------
-- User-owned tables
-- ---------------------------------------------------------------------------

create table if not exists public.student_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  name text not null,
  campus_id text references public.campuses (id),
  grade text,
  track text check (track in ('Cambridge IGCSE', 'Pearson Edexcel', 'Oxford AQA', 'American Common Core', 'Saudi NAFS')),
  section text,
  active_subjects text[] not null default '{}',
  -- PDPL minor consent: a guardian must consent before a minor completes onboarding.
  is_under_18 boolean not null default false,
  guardian_email text,
  guardian_consent_status text not null default 'pending'
    check (guardian_consent_status in ('not_required', 'pending', 'granted', 'revoked')),
  guardian_consented_at timestamptz,
  onboarded boolean not null default false,
  created_at timestamptz not null default now(),
  constraint minor_requires_guardian_consent
    check (not is_under_18 or guardian_consent_status <> 'not_required'),
  constraint guardian_consent_timestamp
    check (guardian_consent_status <> 'granted' or guardian_consented_at is not null)
);

create table if not exists public.user_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  objective_id text not null references public.study_objectives (id) on delete cascade,
  variant_id text not null references public.question_variants (id) on delete cascade,
  attempt_text text,
  has_handwriting_ink boolean not null default false,
  -- Path inside the private 'handwritten-attempts' bucket, always '<auth.uid()>/...'.
  photo_storage_path text,
  marks_awarded integer,
  max_marks integer,
  verdict text check (verdict in ('Exam-Ready', 'Almost Exam-Ready', 'Needs Redo')),
  rubric_ticks jsonb not null default '[]'::jsonb,
  primary_error_tag text,
  created_at timestamptz not null default now()
);

create index if not exists user_attempts_user_objective_idx on public.user_attempts (user_id, objective_id);

create table if not exists public.fsrs_cards (
  user_id uuid not null references auth.users (id) on delete cascade,
  objective_id text not null references public.study_objectives (id) on delete cascade,
  mastery_state text not null default 'untested'
    check (mastery_state in ('untested', 'shaky', 'leech', 'exam_ready')),
  last_awarded integer,
  last_total integer,
  due_at timestamptz not null default now(),
  stability double precision not null default 0,
  difficulty double precision not null default 0,
  elapsed_days integer not null default 0,
  scheduled_days integer not null default 0,
  reps integer not null default 0,
  lapses integer not null default 0,
  -- ts-fsrs State: New=0, Learning=1, Review=2, Relearning=3
  state smallint not null default 0 check (state between 0 and 3),
  last_review_at timestamptz,
  is_leech boolean not null default false,
  clamped_by_exam_date boolean not null default false,
  primary key (user_id, objective_id)
);

create table if not exists public.mistake_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  objective_id text not null references public.study_objectives (id) on delete cascade,
  subject_code text not null check (subject_code in ('english_0500', 'math_0580', 'combined_0653', 'ict_0417', 'biology_0610', 'physics_0625', 'chemistry_0620', 'business_0450', 'french_0520', 'urdu_0539', 'arabic_sa', 'asl_ar')),
  error_tag text not null check (error_tag in ('Unit Error', 'Wrong Formula', 'Missing Keyword', 'Misread Command Word', 'Algebra Slip')),
  what_went_wrong text not null,
  fix_rule text not null,
  lapses integer not null default 0,
  next_redo_at timestamptz,
  resolved_count integer not null default 0,
  status text not null default 'active' check (status in ('active', 'quarantined', 'resolved')),
  created_at timestamptz not null default now()
);

create index if not exists mistake_ledger_user_status_idx on public.mistake_ledger (user_id, status);

create table if not exists public.sync_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  campus_id text not null references public.campuses (id) on delete cascade,
  grade text not null,
  subject_code text not null check (subject_code in ('english_0500', 'math_0580', 'combined_0653', 'ict_0417', 'biology_0610', 'physics_0625', 'chemistry_0620', 'business_0450', 'french_0520', 'urdu_0539', 'arabic_sa', 'asl_ar')),
  raw_scope_text text not null,
  parsed_objectives jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now()
);

create index if not exists sync_submissions_campus_grade_idx on public.sync_submissions (campus_id, grade, subject_code);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.campuses enable row level security;
alter table public.exam_windows enable row level security;
alter table public.study_objectives enable row level security;
alter table public.question_variants enable row level security;

alter table public.student_profiles enable row level security;
alter table public.user_attempts enable row level security;
alter table public.fsrs_cards enable row level security;
alter table public.mistake_ledger enable row level security;
alter table public.sync_submissions enable row level security;

-- Public reference data: read-only for anon and authenticated.
create policy "campuses_public_read"
  on public.campuses for select
  to anon, authenticated
  using (true);

create policy "exam_windows_public_read"
  on public.exam_windows for select
  to anon, authenticated
  using (true);

create policy "study_objectives_public_read"
  on public.study_objectives for select
  to anon, authenticated
  using (true);

-- Keep mark schemes private. Learner clients may read only prompt fields.
revoke select on public.question_variants from anon, authenticated;
grant select (id, objective_id, difficulty, marks, command_word, prompt_md, diagram_svg)
  on public.question_variants to anon, authenticated;
create policy "question_variants_prompt_read"
  on public.question_variants for select
  to anon, authenticated
  using (true);

-- Strict owner-only policies. The (select auth.uid()) form is evaluated once per
-- statement instead of once per row. A null uid (anon) never matches.
create policy "student_profiles_owner_read"
  on public.student_profiles for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "student_profiles_owner_insert"
  on public.student_profiles for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "student_profiles_owner_update"
  on public.student_profiles for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "student_profiles_owner_delete"
  on public.student_profiles for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Client profiles cannot grant themselves guardian consent or finish onboarding.
revoke insert, update on public.student_profiles from authenticated;
grant insert (user_id, name, campus_id, grade, track, section, active_subjects, is_under_18, guardian_email)
  on public.student_profiles to authenticated;
grant update (name, campus_id, grade, track, section, active_subjects, is_under_18, guardian_email)
  on public.student_profiles to authenticated;

create policy "user_attempts_owner_all"
  on public.user_attempts for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "fsrs_cards_owner_all"
  on public.fsrs_cards for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "mistake_ledger_owner_all"
  on public.mistake_ledger for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "sync_submissions_owner_all"
  on public.sync_submissions for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------------
-- Private storage bucket for handwritten attempts
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'handwritten-attempts',
  'handwritten-attempts',
  false,
  10485760,
  array['image/png', 'image/jpeg', 'image/webp']
)
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Users may only touch objects whose path starts with '<auth.uid()>/'.
create policy "handwritten_attempts_owner_select"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'handwritten-attempts'
    and starts_with(name, (select auth.uid())::text || '/')
  );

create policy "handwritten_attempts_owner_insert"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'handwritten-attempts'
    and starts_with(name, (select auth.uid())::text || '/')
  );

create policy "handwritten_attempts_owner_update"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'handwritten-attempts'
    and starts_with(name, (select auth.uid())::text || '/')
  )
  with check (
    bucket_id = 'handwritten-attempts'
    and starts_with(name, (select auth.uid())::text || '/')
  );

create policy "handwritten_attempts_owner_delete"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'handwritten-attempts'
    and starts_with(name, (select auth.uid())::text || '/')
  );

-- ---------------------------------------------------------------------------
-- Seed: Al-Hussan International School, Jubail + Grade 9 Term 2 exam windows
-- Idempotent. Exam dates are Asia/Riyadh (UTC+03:00).
-- ---------------------------------------------------------------------------

insert into public.campuses (id, name, city, country, tracks, sections_by_grade)
values (
  'ahis_jubail',
  'Al-Hussan International School — Jubail',
  'Jubail',
  'Saudi Arabia',
  array['Cambridge IGCSE', 'Pearson Edexcel', 'Oxford AQA', 'American Common Core', 'Saudi NAFS'],
  '{"9": ["O", "Q", "P", "A"], "10": ["O", "Q", "P", "A"], "11": ["O", "Q", "P", "A"], "12": ["O", "Q", "P", "A"]}'::jsonb
)
on conflict (id) do nothing;

insert into public.exam_windows (id, campus_id, grade, subject_code, title, exam_date, is_active, last_synced_label)
values
  (
    'ew-jubail-g9-t2-phys-0625',
    'ahis_jubail',
    '9',
    'physics_0625',
    'Physics 0625 Term 2 Midterm',
    '2026-12-14T08:00:00+03:00',
    true,
    'Seeded for Grade 9 Term 2'
  ),
  (
    'ew-jubail-g9-t2-math-0580',
    'ahis_jubail',
    '9',
    'math_0580',
    'Math 0580 Term 2 Midterm',
    '2026-12-17T08:00:00+03:00',
    true,
    'Seeded for Grade 9 Term 2'
  ),
  (
    'ew-jubail-g9-t2-eng-0500',
    'ahis_jubail',
    '9',
    'english_0500',
    'English 0500 Paper 1',
    '2026-12-20T08:00:00+03:00',
    true,
    'Seeded for Grade 9 Term 2'
  )
on conflict (id) do nothing;
