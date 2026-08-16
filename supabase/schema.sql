-- Si ya tenías la tabla antigua, este script la reemplaza.
-- Pégalo en el SQL Editor de Supabase y pulsa Run.

drop table if exists pokemon;

create table pokemon (
  id bigint generated always as identity primary key,
  pokedex_number int not null,
  name text not null,
  nickname text not null,
  sprite_url text,
  types text[] not null default '{}',
  genus text,
  height_m numeric,
  weight_kg numeric,
  abilities text[] not null default '{}',
  flavor_text text,
  created_at timestamptz default now()
);

alter table pokemon enable row level security;

create policy "public_select" on pokemon for select using (true);
create policy "public_insert" on pokemon for insert with check (true);
create policy "public_update" on pokemon for update using (true);
create policy "public_delete" on pokemon for delete using (true);
