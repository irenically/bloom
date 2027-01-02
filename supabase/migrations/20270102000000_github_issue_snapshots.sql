create table if not exists public.github_issue_snapshots (
  user_id uuid primary key references auth.users(id) on delete cascade,
  repository text not null,
  project_url text not null,
  issues jsonb not null check (jsonb_typeof(issues) = 'array'),
  fetched_at timestamptz not null,
  updated_at timestamptz not null default now()
);

alter table public.github_issue_snapshots enable row level security;

create policy "Owners can read their GitHub plan"
  on public.github_issue_snapshots
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

revoke all on public.github_issue_snapshots from anon;
grant select on public.github_issue_snapshots to authenticated;
