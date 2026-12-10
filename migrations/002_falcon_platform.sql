-- Non-destructive additive platform migration preserving 0001_auth.sql and 001_agency.sql

alter table agency_applications
  add column if not exists tier text not null default 'Associate',
  add column if not exists commission_rate integer not null default 6;

alter table agency_deals
  add column if not exists commission_rate integer not null default 6,
  add column if not exists commission_amount integer not null default 0,
  add column if not exists reviewed_by text,
  add column if not exists reviewed_at timestamptz;

create table if not exists user_profiles (
  user_id text primary key,
  display_name text not null default '',
  email text not null default '',
  phone text not null default '',
  city text not null default 'Mumbai',
  area text not null default '',
  language text not null default 'en' check (language in ('en', 'hi')),
  role text not null default 'customer' check (role in ('customer', 'agency_partner', 'broker', 'admin')),
  tier text not null default 'Standard' check (tier in ('Standard', 'Elite Buyer', 'Elite Seller', 'Business Pro', 'Developer Pack')),
  verified boolean not null default false,
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists platform_settings (
  id integer primary key default 1 check (id = 1),
  commission_percent integer not null default 6 check (commission_percent between 1 and 25),
  featured_fee_inr integer not null default 299 check (featured_fee_inr >= 49),
  site_visit_deposit_inr integer not null default 0 check (site_visit_deposit_inr >= 0),
  auto_approve_ads boolean not null default false,
  maintenance_banner text not null default '',
  updated_by text,
  updated_at timestamptz not null default now()
);

insert into platform_settings (id) values (1) on conflict (id) do nothing;

create table if not exists agency_leads (
  id uuid primary key,
  partner_user_id text not null references agency_applications(user_id) on delete cascade,
  seller_name text not null,
  item_title text not null,
  category text not null,
  city text not null,
  asking_price integer not null check (asking_price > 0),
  estimated_resale integer not null check (estimated_resale > 0),
  stage text not null default 'sourced' check (stage in ('sourced', 'inspected', 'valued', 'acquired', 'listed')),
  inspection_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists agency_inventory (
  id uuid primary key,
  partner_user_id text not null references agency_applications(user_id) on delete cascade,
  title text not null,
  category text not null,
  city text not null,
  acquired_cost integer not null check (acquired_cost > 0),
  list_price integer not null check (list_price > 0),
  grade text not null check (grade in ('A+', 'A', 'B')),
  status text not null default 'in-stock' check (status in ('in-stock', 'reserved', 'sold')),
  created_at timestamptz not null default now()
);

create table if not exists agency_payouts (
  id uuid primary key,
  partner_user_id text not null references agency_applications(user_id) on delete cascade,
  partner_name text not null,
  amount integer not null check (amount > 0),
  upi_or_bank text not null,
  status text not null default 'pending' check (status in ('pending', 'simulated-paid', 'rejected')),
  idempotency_key text unique,
  reviewed_by text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists marketplace_listings (
  id uuid primary key,
  seller_user_id text not null,
  seller_name text not null default 'Falcon Seller',
  title text not null,
  description text not null,
  price integer not null check (price > 0),
  kind text not null check (kind in ('sale', 'rent', 'job')),
  negotiable boolean not null default true,
  category text not null,
  condition text check (condition in ('new', 'like-new', 'good', 'fair') or condition is null),
  city text not null,
  area text not null,
  images_json text not null default '[]',
  status text not null default 'active' check (status in ('active', 'sold', 'removed')),
  views integer not null default 0,
  featured_until timestamptz,
  verified_by_agency boolean not null default false,
  flagged boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists marketplace_wishlist (
  user_id text not null,
  listing_id uuid not null references marketplace_listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, listing_id)
);

create table if not exists marketplace_threads (
  id uuid primary key,
  listing_id uuid not null references marketplace_listings(id) on delete cascade,
  buyer_user_id text not null,
  seller_user_id text not null,
  buyer_name text not null default 'Buyer',
  seller_name text not null default 'Seller',
  offer_amount integer,
  created_at timestamptz not null default now(),
  unique (listing_id, buyer_user_id)
);

create table if not exists marketplace_messages (
  id uuid primary key,
  thread_id uuid not null references marketplace_threads(id) on delete cascade,
  sender_user_id text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists marketplace_reports (
  id uuid primary key,
  listing_id uuid not null references marketplace_listings(id) on delete cascade,
  reporter_user_id text not null,
  reason text not null default 'Reported by user',
  created_at timestamptz not null default now(),
  unique (listing_id, reporter_user_id)
);

create table if not exists properties (
  id uuid primary key,
  owner_user_id text not null,
  title text not null,
  type text not null check (type in ('residential', 'commercial', 'land')),
  land_subtype text check (land_subtype in ('plot', 'agricultural') or land_subtype is null),
  intent text not null check (intent in ('buy', 'sell', 'rent', 'lease')),
  price integer not null check (price > 0),
  area_sqft integer not null check (area_sqft > 0),
  bedrooms integer,
  bathrooms integer,
  furnishing text not null default 'na' check (furnishing in ('furnished', 'semi-furnished', 'unfurnished', 'na')),
  ownership_type text not null default 'freehold' check (ownership_type in ('freehold', 'leasehold', 'power-of-attorney', 'cooperative')),
  city text not null,
  locality text not null,
  lat double precision not null,
  lng double precision not null,
  rera_id text not null default '',
  verified boolean not null default false,
  featured_until timestamptz,
  broker_name text not null,
  broker_phone text not null,
  broker_agency text not null default '',
  images_json text not null default '[]',
  amenities_json text not null default '[]',
  description text not null,
  status text not null default 'available' check (status in ('available', 'reserved', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists saved_properties (
  user_id text not null,
  property_id uuid not null references properties(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, property_id)
);

create table if not exists property_site_visits (
  id uuid primary key,
  property_id uuid not null references properties(id) on delete cascade,
  visitor_user_id text not null,
  visitor_name text not null,
  visitor_phone text not null,
  visit_date date not null,
  slot text not null,
  mode text not null check (mode in ('in-person', 'video-walkthrough')),
  status text not null default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists property_enquiries (
  id uuid primary key,
  property_id uuid not null references properties(id) on delete cascade,
  sender_user_id text not null,
  sender_name text not null,
  sender_phone text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists premium_cart_items (
  id uuid primary key,
  user_id text not null,
  plan_id text not null check (plan_id in ('elite-buyer', 'elite-seller', 'business-pro', 'developer-pack', 'featured-boost')),
  target_id text,
  qty integer not null default 1 check (qty between 1 and 10),
  created_at timestamptz not null default now()
);

create table if not exists premium_orders (
  id text primary key,
  user_id text not null,
  items_json text not null,
  subtotal integer not null,
  gst integer not null,
  total integer not null,
  payment_method text not null,
  status text not null default 'simulated-paid',
  created_at timestamptz not null default now()
);

create table if not exists premium_subscriptions (
  id uuid primary key,
  user_id text not null,
  plan_id text not null,
  plan_name text not null,
  price integer not null,
  cadence text not null,
  status text not null check (status in ('active', 'cancelled', 'expired')),
  renews_on date not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_marketplace_listings_city_status on marketplace_listings(city, status);
create index if not exists idx_properties_city_status on properties(city, status);
create index if not exists idx_site_visits_property_date on property_site_visits(property_id, visit_date);
create index if not exists idx_agency_deals_user_status on agency_deals(user_id, status);
