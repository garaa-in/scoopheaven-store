create table public.scoop_products (
  sku text primary key,
  name text not null,
  price_rupees integer not null check (price_rupees > 0),
  active boolean not null default true
);

insert into public.scoop_products (sku, name, price_rupees) values
 ('trial','Trial Scoop',249), ('small','Small Scoop',399),
 ('large','Large Scoop',799), ('mega','Mega Scoop',1299),
 ('lav','Lavender Dreams',299), ('sun','Sunshine Scoop',299),
 ('mat','Matcha Bliss',299), ('str','Strawberry Crush',399),
 ('blu','Blueberry Bliss',349), ('prl','Pearl Edition',249);

create table public.scoop_orders (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  email text not null,
  contact jsonb not null,
  items jsonb not null,
  item_subtotal integer not null check (item_subtotal > 0),
  gift_message text not null default '',
  status text not null default 'received'
    check (status in ('received','confirmed','packing','shipped','delivered','cancelled')),
  created_at timestamptz not null default now()
);

create index scoop_orders_email_time_idx on public.scoop_orders(email, created_at desc);
alter table public.scoop_products enable row level security;
alter table public.scoop_orders enable row level security;
revoke all on public.scoop_products, public.scoop_orders from public, anon, authenticated;
grant select on public.scoop_products to service_role;
grant select, insert, update on public.scoop_orders to service_role;

create function public.submit_scoop_order(p_request uuid, p_email text, p_contact jsonb, p_lines jsonb, p_gift text)
returns jsonb
language plpgsql security invoker set search_path = ''
as $$
declare
  existing public.scoop_orders%rowtype;
  priced jsonb;
  subtotal integer;
  line_count integer;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_request::text, 1));
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_email, 0));
  select * into existing from public.scoop_orders where request_id = p_request;
  if found then
    if existing.email <> p_email then
      raise exception using errcode = 'P0001', message = 'request_conflict';
    end if;
    return jsonb_build_object('id', existing.id, 'subtotal', existing.item_subtotal, 'status', existing.status);
  end if;
  if (select count(*) from public.scoop_orders where email = p_email and created_at >= now() - interval '15 minutes') >= 5 then
    raise exception using errcode = 'P0001', message = 'rate_limited';
  end if;
  select jsonb_agg(jsonb_build_object('sku', product.sku, 'name', product.name,
         'price', product.price_rupees, 'quantity', (lines.item->>'quantity')::integer,
         'preferences', lines.item->>'preferences') order by lines.position),
         sum(product.price_rupees * (lines.item->>'quantity')::integer), count(*)
    into priced, subtotal, line_count
    from jsonb_array_elements(p_lines) with ordinality as lines(item, position)
    join public.scoop_products product on product.sku = lines.item->>'sku' and product.active
    where (lines.item->>'quantity')::integer between 1 and 10;
  if line_count = 0 or line_count <> jsonb_array_length(p_lines) then
    raise exception using errcode = 'P0001', message = 'invalid_items';
  end if;
  insert into public.scoop_orders(request_id,email,contact,items,item_subtotal,gift_message)
  values (p_request,p_email,p_contact,priced,subtotal,p_gift) returning * into existing;
  return jsonb_build_object('id', existing.id, 'subtotal', existing.item_subtotal, 'status', existing.status);
end;
$$;

revoke all on function public.submit_scoop_order(uuid,text,jsonb,jsonb,text) from public, anon, authenticated;
grant execute on function public.submit_scoop_order(uuid,text,jsonb,jsonb,text) to service_role;
