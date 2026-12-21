-- AiStack database schema (Neon Postgres, project "aistack").
-- Applied once with the Neon console/MCP; keep this file in sync with any change.

-- Better Auth core tables (better-auth 1.7).
create table "user" ("id" text not null primary key, "name" text not null, "email" text not null unique, "emailVerified" boolean not null, "image" text, "createdAt" timestamptz default current_timestamp not null, "updatedAt" timestamptz default current_timestamp not null);
create table "session" ("id" text not null primary key, "expiresAt" timestamptz not null, "token" text not null unique, "createdAt" timestamptz default current_timestamp not null, "updatedAt" timestamptz not null, "ipAddress" text, "userAgent" text, "userId" text not null references "user" ("id") on delete cascade);
create table "account" ("id" text not null primary key, "accountId" text not null, "providerId" text not null, "userId" text not null references "user" ("id") on delete cascade, "accessToken" text, "refreshToken" text, "idToken" text, "accessTokenExpiresAt" timestamptz, "refreshTokenExpiresAt" timestamptz, "scope" text, "password" text, "createdAt" timestamptz default current_timestamp not null, "updatedAt" timestamptz not null);
create table "verification" ("id" text not null primary key, "identifier" text not null, "value" text not null, "expiresAt" timestamptz not null, "createdAt" timestamptz default current_timestamp not null, "updatedAt" timestamptz default current_timestamp not null);
create index "session_userId_idx" on "session" ("userId");
create index "account_userId_idx" on "account" ("userId");
create index "verification_identifier_idx" on "verification" ("identifier");

-- Items a user saved from the catalog.
create table "saved_item" (
  "id" bigint generated always as identity primary key,
  "user_id" text not null references "user" ("id") on delete cascade,
  "kind" text not null,
  "slug" text not null,
  "created_at" timestamptz not null default now(),
  unique ("user_id", "kind", "slug")
);
create index "saved_item_user_created_idx" on "saved_item" ("user_id", "created_at" desc);

-- Likes on catalog items (one per user per item).
create table "item_like" (
  "id" bigint generated always as identity primary key,
  "user_id" text not null references "user" ("id") on delete cascade,
  "kind" text not null,
  "slug" text not null,
  "created_at" timestamptz not null default now(),
  unique ("user_id", "kind", "slug")
);
create index "item_like_item_idx" on "item_like" ("kind", "slug");
create index "saved_item_item_idx" on "saved_item" ("kind", "slug");

-- ---------- Admin (see src/app/admin) ----------

-- Better Auth admin plugin fields.
alter table "user" add column if not exists "role" text not null default 'user';
alter table "user" add column if not exists "banned" boolean not null default false;
alter table "user" add column if not exists "banReason" text;
alter table "user" add column if not exists "banExpires" timestamptz;
alter table "session" add column if not exists "impersonatedBy" text;

-- Changes an admin made to a catalog item from the repo: hide it, feature it, or edit its text.
-- Null columns keep the repo value.
create table if not exists "resource_override" (
  "kind" text not null,
  "slug" text not null,
  "hidden" boolean not null default false,
  "featured" boolean,
  "title" text,
  "summary" text,
  "category" text,
  "tags" text[],
  "updated_by" text references "user" ("id") on delete set null,
  "updated_at" timestamptz not null default now(),
  primary key ("kind", "slug")
);

-- Items added from the admin panel. "data" holds the kind-specific fields (prompt, content, html, ...).
create table if not exists "custom_resource" (
  "kind" text not null,
  "slug" text not null,
  "title" text not null,
  "summary" text not null,
  "category" text not null,
  "tags" text[] not null default '{}',
  "data" jsonb not null default '{}',
  "published" boolean not null default true,
  "featured" boolean not null default false,
  "created_by" text references "user" ("id") on delete set null,
  "created_at" timestamptz not null default now(),
  "updated_at" timestamptz not null default now(),
  primary key ("kind", "slug")
);

-- What signed-in users do with items: view, copy.
create table if not exists "item_event" (
  "id" bigint generated always as identity primary key,
  "user_id" text not null references "user" ("id") on delete cascade,
  "kind" text not null,
  "slug" text not null,
  "type" text not null,
  "created_at" timestamptz not null default now()
);
create index if not exists "item_event_created_idx" on "item_event" ("created_at" desc);
create index if not exists "item_event_user_idx" on "item_event" ("user_id", "created_at" desc);
create index if not exists "item_event_item_idx" on "item_event" ("kind", "slug", "type");

-- Recycle bin: deleted_at set = in the bin (off the site, restorable);
-- purged = deleted for good (repo items stay out of the catalog and the admin panel).
alter table "resource_override" add column if not exists "deleted_at" timestamptz;
alter table "resource_override" add column if not exists "purged" boolean not null default false;

-- Admin PIN attempts (used for the PIN lockout).
create table if not exists "admin_audit" (
  "id" bigint generated always as identity primary key,
  "actor_id" text references "user" ("id") on delete set null,
  "action" text not null,
  "target" text,
  "meta" jsonb not null default '{}',
  "created_at" timestamptz not null default now()
);
create index if not exists "admin_audit_created_idx" on "admin_audit" ("created_at" desc);
create index if not exists "user_created_idx" on "user" ("createdAt" desc);
create index if not exists "saved_item_created_idx" on "saved_item" ("created_at" desc);
create index if not exists "item_like_created_idx" on "item_like" ("created_at" desc);

-- IP addresses of banned users. Sign-ins from these addresses are refused, so a
-- banned person can't come back with a new account.
create table if not exists "banned_ip" (
  "ip" text primary key,
  "user_id" text references "user" ("id") on delete set null,
  "reason" text,
  "created_at" timestamptz not null default now()
);
