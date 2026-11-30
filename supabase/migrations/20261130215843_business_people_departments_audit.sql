create table if not exists public.jr_business_departments (
 id uuid primary key default gen_random_uuid(),
 business_id uuid not null references public.jr_business_workspaces(id) on delete cascade,
 name text not null check (char_length(btrim(name)) between 2 and 100),
 department_code text,
 description text not null default '',
 status text not null default 'active' check (status in ('active','paused')),
 created_by uuid references public.members(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique (business_id, department_code)
);
create table if not exists public.jr_business_staff (
 id uuid primary key default gen_random_uuid(),
 business_id uuid not null references public.jr_business_workspaces(id) on delete cascade,
 member_id uuid references public.members(id) on delete set null,
 employee_number text not null,
 full_name text not null check (char_length(btrim(full_name)) between 2 and 160),
 email text,
 phone text,
 department_id uuid references public.jr_business_departments(id) on delete set null,
 job_title text not null default '',
 employment_type text not null default 'permanent' check (employment_type in ('permanent','contract','temporary','intern','consultant')),
 status text not null default 'pending_verification' check (status in ('pending_verification','active','suspended','exited')),
 start_date date,
 notes text not null default '',
 created_by uuid references public.members(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique (business_id, employee_number)
);
create table if not exists public.jr_business_audit_events (
 id uuid primary key default gen_random_uuid(),
 business_id uuid not null references public.jr_business_workspaces(id) on delete cascade,
 actor_member_id uuid references public.members(id),
 event_type text not null check (char_length(btrim(event_type)) between 2 and 80),
 target_type text not null default 'workspace',
 target_id uuid,
 summary text not null default '',
 details jsonb not null default '{}'::jsonb check (jsonb_typeof(details)='object'),
 created_at timestamptz not null default now()
);
create index if not exists jr_business_staff_business_status_idx on public.jr_business_staff(business_id,status);
create index if not exists jr_business_departments_business_status_idx on public.jr_business_departments(business_id,status);
create index if not exists jr_business_audit_business_created_idx on public.jr_business_audit_events(business_id,created_at desc);
alter table public.jr_business_departments enable row level security;
alter table public.jr_business_departments force row level security;
alter table public.jr_business_staff enable row level security;
alter table public.jr_business_staff force row level security;
alter table public.jr_business_audit_events enable row level security;
alter table public.jr_business_audit_events force row level security;
revoke all on public.jr_business_departments, public.jr_business_staff, public.jr_business_audit_events from anon, authenticated;
