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
