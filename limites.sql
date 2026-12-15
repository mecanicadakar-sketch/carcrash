-- Cupo mensual de órdenes (igual al de presupuestos) y chapa fija en lo ya guardado.
-- Pegar completo en Supabase > SQL Editor > Run. No borra datos; se puede repetir.
begin;

-- registro de órdenes realizadas: eliminar una orden no lo modifica
create table if not exists public.consumo_ordenes (
  taller_id uuid not null references public.talleres(id) on delete cascade,
  id text not null,
  mes date not null,
  primary key (taller_id, id)
);
alter table public.consumo_ordenes enable row level security;
revoke all on public.consumo_ordenes from anon, authenticated;

-- las órdenes que ya existen cuentan en el mes de su último guardado
insert into public.consumo_ordenes
  select taller_id, id, date_trunc('month', actualizado at time zone 'America/Asuncion')::date
  from public.ordenes
on conflict do nothing;

create or replace function public.contar_orden() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  este_mes date := date_trunc('month', now() at time zone 'America/Asuncion')::date;
  tope int; usados int; nuevos int;
begin
  select public.limite_plan(plan) into tope from public.talleres where id = new.taller_id for update;
  insert into public.consumo_ordenes values (new.taller_id, new.id, este_mes) on conflict do nothing;
  get diagnostics nuevos = row_count;
  -- un código ya contado solo puede volver si la orden fue eliminada
  if nuevos = 0 then raise exception 'ELIMINADO'; end if;
  if tope is not null then
    select count(*) into usados from public.consumo_ordenes where taller_id = new.taller_id and mes = este_mes;
    if usados > tope then raise exception 'LIMITE_PLAN'; end if;
  end if;
  return new;
end $$;
drop trigger if exists contar on public.ordenes;
create trigger contar after insert on public.ordenes for each row execute function public.contar_orden();

create or replace function public.contar_presupuesto() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  este_mes date := date_trunc('month', now() at time zone 'America/Asuncion')::date;
  tope int; usados int; nuevos int;
begin
  select public.limite_plan(plan) into tope from public.talleres where id = new.taller_id for update;
  insert into public.consumo values (new.taller_id, new.id, este_mes) on conflict do nothing;
  get diagnostics nuevos = row_count;
  if nuevos = 0 then raise exception 'ELIMINADO'; end if;
  if tope is not null then
    select count(*) into usados from public.consumo where taller_id = new.taller_id and mes = este_mes;
    if usados > tope then raise exception 'LIMITE_PLAN'; end if;
  end if;
  return new;
end $$;

-- no se puede reutilizar un presupuesto u orden para otro vehículo
create or replace function public.chapa_fija() returns trigger
language plpgsql as $$
declare
  antes text := regexp_replace(upper(coalesce(old.datos->'data'->>'chapa','')), '[^A-Z0-9]', '', 'g');
  ahora text := regexp_replace(upper(coalesce(new.datos->'data'->>'chapa','')), '[^A-Z0-9]', '', 'g');
begin
  if antes <> '' and antes <> ahora then raise exception 'CHAPA_CAMBIADA'; end if;
  return new;
end $$;
drop trigger if exists chapa_fija on public.presupuestos;
create trigger chapa_fija before update on public.presupuestos for each row execute function public.chapa_fija();
drop trigger if exists chapa_fija on public.ordenes;
create trigger chapa_fija before update on public.ordenes for each row execute function public.chapa_fija();

create or replace function public.mi_uso() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('plan', t.plan, 'limite', public.limite_plan(t.plan),
    'usados', (select count(*) from public.consumo c where c.taller_id = t.id
      and c.mes = date_trunc('month', now() at time zone 'America/Asuncion')::date),
    'ordenes', (select count(*) from public.consumo_ordenes o where o.taller_id = t.id
      and o.mes = date_trunc('month', now() at time zone 'America/Asuncion')::date))
  from public.talleres t where t.id = public.mi_taller()
$$;
commit;
