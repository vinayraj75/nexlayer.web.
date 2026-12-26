-- NexLayer website — Supabase schema for contact enquiries.
-- Run this once in the Supabase SQL editor.

create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 120),
  email       text not null check (char_length(email) <= 200),
  company     text check (char_length(company) <= 160),
  topic       text not null,
  message     text not null check (char_length(message) between 10 and 5000)
);

-- Lock the table down: the website writes with the service-role key on the
-- server only, which bypasses RLS. With RLS on and NO policies, the public
-- (anon) key can neither read nor write enquiries.
alter table public.contact_messages enable row level security;
