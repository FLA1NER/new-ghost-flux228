-- Users table
create table if not exists users (
  id bigint primary key,
  username text,
  stars_balance integer default 0,
  created_at timestamptz default now(),
  last_seen timestamptz,
  last_bonus_claim timestamptz
);

-- Inventory table
create table if not exists inventory (
  id bigserial primary key,
  user_id bigint references users(id) on delete cascade,
  gift_type text,
  gift_price integer,
  acquired_at timestamptz default now(),
  is_withdrawn boolean default false,
  is_sold boolean default false
);

-- Transactions table
create table if not exists transactions (
  id bigserial primary key,
  user_id bigint references users(id) on delete cascade,
  type text,
  amount integer,
  meta jsonb,
  created_at timestamptz default now()
);

-- Withdraw requests
create table if not exists withdraw_requests (
  id bigserial primary key,
  user_id bigint references users(id) on delete cascade,
  inventory_id bigint references inventory(id) on delete cascade,
  status text default 'pending',
  requested_at timestamptz default now(),
  processed_at timestamptz,
  admin_id bigint
);

-- Admin actions log
create table if not exists admin_actions (
  id bigserial primary key,
  admin_id bigint,
  action text,
  meta jsonb,
  created_at timestamptz default now()
);
