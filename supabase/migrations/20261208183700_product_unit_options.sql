begin;

alter table public.products
  add column if not exists allowed_units jsonb,
  add column if not exists unit_conversions jsonb;

update public.products
set allowed_units = '["dona","poddon"]'::jsonb,
    unit_conversions = '{"dona":1,"poddon":500}'::jsonb
where id in ('brick-solid', 'brick-raw');

update public.products
set allowed_units = '["dona","m2"]'::jsonb,
    unit_conversions = '{"dona":1,"m2":0.5050505050505051}'::jsonb
where id = 'slate-wave';

update public.products
set allowed_units = '["dona","m2"]'::jsonb,
    unit_conversions = '{"dona":1,"m2":0.5}'::jsonb
where id = 'slate-flat';

update public.products
set allowed_units = '["metr","dona"]'::jsonb,
    unit_conversions = '{"metr":1,"dona":4}'::jsonb
where id = 'timber-rafter';

update public.products
set allowed_units = '["metr","dona"]'::jsonb,
    unit_conversions = '{"metr":1,"dona":6}'::jsonb
where id = 'timber-beam';

update public.products
set allowed_units = '["metr","dona"]'::jsonb,
    unit_conversions = '{"metr":1,"dona":12}'::jsonb
where id in ('rebar-10', 'rebar-12');

commit;
