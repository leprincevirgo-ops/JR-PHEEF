insert into public.jr_business_workspaces
(owner_member_id,venture_slug,business_name,sector,description,status,plan_tier,base_currency,timezone,primary_language,operating_countries,workspace_config)
select m.id,v.slug,v.name,b.sector,coalesce(b.notes,'DGBO portfolio venture operating workspace.'),'setup','free','KES','Africa/Nairobi','en',array['KE']::text[],
jsonb_build_object('template',case when v.slug='supermarket' then 'retail-v1' when v.slug='education' then 'education-institution-v1' when v.slug='transport-delivery' then 'transport-logistics-v1' when v.slug='real-estate' then 'property-operations-v1' else 'venture-studio-v1' end,'source','dgbo-portfolio','financial_transactions_enabled',false)
from public.ventures v join public.dgbo_businesses b on b.slug=v.slug cross join public.members m
where m.role='founder' and m.jp_number='JP-01' and m.status='active'
and not exists(select 1 from public.jr_business_workspaces w where w.venture_slug=v.slug);

insert into public.jr_business_workspace_members (business_id,member_id,role_key,permissions,status)
select w.id,w.owner_member_id,'owner','["business:manage","people:manage","departments:manage","purchasing:manage","inventory:manage","sales:create","finance:view","tasks:manage","documents:manage","approvals:manage","integrations:manage","data:export"]'::jsonb,'active'
from public.jr_business_workspaces w
where w.venture_slug in ('education','future','real-estate','supermarket','transport-delivery')
and not exists(select 1 from public.jr_business_workspace_members m where m.business_id=w.id and m.member_id=w.owner_member_id);

update public.jr_business_workspaces
set workspace_config = coalesce(workspace_config,'{}'::jsonb) || jsonb_build_object(
 'template', case venture_slug
  when 'dgbo' then 'parent-company-v1'
  when 'jr-pheef' then 'technology-platform-v1'
  when 'family' then 'financial-wellbeing-v1'
  when 'jr-move' then 'transport-logistics-v1'
  when 'jr-link' then 'communications-v1'
  when 'supermarket' then 'retail-v1'
  when 'education' then 'education-institution-v1'
  when 'real-estate' then 'property-operations-v1'
  when 'transport-delivery' then 'transport-logistics-v1'
  when 'future' then 'venture-studio-v1'
  else 'general-business-v1' end,
 'financial_transactions_enabled', false
)
where venture_slug is not null;
