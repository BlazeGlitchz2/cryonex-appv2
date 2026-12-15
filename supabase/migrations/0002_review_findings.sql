-- Keep deployed databases aligned with the expanded app catalog and private data rules.

do $$
declare
  subjects text := '''english_0500'', ''math_0580'', ''combined_0653'', ''ict_0417'', ''biology_0610'', ''physics_0625'', ''chemistry_0620'', ''business_0450'', ''french_0520'', ''urdu_0539'', ''arabic_sa'', ''asl_ar''';
  target text;
begin
  foreach target in array array['exam_windows', 'study_objectives', 'mistake_ledger', 'sync_submissions'] loop
    execute format('alter table public.%I drop constraint if exists %I', target, target || '_subject_code_check');
    execute format('alter table public.%I add constraint %I check (subject_code in (%s))', target, target || '_subject_code_check', subjects);
  end loop;
end $$;

alter table public.student_profiles alter column guardian_consent_status set default 'pending';
update public.student_profiles
set guardian_consent_status = 'pending', guardian_consented_at = null, onboarded = false
where is_under_18;

drop policy if exists "student_profiles_owner_all" on public.student_profiles;
drop policy if exists "student_profiles_owner_read" on public.student_profiles;
drop policy if exists "student_profiles_owner_insert" on public.student_profiles;
drop policy if exists "student_profiles_owner_update" on public.student_profiles;
drop policy if exists "student_profiles_owner_delete" on public.student_profiles;
create policy "student_profiles_owner_read" on public.student_profiles
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "student_profiles_owner_insert" on public.student_profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "student_profiles_owner_update" on public.student_profiles
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "student_profiles_owner_delete" on public.student_profiles
  for delete to authenticated using ((select auth.uid()) = user_id);
revoke insert, update on public.student_profiles from authenticated;
grant insert (user_id, name, campus_id, grade, track, section, active_subjects, is_under_18, guardian_email)
  on public.student_profiles to authenticated;
grant update (name, campus_id, grade, track, section, active_subjects, is_under_18, guardian_email)
  on public.student_profiles to authenticated;

revoke select on public.question_variants from anon, authenticated;
grant select (id, objective_id, difficulty, marks, command_word, prompt_md, diagram_svg)
  on public.question_variants to anon, authenticated;
drop policy if exists "question_variants_public_read" on public.question_variants;
drop policy if exists "question_variants_prompt_read" on public.question_variants;
create policy "question_variants_prompt_read" on public.question_variants
  for select to anon, authenticated using (true);
