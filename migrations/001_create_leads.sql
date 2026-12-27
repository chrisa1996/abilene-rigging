create table if not exists leads (
  id bigserial primary key,
  reference_id text not null unique,
  name text not null,
  company text not null,
  phone text not null,
  email text not null,
  service_needed text not null,
  equipment_description text not null,
  jobsite text not null,
  timeline text not null,
  notes text not null default '',
  source_path text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on leads (created_at desc);
