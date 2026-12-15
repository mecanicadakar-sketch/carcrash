-- Precios de los planes, editables desde Administrador.
-- Pegar completo en Supabase > SQL Editor > Run. No borra datos; se puede repetir.
begin;
create table if not exists public.precios (
  plan text primary key check (plan in ('A','B','C')),
  precio bigint not null check (precio > 0),
  promo text not null default ''
);
alter table public.precios enable row level security;
grant select on public.precios to anon, authenticated;
grant insert, update on public.precios to authenticated;
drop policy if exists ver_precios on public.precios;
create policy ver_precios on public.precios for select to anon, authenticated using (true);
drop policy if exists admin_precios on public.precios;
create policy admin_precios on public.precios for all to authenticated
  using (public.es_admin()) with check (public.es_admin());
insert into public.precios (plan, precio, promo) values
  ('A', 50000, ''),
  ('B', 100000, 'Pagando semestral te regalamos un mes gratis: solo pagás Gs. 500.000'),
  ('C', 200000, 'Pagando 12 meses pagás solo 10 (2 gratis): Gs. 2.000.000 el año')
on conflict (plan) do nothing;
commit;
