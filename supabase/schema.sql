-- Jalankan SQL ini di Supabase SQL Editor untuk membuat tabel RSVP dan Ucapan

create extension if not exists "pgcrypto";

create table if not exists public.rsvp_responses (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  attendance text not null check (attendance in ('hadir', 'tidak_hadir')),
  guest_count integer not null default 1 check (guest_count >= 1 and guest_count <= 10),
  created_at timestamptz not null default now()
);

create table if not exists public.wedding_wishes (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.rsvp_responses enable row level security;
alter table public.wedding_wishes enable row level security;

-- Policy publik untuk membaca & mengirim RSVP dan Ucapan
create policy "Public can insert rsvp"
  on public.rsvp_responses for insert
  with check (true);

create policy "Public can read rsvp count"
  on public.rsvp_responses for select
  using (true);

create policy "Public can read wishes"
  on public.wedding_wishes for select
  using (true);

create policy "Public can insert wishes"
  on public.wedding_wishes for insert
  with check (true);
