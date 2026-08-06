-- Supabase schema for KlinGhana IoT smart bins

-- 1. User profile table linked to Supabase auth.users
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'user',
  phone text,
  address text,
  latitude double precision,
  longitude double precision,
  is_active boolean not null default true,
  metadata jsonb default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_role_idx on profiles(role);
create index if not exists profiles_location_idx on profiles(latitude, longitude);

-- 2. IoT devices table
create table if not exists iot_devices (
  id uuid primary key default gen_random_uuid(),
  device_uid text unique not null,
  name text,
  description text,
  firmware_version text,
  status text,
  battery_level numeric,
  last_seen timestamptz,
  metadata jsonb default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Waste bins table with location and telemetry columns
create table if not exists waste_bins (
  id uuid primary key default gen_random_uuid(),
  public_id text unique,
  name text not null,
  description text,
  external_id text unique,
  device_id uuid references iot_devices(id) on delete set null,
  location_name text,
  address text,
  zone text,
  latitude double precision,
  longitude double precision,
  capacity_liters integer not null default 240,
  fill_level integer not null default 0,
  fill_percentage integer generated always as (round(100.0 * fill_level / nullif(capacity_liters, 0))) stored,
  temperature numeric,
  humidity numeric,
  battery_level numeric,
  status text not null default 'Normal',
  assigned_user_id uuid references profiles(id) on delete set null,
  assigned_user_name text,
  assigned_user_contact text,
  last_reported_at timestamptz,
  metadata jsonb default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists waste_bins_location_idx on waste_bins(latitude, longitude);
create index if not exists waste_bins_status_idx on waste_bins(status);
create index if not exists waste_bins_assigned_user_idx on waste_bins(assigned_user_id);

-- 4. Bin telemetry table for raw IoT reports
create table if not exists bin_telemetry (
  id uuid primary key default gen_random_uuid(),
  bin_id uuid references waste_bins(id) on delete cascade,
  device_id uuid references iot_devices(id) on delete set null,
  reported_at timestamptz not null default now(),
  fill_level integer not null,
  temperature numeric,
  humidity numeric,
  battery_level numeric,
  latitude double precision,
  longitude double precision,
  status text,
  payload jsonb default '{}',
  created_at timestamptz not null default now()
);

create index if not exists bin_telemetry_bin_idx on bin_telemetry(bin_id);
create index if not exists bin_telemetry_reported_at_idx on bin_telemetry(reported_at desc);

-- 5. Collections history for bin emptying events
create table if not exists bin_collections (
  id uuid primary key default gen_random_uuid(),
  bin_id uuid references waste_bins(id) on delete cascade,
  collected_by uuid references profiles(id) on delete set null,
  collected_at timestamptz not null default now(),
  fill_level_before integer,
  fill_level_after integer,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists bin_collections_bin_idx on bin_collections(bin_id);
create index if not exists bin_collections_collected_by_idx on bin_collections(collected_by);
