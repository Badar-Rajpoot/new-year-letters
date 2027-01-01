-- Creator-only management for community letters.
-- Run once in Supabase Dashboard > SQL Editor AFTER deploying the matching website update.
-- Existing letters without owner_token_hash remain readable but cannot be managed automatically.

alter table public.letters add column if not exists owner_token_hash text;

-- Do not expose the ownership hash through the public REST API.
revoke all on public.letters from anon;
grant select (id, recipient, theme, created_at, encrypted_payload) on public.letters to anon;
grant insert (recipient, theme, encrypted_payload, owner_token_hash) on public.letters to anon;

drop function if exists public.manage_letter(uuid,text,text,text,jsonb,boolean);

create or replace function public.manage_letter(
 p_id uuid,
 p_token text,
 p_action text,
 p_recipient text default null,
 p_theme text default null,
 p_encrypted_payload jsonb default null
) returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
 v_hash text;
begin
 if p_id is null or p_token is null or length(p_token) < 40 then
  return false;
 end if;

 v_hash := encode(extensions.digest(convert_to(p_token, 'UTF8'), 'sha256'), 'hex');

 if not exists (
  select 1 from public.letters
  where id = p_id and owner_token_hash = v_hash
 ) then
  return false;
 end if;

 if p_action = 'verify' then
  return true;
 elsif p_action = 'delete' then
  delete from public.letters where id = p_id and owner_token_hash = v_hash;
  return found;
 elsif p_action = 'edit' then
  if p_recipient is null
     or char_length(btrim(p_recipient)) not between 1 and 80
     or p_theme is null
     or p_theme not in ('violet','literary','vintage','drive','nordic','journal','desi','finale','art')
     or p_encrypted_payload is null
     or p_encrypted_payload->>'kdf' <> 'PBKDF2-SHA256'
     or p_encrypted_payload->>'cipher' <> 'AES-256-GCM'
     or (p_encrypted_payload->>'iterations')::int <> 310000
     or p_encrypted_payload->>'recipient' <> btrim(p_recipient)
     or p_encrypted_payload->>'theme' <> p_theme
     or length(coalesce(p_encrypted_payload->>'ciphertext','')) not between 1 and 40000
     or length(coalesce(p_encrypted_payload->>'salt','')) <> 24
     or length(coalesce(p_encrypted_payload->>'iv','')) <> 16 then
    return false;
  end if;

  update public.letters
  set recipient = btrim(p_recipient),
      theme = p_theme,
      encrypted_payload = p_encrypted_payload
  where id = p_id and owner_token_hash = v_hash;
  return found;
 end if;

 return false;
end;
$$;

revoke all on function public.manage_letter(uuid,text,text,text,text,jsonb) from public;
grant execute on function public.manage_letter(uuid,text,text,text,text,jsonb) to anon;
