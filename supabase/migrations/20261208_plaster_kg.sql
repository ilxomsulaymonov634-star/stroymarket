update public.products
set allowed_units = '["qop","kg"]'::jsonb,
    unit_conversions = '{"qop":1,"kg":0.04}'::jsonb
where id = 'mix-plaster'
  and base_unit = 'qop'
  and allowed_units = '["qop"]'::jsonb
  and unit_conversions = '{"qop":1}'::jsonb;
