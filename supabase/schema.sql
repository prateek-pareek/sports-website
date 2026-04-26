create table if not exists public.stories (
  id text primary key,
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content text not null,
  category text not null,
  section text not null check (section in ('hero', 'trending', 'latest')),
  read_time text not null,
  author text not null
);

alter table public.stories enable row level security;

drop policy if exists "Allow public read access for stories" on public.stories;
create policy "Allow public read access for stories"
on public.stories
for select
to anon
using (true);
