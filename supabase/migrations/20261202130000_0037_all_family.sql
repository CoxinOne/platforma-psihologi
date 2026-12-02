-- =============================================================================
-- 0037 — Toți psihologii aprobați sunt incluși în aria „Psihoterapie de familie”
-- Aria indică domeniul de lucru; formarea specifică rămâne afișată pe profil.
-- =============================================================================
set search_path = public, extensions;

insert into public.psychologist_specialties (psychologist_id, specialty_id)
select pp.user_id, s.id
from public.psychologist_profiles pp
cross join public.specialties s
where s.slug = 'psihoterapie-de-familie'
  and pp.status = 'approved'
on conflict do nothing;
