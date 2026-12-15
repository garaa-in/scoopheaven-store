create function public.scoop_require_prepaid_dispatch()
returns trigger
language plpgsql security invoker set search_path = ''
as $$
begin
  if new.status in ('shipped','delivered') and new.payment_status <> 'paid' then
    if tg_op = 'INSERT' then
      raise exception using errcode = '23514', message = 'Verify UPI payment before dispatch.';
    elsif new.status is distinct from old.status then
      raise exception using errcode = '23514', message = 'Verify UPI payment before dispatch.';
    end if;
  end if;
  return new;
end;
$$;

revoke all on function public.scoop_require_prepaid_dispatch() from public, anon, authenticated;
create trigger scoop_prepaid_dispatch
before insert or update of status on public.scoop_orders
for each row execute function public.scoop_require_prepaid_dispatch();
