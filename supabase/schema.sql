create extension if not exists "pgcrypto";

create table if not exists public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company_name text,
  email text not null,
  phone text,
  subject text,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_leads_created_at
  on public.contact_leads (created_at desc);

create table if not exists public.chatbot_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text not null,
  phone text,
  requirement text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_chatbot_leads_created_at
  on public.chatbot_leads (created_at desc);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

create index if not exists idx_newsletter_subscribers_created_at
  on public.newsletter_subscribers (created_at desc);

alter table public.contact_leads enable row level security;
alter table public.chatbot_leads enable row level security;
alter table public.newsletter_subscribers enable row level security;
