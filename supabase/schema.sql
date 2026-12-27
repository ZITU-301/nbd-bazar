create table products (id text primary key, data jsonb not null);
create table orders (id text primary key, data jsonb not null, created_at timestamptz default now());
create table admins (user_id uuid primary key references auth.users on delete cascade);
alter table products enable row level security;
alter table orders enable row level security;
alter table admins enable row level security;

create function is_admin() returns boolean language sql security definer set search_path = public
as $$ select exists(select 1 from admins where user_id = auth.uid()) $$;

create policy "read products" on products for select using (true);
create policy "admin products" on products for all using (is_admin()) with check (is_admin());
create policy "admin orders" on orders for all using (is_admin()) with check (is_admin());

-- Customers order only through this; prices are recalculated here.
create function place_order(o jsonb) returns void language plpgsql security definer set search_path = public as $$
declare item jsonb; p jsonb; q int; items jsonb := '[]'; sub numeric := 0; disc numeric := 0; fee numeric;
begin
  if jsonb_array_length(o->'items') not between 1 and 50 or length(o::text) > 20000 then raise 'bad order'; end if;
  for item in select * from jsonb_array_elements(o->'items') loop
    select data into p from products where id = item->>'id';
    q := (item->>'qty')::int;
    if p is null or q is null or q not between 1 and 99 then raise 'bad item'; end if;
    sub := sub + (p->>'price')::numeric * q;
    items := items || (item || jsonb_build_object('price', p->'price', 'name', p->'name', 'qty', q));
  end loop;
  if o->'totals'->>'coupon' = 'NBD10' then disc := round(sub * 0.10); end if;
  fee := case when sub >= 3000 then 0 when o->'customer'->>'district' = 'Dhaka' then 60 else 120 end;
  insert into orders(id, data) values (o->>'id', o || jsonb_build_object(
    'items', items, 'status', 'placed', 'createdAt', now(),
    'timeline', jsonb_build_array(jsonb_build_object('status','placed','at',now())),
    'totals', jsonb_build_object('subtotal', sub, 'discount', disc, 'coupon', o->'totals'->'coupon', 'delivery', fee, 'total', sub - disc + fee)));
end $$;

-- Tracking returns only status, never name, phone or address.
create function track_order(order_id text) returns jsonb language sql security definer set search_path = public
as $$ select jsonb_build_object('status', data->'status', 'timeline', data->'timeline') from orders where id = upper(order_id) $$;
