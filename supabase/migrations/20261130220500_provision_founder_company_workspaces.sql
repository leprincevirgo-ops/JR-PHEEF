with founder as (
 select id from public.members where role='founder' and jp_number='JP-01' and status='active' limit 1
), specs(slug,name,sector,description) as (
 values
 ('dgbo','Diamond Global Business Operators','parent_company','Parent company governance, venture development and group operations.'),
 ('jr-pheef','JR PHEEF','technology','Connected ecosystem platform and product operations.'),
 ('family','FAMILY','financial_wellbeing','Financial education, family wellbeing and provider-coordinated services.'),
 ('jr-move','JR MOVE','transport','Mobility, transport and logistics operations.'),
 ('jr-link','JR LINK','communications','Communication and collaboration services.')
)
insert into public.jr_business_workspaces
(owner_member_id,venture_slug,business_name,sector,description,status,plan_tier,base_currency,timezone,primary_language,operating_countries,workspace_config)
select f.id,s.slug,s.name,s.sector,s.description,'setup','free','KES','Africa/Nairobi','en',array['KE']::text[],
jsonb_build_object('template','company-office-v1','source','founder-provisioned','capabilities',jsonb_build_array('people','departments','tasks','documents','suppliers','customers','inventory','sales','expenses','audit'),'financial_transactions_enabled',false)
from founder f cross join specs s
where not exists(select 1 from public.jr_business_workspaces w where w.venture_slug=s.slug);

insert into public.jr_business_workspace_members (business_id,member_id,role_key,permissions,status)
select w.id,w.owner_member_id,'owner','["business:manage","people:manage","departments:manage","purchasing:manage","inventory:manage","sales:create","finance:view","tasks:manage","documents:manage","approvals:manage","integrations:manage","data:export"]'::jsonb,'active'
from public.jr_business_workspaces w
where w.venture_slug in ('dgbo','jr-pheef','family','jr-move','jr-link')
and not exists(select 1 from public.jr_business_workspace_members m where m.business_id=w.id and m.member_id=w.owner_member_id);

insert into public.jr_business_workspace_members (business_id,member_id,role_key,permissions,status)
select w.id,w.owner_member_id,'owner','["business:manage","people:manage","departments:manage","purchasing:manage","inventory:manage","sales:create","finance:view","tasks:manage","documents:manage","approvals:manage","integrations:manage","data:export"]'::jsonb,'active'
from public.jr_business_workspaces w
where w.venture_slug in ('education','future','real-estate','supermarket','transport-delivery')
and not exists(select 1 from public.jr_business_workspace_members m where m.business_id=w.id and m.member_id=w.owner_member_id);
