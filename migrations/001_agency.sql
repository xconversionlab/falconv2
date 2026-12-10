create table if not exists agency_applications (
  user_id text primary key,
  name text not null,
  phone text not null,
  city text not null,
  experience text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','suspended')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
create table if not exists agency_deals (
  id uuid primary key,
  user_id text not null references agency_applications(user_id),
  title text not null,
  direction text not null check (direction in ('buy','sell')),
  amount integer not null check (amount > 0),
  status text not null default 'submitted' check (status in ('submitted','accepted','completed','declined')),
  created_at timestamptz not null default now()
);
