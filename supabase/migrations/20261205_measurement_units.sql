alter table public.products
  add column if not exists base_unit text,
  add column if not exists allowed_units jsonb not null default '[]'::jsonb,
  add column if not exists unit_conversions jsonb not null default '{}'::jsonb;

update public.products
set base_unit = unit
where base_unit is null or btrim(base_unit) = '';

update public.products
set allowed_units = jsonb_build_array(base_unit),
    unit_conversions = jsonb_build_object(base_unit, 1)
where jsonb_typeof(allowed_units) is distinct from 'array'
   or jsonb_typeof(unit_conversions) is distinct from 'object';

update public.products
set allowed_units = jsonb_build_array(base_unit),
    unit_conversions = jsonb_build_object(base_unit, 1)
where jsonb_array_length(allowed_units) = 0
   or unit_conversions = '{}'::jsonb;

update public.products
set allowed_units = '["qop","kg"]'::jsonb,
    unit_conversions = '{"qop":1,"kg":0.02}'::jsonb
where id in ('cement-m400', 'cement-m500')
  and base_unit = 'qop';

update public.products
set allowed_units = '["chelak","litr"]'::jsonb,
    unit_conversions = '{"chelak":1,"litr":0.1}'::jsonb
where id = 'paint-interior'
  and base_unit = 'chelak';

alter table public.products
  alter column base_unit set not null;
