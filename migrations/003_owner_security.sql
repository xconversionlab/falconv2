create table if not exists falcon_owner_claim (
  singleton integer primary key check(singleton=1),
  user_id text not null unique references "user"(id),
  claimed_at timestamptz not null default now()
);
-- These tables are accessible only through the trusted server's Postgres role.
do $$
declare t text;
begin
  foreach t in array array['falcon_owner_claim','user_profiles','platform_settings','agency_leads','agency_inventory','agency_payouts','marketplace_listings','marketplace_wishlist','marketplace_threads','marketplace_messages','marketplace_reports','properties','saved_properties','property_site_visits','property_enquiries','premium_cart_items','premium_orders','premium_subscriptions']
  loop
    execute format('alter table public.%I enable row level security',t);
    execute format('revoke all on table public.%I from public',t);
    if exists(select 1 from pg_roles where rolname='anon') then execute format('revoke all on table public.%I from anon',t); end if;
    if exists(select 1 from pg_roles where rolname='authenticated') then execute format('revoke all on table public.%I from authenticated',t); end if;
  end loop;
end $$;
