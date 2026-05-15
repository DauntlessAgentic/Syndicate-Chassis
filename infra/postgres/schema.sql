create extension if not exists vector;

create table if not exists agents (
  id text primary key,
  name text not null,
  runtime text not null,
  workspace_path text,
  letta_agent_id text,
  status text not null default 'inactive',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists missions (
  id text primary key,
  name text not null,
  objective text not null,
  status text not null,
  team_id text,
  artifact_type text,
  created_at timestamptz default now(),
  completed_at timestamptz
);

create table if not exists runs (
  id text primary key,
  mission_id text references missions(id),
  status text not null,
  started_at timestamptz default now(),
  completed_at timestamptz,
  score jsonb
);

create table if not exists events (
  event_id text primary key,
  event_type text not null,
  version text not null,
  timestamp timestamptz not null,
  source jsonb not null,
  mission jsonb,
  causality jsonb not null,
  visibility text not null,
  risk text not null,
  payload jsonb not null
);

create table if not exists artifacts (
  id text primary key,
  mission_id text references missions(id),
  run_id text references runs(id),
  type text not null,
  title text not null,
  path text not null,
  status text not null,
  created_at timestamptz default now()
);

create table if not exists memory_candidates (
  id text primary key,
  source_event_ids text[],
  proposed_text text not null,
  proposed_scope text not null,
  confidence numeric,
  status text not null,
  created_at timestamptz default now()
);

create table if not exists improvement_proposals (
  id text primary key,
  mission_id text,
  run_id text,
  target text not null,
  change_type text not null,
  rationale text not null,
  patch text,
  status text not null,
  created_at timestamptz default now()
);
