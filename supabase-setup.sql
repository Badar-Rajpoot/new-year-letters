-- Run once in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.letters (
 id uuid primary key default gen_random_uuid(),
 recipient text not null check (char_length(btrim(recipient)) between 1 and 80),
 theme text not null check (theme in ('violet','literary','vintage','drive','nordic','journal','desi','finale','art')),
 encrypted_payload jsonb not null,
 created_at timestamptz not null default now(),
 constraint encrypted_payload_shape check (
  encrypted_payload->>'kdf' = 'PBKDF2-SHA256' and encrypted_payload->>'cipher' = 'AES-256-GCM' and
  (encrypted_payload->>'iterations')::int = 310000 and length(coalesce(encrypted_payload->>'ciphertext','')) between 1 and 40000 and
  length(coalesce(encrypted_payload->>'salt','')) = 24 and length(coalesce(encrypted_payload->>'iv','')) = 16 and
  encrypted_payload->>'theme' = theme and encrypted_payload->>'recipient' = recipient
 )
);
alter table public.letters enable row level security;
create policy "Public can read letter cards and encrypted payloads" on public.letters for select to anon using (true);
create policy "Public can publish encrypted letters" on public.letters for insert to anon with check (char_length(btrim(recipient)) between 1 and 80);
grant select, insert on public.letters to anon;
