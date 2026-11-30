insert into public.ventures (slug,name,kind,status,regulated,description,parent_venture_slug,legal_entity_status,operating_structure)
select b.slug,b.name,'venture','planned',false,'DGBO portfolio operating workspace. Legal entity status remains unconfirmed.', 'dgbo','planned','division'
from public.dgbo_businesses b
on conflict (slug) do nothing;
