begin;
create table public.skws_admins (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null
);
create table public.skws_players (
 name text primary key check (length(btrim(name)) between 1 and 100),
 rank text not null default 'R1' check(rank in ('R1','R2','R3','R4','R5')),
 thp numeric check(thp > 0 and thp <= 9999)
);
create unique index skws_players_lower_name on public.skws_players(lower(name));
create table public.skws_plans (
 battle_date date not null check(extract(isodow from battle_date)=5),
 team text not null check(team in ('A','B')),
 draft jsonb not null default '{}',
 published jsonb,
 published_at timestamptz,
 updated_at timestamptz not null default now(),
 primary key(battle_date,team)
);
create table public.skws_participants (
 battle_date date not null,
 team text not null check(team in ('A','B')),
 player_name text not null references public.skws_players(name),
 primary key(battle_date,player_name)
);
alter table public.skws_admins enable row level security;
alter table public.skws_players enable row level security;
alter table public.skws_plans enable row level security;
alter table public.skws_participants enable row level security;
revoke all on public.skws_admins,public.skws_players,public.skws_plans,public.skws_participants from anon,authenticated;
grant select on public.skws_admins to authenticated;
create policy admin_self on public.skws_admins for select to authenticated using(user_id=(select auth.uid()));
-- Admin membership is provisioned only in the dashboard/SQL, never by browser clients.
grant select,insert,update,delete on public.skws_players,public.skws_plans,public.skws_participants to authenticated;
create policy players_admin on public.skws_players for all to authenticated
 using(exists(select 1 from public.skws_admins where user_id=(select auth.uid())))
 with check(exists(select 1 from public.skws_admins where user_id=(select auth.uid())));
create policy plans_admin on public.skws_plans for all to authenticated
 using(exists(select 1 from public.skws_admins where user_id=(select auth.uid())))
 with check(exists(select 1 from public.skws_admins where user_id=(select auth.uid())));
create policy participants_admin on public.skws_participants for all to authenticated
 using(exists(select 1 from public.skws_admins where user_id=(select auth.uid())))
 with check(exists(select 1 from public.skws_admins where user_id=(select auth.uid())));
-- Public readers can select only these columns. Drafts are never exposed to anon.
grant select(battle_date,team,published,published_at) on public.skws_plans to anon;
create policy published_read on public.skws_plans for select to anon using(published is not null);
commit;
