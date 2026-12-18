-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table public.letters (
  id uuid primary key,
  name text not null check (char_length(btrim(name)) between 1 and 30),
  feeling text not null check (feeling in ('Love','Longing','Friendship','Gratitude','Regret','Grief','Hope')),
  message text not null check (char_length(btrim(message)) between 1 and 500),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
alter table public.letters enable row level security;
create policy "anyone reads approved" on public.letters for select to anon using (status = 'approved');
create policy "anyone submits pending" on public.letters for insert to anon with check (status = 'pending');
grant select, insert on public.letters to anon;
-- To approve: Table Editor -> letters -> change status from pending to approved.
-- For instant posting instead: set moderation:false in config.js and replace the insert policy's
-- check with (status = 'approved').
