-- Car Crash: base de datos y permisos. Pegar completo en Supabase > SQL Editor > Run.
-- No borra datos. Se puede ejecutar más de una vez.
begin;

create table if not exists public.talleres (id uuid primary key default gen_random_uuid());
alter table public.talleres
  add column if not exists email text,
  add column if not exists nombre text,
  add column if not exists activo boolean not null default true,
  add column if not exists vence date,
  add column if not exists creado timestamptz not null default now(),
  add column if not exists config jsonb;
alter table public.talleres alter column id set default gen_random_uuid();

create table if not exists public.presupuestos (
  taller_id uuid not null references public.talleres(id) on delete cascade,
  id text not null,
  datos jsonb not null,
  actualizado timestamptz not null default now(),
  primary key (taller_id, id)
);

-- quitar ataduras y permisos anteriores (se vuelven a crear abajo)
do $$ declare r record; begin
  for r in select conrelid::regclass as t, conname from pg_constraint
    where contype='f' and confrelid='auth.users'::regclass
      and conrelid in ('public.talleres'::regclass,'public.presupuestos'::regclass)
  loop execute format('alter table %s drop constraint %I', r.t, r.conname); end loop;
  for r in select schemaname, tablename, policyname from pg_policies
    where (schemaname='public' and tablename in ('talleres','presupuestos'))
       or (schemaname='storage' and tablename='objects'
           and (coalesce(qual,'')||coalesce(with_check,'')) like '%''fotos''%')
  loop execute format('drop policy %I on %I.%I', r.policyname, r.schemaname, r.tablename); end loop;
end $$;

update public.talleres set email = lower(trim(email)) where email is not null;
create unique index if not exists talleres_email_unico on public.talleres (email);

-- el correo solo vale si la persona entró con Google
create or replace function public.mi_email() returns text language sql stable as $$
  select case when exists (
      select 1 from jsonb_array_elements(coalesce(auth.jwt()->'amr','[]'::jsonb)) m
      where m->>'method' = 'oauth')
    then lower(auth.jwt()->>'email') end
$$;

create or replace function public.es_admin() returns boolean language sql stable as $$
  select coalesce(public.mi_email() = 'mecanicadakar@gmail.com', false)
$$;

create or replace function public.mi_taller() returns uuid
language sql stable security definer set search_path = public as $$
  select id from public.talleres
  where email = public.mi_email() and activo
    and (vence is null or vence >= (now() at time zone 'America/Asuncion')::date)
$$;

drop function if exists public.guardar_config(jsonb);
create function public.guardar_config(c jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.talleres set config = c where id = public.mi_taller();
  if not found then raise exception 'sin acceso'; end if;
end $$;

alter table public.talleres enable row level security;
alter table public.presupuestos enable row level security;
grant select, insert, update, delete on public.talleres, public.presupuestos to authenticated;
grant execute on function public.es_admin(), public.mi_email(), public.mi_taller(), public.guardar_config(jsonb) to authenticated;

create policy ver_taller on public.talleres for select to authenticated
  using (public.es_admin() or email = public.mi_email());
create policy admin_talleres on public.talleres for all to authenticated
  using (public.es_admin()) with check (public.es_admin() and email = lower(email));
create policy mis_presupuestos on public.presupuestos for all to authenticated
  using (taller_id = public.mi_taller()) with check (taller_id = public.mi_taller());

insert into storage.buckets (id, name, public) values ('fotos','fotos',false)
  on conflict (id) do update set public = false;
create policy mis_fotos on storage.objects for all to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = public.mi_taller()::text)
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = public.mi_taller()::text);

insert into public.talleres (email, nombre) values ('mecanicadakar@gmail.com','Car Crash')
  on conflict (email) do update set activo = true, vence = null;

commit;
