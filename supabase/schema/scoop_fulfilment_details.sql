alter table public.scoop_orders
  add column delivery_fee_rupees integer check (delivery_fee_rupees between 0 and 100000),
  add column payment_status text not null default 'awaiting_payment'
    check (payment_status in ('awaiting_payment','paid','refunded')),
  add column courier_tracking_url text
    check (courier_tracking_url is null or (
      char_length(courier_tracking_url) <= 600 and courier_tracking_url ~ '^https://[^[:space:]]+$'
    ));
