create table if not exists public.guestbook_comments (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) between 1 and 80),
  message text not null check (char_length(trim(message)) between 1 and 500),
  created_at timestamptz not null default now(),
  is_visible boolean not null default true
);

alter table public.guestbook_comments enable row level security;

revoke all on table public.guestbook_comments from anon, authenticated;
grant select, insert on table public.guestbook_comments to anon, authenticated;

drop policy if exists "Public can read visible guestbook comments" on public.guestbook_comments;
create policy "Public can read visible guestbook comments"
on public.guestbook_comments
for select
to anon, authenticated
using (is_visible = true);

drop policy if exists "Public can submit guestbook comments" on public.guestbook_comments;
create policy "Public can submit guestbook comments"
on public.guestbook_comments
for insert
to anon, authenticated
with check (
  is_visible = true
  and char_length(trim(guest_name)) between 1 and 80
  and char_length(trim(message)) between 1 and 500
);

create index if not exists guestbook_comments_created_at_idx
on public.guestbook_comments (created_at desc);
