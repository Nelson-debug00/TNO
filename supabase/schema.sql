-- ══════════════════════════════════════════════════════════════════════
-- THE NUMBER ONE MATURÍN · Esquema + Seeds (Supabase Free Plan)
-- ══════════════════════════════════════════════════════════════════════
create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

-- ─── Tablas ───
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  icon text default 'package',
  sort_order int default 0
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text unique,
  name text not null,
  brand text,
  category_id uuid references public.categories(id) on delete set null,
  price_ref numeric(10,2) not null check (price_ref >= 0),
  old_price_ref numeric(10,2),
  image_url text, -- URL pública del bucket 'products' (WebP)
  is_featured boolean not null default false,
  cashea boolean not null default false,
  krece boolean not null default false,
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  sort_order int unique not null,
  city text not null,
  address text not null,
  reference text,
  is_main boolean default false
);

-- ─── Índices pensados para los filtros del catálogo ───
create index if not exists products_featured_idx on public.products (is_featured) where is_featured;
create index if not exists products_category_idx on public.products (category_id);
create index if not exists products_brand_idx on public.products (brand);
create index if not exists products_price_idx on public.products (price_ref);
create index if not exists products_created_idx on public.products (created_at desc);
create index if not exists products_name_trgm on public.products using gin (name gin_trgm_ops);
create index if not exists products_brand_trgm on public.products using gin (brand gin_trgm_ops);
create index if not exists products_sku_trgm on public.products using gin (sku gin_trgm_ops);

-- ─── RLS: lectura pública (anon), escritura solo desde el dashboard ───
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.branches enable row level security;

drop policy if exists "Public read categories" on public.categories;
create policy "Public read categories" on public.categories for select using (true);
drop policy if exists "Public read products" on public.products;
create policy "Public read products" on public.products for select using (true);
drop policy if exists "Public read branches" on public.branches;
create policy "Public read branches" on public.branches for select using (true);

-- ─── RPC: marcas distintas sin traer filas completas (plan gratuito) ───
create or replace function public.distinct_brands()
returns table (brand text)
language sql stable
set search_path = public
as $$
  select distinct p.brand from public.products p
  where p.brand is not null and p.brand <> ''
  order by p.brand
$$;
grant execute on function public.distinct_brands() to anon, authenticated;

-- ─── Storage: bucket público para fotos WebP ───
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

drop policy if exists "Public read product images" on storage.objects;
create policy "Public read product images" on storage.objects
for select using (bucket_id = 'products');

-- ─── Seeds: categorías ───
insert into public.categories (name, slug, icon, sort_order) values
  ('Televisores', 'televisores', 'tv', 1),
  ('Aires Acondicionados', 'aires-acondicionados', 'air-vent', 2),
  ('Lavadoras', 'lavadoras', 'washing-machine', 3),
  ('Refrigeración', 'refrigeracion', 'refrigerator', 4),
  ('Tecnología', 'tecnologia', 'smartphone', 5),
  ('Electrodomésticos', 'electrodomesticos', 'microwave', 6),
  ('Perfumería', 'perfumeria', 'spray-can', 7),
  ('Hogar', 'hogar', 'home', 8)
on conflict (slug) do nothing;

-- ─── Seeds: las 7 sedes ───
insert into public.branches (sort_order, city, address, reference, is_main) values
  (1, 'Maturín', 'Av. Miranda, Local #25', 'Frente a Tealca', true),
  (2, 'Maturín', 'Calle Monagas', 'Frente a Canguro', false),
  (3, 'Maturín', 'Av. Bicentenario', 'Frente a Joyería Patrik', false),
  (4, 'Maturín', 'Av. Bicentenario', 'Frente al Palacio del Blúmer', false),
  (5, 'Punta de Mata', 'Av. Bolívar', 'Frente a Bripaka', false),
  (6, 'Punta de Mata', 'Punta de Mata', 'Diagonal al Banco de Venezuela', false),
  (7, 'Maturín', 'C.C. La Cascada, local PB-01', 'Nivel Sótano', false)
on conflict (sort_order) do nothing;

-- ─── Seeds: productos AIWA destacados + muestra X-ROOC ───
insert into public.products (sku, name, brand, category_id, price_ref, old_price_ref, is_featured, cashea, krece, in_stock) values
  ('TV-AIW-43', 'Smart TV AIWA 43" 4K UHD', 'AIWA', (select id from public.categories where slug='televisores'), 326, 360, true, true, true, true),
  ('AC-SPL-24', 'Aire Acondicionado Split AIWA 24.000 BTU', 'AIWA', (select id from public.categories where slug='aires-acondicionados'), 730, 799, true, true, true, true),
  ('AC-SPL-12', 'Aire Acondicionado Split AIWA 12.000 BTU', 'AIWA', (select id from public.categories where slug='aires-acondicionados'), 392, null, true, true, true, true),
  ('AC-VEN-08', 'Aire Acondicionado de Ventana AIWA 8.000 BTU', 'AIWA', (select id from public.categories where slug='aires-acondicionados'), 291, null, true, true, true, true),
  ('AC-VEN-05', 'Aire Acondicionado de Ventana AIWA 5.000 BTU', 'AIWA', (select id from public.categories where slug='aires-acondicionados'), 190, 210, true, true, true, true),
  ('LV-SA-11', 'Lavadora Semi-Automática AIWA 11 KG', 'AIWA', (select id from public.categories where slug='lavadoras'), 360, null, true, true, true, true),
  ('LV-SA-09', 'Lavadora Semi-Automática AIWA 9 KG', 'AIWA', (select id from public.categories where slug='lavadoras'), 284, null, true, true, true, true),
  ('LV-SA-07', 'Lavadora Semi-Automática AIWA 7 KG', 'AIWA', (select id from public.categories where slug='lavadoras'), 243, 265, true, true, true, true),
  ('XR-X5-128', 'Teléfono X-ROOC X5 128GB', 'X-ROOC', (select id from public.categories where slug='tecnologia'), 129, null, false, true, true, true),
  ('XR-NP-256', 'Teléfono X-ROOC Note Pro 256GB', 'X-ROOC', (select id from public.categories where slug='tecnologia'), 165, 185, false, true, true, true),
  ('TV-AIW-32', 'Smart TV AIWA 32" HD', 'AIWA', (select id from public.categories where slug='televisores'), 219, null, false, true, true, true),
  ('SP-AIW-08', 'Corneta Bluetooth AIWA 8" Recargable', 'AIWA', (select id from public.categories where slug='tecnologia'), 45, null, false, true, false, true)
on conflict (sku) do nothing;