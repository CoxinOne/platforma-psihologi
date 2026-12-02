-- =============================================================================
-- 0035 — Specializare „Psihoterapie de familie” și atribuirea specialiștilor
-- =============================================================================
set search_path = public, extensions;

insert into public.specialties (slug, name, description, sort_order, is_active)
values (
  'psihoterapie-de-familie',
  'Psihoterapie de familie',
  'Terapie pentru familie, cuplu și relații părinte-copil, cu obiective clarificate împreună cu specialiștii.',
  3,
  true
)
on conflict (slug) do nothing;

insert into public.psychologist_specialties (psychologist_id, specialty_id)
select pp.user_id, s.id
from public.psychologist_profiles pp
cross join public.specialties s
where s.slug = 'psihoterapie-de-familie'
  and pp.status = 'approved'
  and pp.slug in (
    'diana-ocu-catanea',
    'raduca-delia-mihaela',
    'lazar-alexandru',
    'nila-cristina',
    'nitulescu-marieta',
    'tanase-marinela'
  )
on conflict do nothing;
