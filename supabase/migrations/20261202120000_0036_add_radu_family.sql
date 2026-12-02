-- =============================================================================
-- 0036 — Include Radu Ion Adrian la Psihoterapie de familie
-- =============================================================================
set search_path = public, extensions;

insert into public.psychologist_specialties (psychologist_id, specialty_id)
select pp.user_id, s.id
from public.psychologist_profiles pp
cross join public.specialties s
where s.slug = 'psihoterapie-de-familie'
  and pp.slug = 'radu-ion-adrian'
  and pp.status = 'approved'
on conflict do nothing;
