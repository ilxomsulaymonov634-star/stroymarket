begin;

update public.products
set allowed_units = '["dona","poddon"]'::jsonb,
    unit_conversions = '{"dona":1,"poddon":500}'::jsonb
where id in ('brick-solid', 'brick-raw')
  and base_unit = 'dona';

update public.products
set allowed_units = '["dona","m2"]'::jsonb,
    unit_conversions = '{"dona":1,"m2":0.5050505050505051}'::jsonb
where id = 'slate-wave'
  and base_unit = 'dona';

update public.products
set allowed_units = '["dona","m2"]'::jsonb,
    unit_conversions = '{"dona":1,"m2":0.5}'::jsonb
where id = 'slate-flat'
  and base_unit = 'dona';

update public.products
set allowed_units = '["metr","dona"]'::jsonb,
    unit_conversions = '{"metr":1,"dona":4}'::jsonb
where id = 'timber-rafter'
  and base_unit = 'metr';

update public.products
set allowed_units = '["metr","dona"]'::jsonb,
    unit_conversions = '{"metr":1,"dona":6}'::jsonb
where id = 'timber-beam'
  and base_unit = 'metr';

update public.products
set allowed_units = '["metr","dona"]'::jsonb,
    unit_conversions = '{"metr":1,"dona":12}'::jsonb
where id in ('rebar-10', 'rebar-12')
  and base_unit = 'metr';

commit;
