alter table public.jr_business_workspaces
  add column if not exists venture_slug text references public.ventures(slug) on update cascade on delete restrict;

create unique index if not exists jr_business_workspaces_venture_slug_uidx
  on public.jr_business_workspaces (venture_slug)
  where venture_slug is not null;

insert into public.ventures
 (slug,name,kind,status,regulated,description,parent_venture_slug,legal_entity_status,operating_structure)
values
 ('jr-move','JR MOVE','venture','planned',false,'Mobility, transport and logistics operating environment.','dgbo','planned','subsidiary'),
 ('jr-link','JR LINK','venture','planned',false,'Communication and collaboration operating environment.','dgbo','planned','subsidiary')
on conflict (slug) do nothing;
