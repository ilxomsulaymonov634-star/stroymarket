create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null,
  unit text not null,
  base_unit text not null,
  allowed_units jsonb not null default '[]'::jsonb,
  unit_conversions jsonb not null default '{}'::jsonb,
  stock integer not null check (stock >= 0),
  retail numeric not null check (retail >= 0),
  wholesale numeric not null check (wholesale >= 0),
  wholesale_threshold integer not null check (wholesale_threshold >= 1),
  description text not null default '',
  image text not null default ''
);

create table if not exists public.orders (
  id text primary key,
  created_at timestamptz not null default now(),
  customer jsonb not null,
  note text not null default '',
  items jsonb not null check (jsonb_typeof(items) = 'array'),
  total numeric not null check (total >= 0),
  status text not null default 'Yangi'
);

alter table public.products enable row level security;
alter table public.orders enable row level security;

revoke all on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;
revoke all on public.orders from anon, authenticated;
grant all on public.products, public.orders to service_role;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  to anon, authenticated
  using (true);

insert into public.products
  (id, name, category, unit, base_unit, allowed_units, unit_conversions, stock, retail, wholesale, wholesale_threshold, description, image)
values
  ('brick-solid', 'Pishiq g‘isht', 'g‘isht', 'dona', 'dona', '["dona","poddon"]', '{"dona":1,"poddon":500}', 5200, 1200, 1050, 500, 'Standart o‘lcham · mustahkam va sifatli', 'https://images.unsplash.com/photo-1629608564457-5d74829a9e14?auto=format&fit=crop&w=900&q=82'),
  ('brick-raw', 'Xom g‘isht', 'g‘isht', 'dona', 'dona', '["dona","poddon"]', '{"dona":1,"poddon":500}', 1800, 850, 750, 500, 'Yengil qurilish ishlari uchun', 'https://images.unsplash.com/photo-1559322575-2f4e66131d55?auto=format&fit=crop&w=900&q=82'),
  ('slate-wave', 'To‘lqinli shifer', 'shifer', 'dona', 'dona', '["dona","m2"]', '{"dona":1,"m2":0.5050505050505051}', 145, 72000, 68000, 20, '8 to‘lqinli · tom yopish uchun', 'https://images.unsplash.com/photo-1590384141345-417474f64538?auto=format&fit=crop&w=900&q=82'),
  ('slate-flat', 'Tekis shifer', 'shifer', 'dona', 'dona', '["dona","m2"]', '{"dona":1,"m2":0.5}', 38, 58000, 54000, 20, 'Tom va tashqi qoplama uchun', 'https://images.unsplash.com/photo-1711386953560-49244b9522ff?auto=format&fit=crop&w=900&q=82'),
  ('timber-rafter', 'Qarag‘ay stropila', 'yog‘och', 'metr', 'metr', '["metr","dona"]', '{"metr":1,"dona":4}', 260, 18000, 16000, 100, 'Quruq yog‘och · tom karkasi uchun', 'https://images.unsplash.com/photo-1634672652995-ee7525bce595?auto=format&fit=crop&w=900&q=82'),
  ('timber-beam', 'Yog‘och brus', 'yog‘och', 'metr', 'metr', '["metr","dona"]', '{"metr":1,"dona":6}', 95, 22000, 19500, 50, 'Qurilish va tom ishlari uchun', 'https://images.unsplash.com/photo-1422246654994-34520d5a0340?auto=format&fit=crop&w=900&q=82'),
  ('cement-m400', 'Portland sement M400', 'sement', 'qop', 'qop', '["qop","kg"]', '{"qop":1,"kg":0.02}', 320, 72000, 68000, 20, '50 kg qop · universal qurilish uchun', 'https://images.unsplash.com/photo-1730627283177-f43b83c3850c?auto=format&fit=crop&w=900&q=82'),
  ('cement-m500', 'Portland sement M500', 'sement', 'qop', 'qop', '["qop","kg"]', '{"qop":1,"kg":0.02}', 24, 82000, 77000, 20, '50 kg qop · yuqori mustahkamlik', 'https://images.unsplash.com/photo-1773394089934-3e29f2a3d6a9?auto=format&fit=crop&w=900&q=82'),
  ('rebar-12', 'Armatura 12 mm', 'armatura', 'metr', 'metr', '["metr","dona"]', '{"metr":1,"dona":12}', 740, 14500, 13200, 100, 'Temir-beton konstruksiyalar uchun', 'https://images.unsplash.com/photo-1623428454598-1bfe414bac03?auto=format&fit=crop&w=900&q=82'),
  ('rebar-10', 'Armatura 10 mm', 'armatura', 'metr', 'metr', '["metr","dona"]', '{"metr":1,"dona":12}', 580, 11200, 10200, 100, 'Poydevor va bog‘lovchi konstruksiyalar', 'https://images.unsplash.com/photo-1761479867761-7a8b11f54449?auto=format&fit=crop&w=900&q=82'),
  ('paint-interior', 'Ichki devor bo‘yog‘i', 'quruq-aralashma', 'chelak', 'chelak', '["chelak","litr"]', '{"chelak":1,"litr":0.1}', 86, 165000, 152000, 5, 'Suv asosida · 10 litr', 'https://images.unsplash.com/photo-1585676737728-432f58d5fdba?auto=format&fit=crop&w=900&q=82'),
  ('mix-plaster', 'Suvoq aralashmasi', 'quruq-aralashma', 'qop', 'qop', '["qop","kg"]', '{"qop":1,"kg":0.04}', 210, 42000, 38500, 20, 'Devor tekislash uchun · 25 kg', 'https://images.unsplash.com/photo-1661168929536-7ed0835df3bf?auto=format&fit=crop&w=900&q=82')
on conflict (id) do update
set image = excluded.image
where public.products.id in (
  'timber-rafter', 'timber-beam', 'cement-m400', 'cement-m500', 'rebar-12', 'rebar-10'
);
