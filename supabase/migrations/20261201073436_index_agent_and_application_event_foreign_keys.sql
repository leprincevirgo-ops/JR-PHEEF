-- Cover foreign keys identified by the Supabase database linter.
-- These indexes support joins and parent-row updates/deletes without changing data.
create index if not exists jr_agent_runs_owner_auth_id_idx
  on public.jr_agent_runs (owner_auth_id);

create index if not exists jr_agents_owner_auth_id_idx
  on public.jr_agents (owner_auth_id);

create index if not exists jr_ecosystem_application_events_actor_member_id_idx
  on public.jr_ecosystem_application_events (actor_member_id);
