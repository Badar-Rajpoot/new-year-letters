-- Run this migration once in Supabase Dashboard > SQL Editor.
-- Adds creator-only edit/delete permissions for letters published after this update.
alter table public.letters add column if not exists owner_token_hash text;

create or replace function public.manage_letter(
 p_id uuid,
 p_token text,
 p_recipient text default null,
 p_theme text default null,
 p_encrypted_payload jsonb default null,
 p_delete boolean default false
) returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
 if p_token is null or length(p_token) < 32 then return false; end if;
 if not exists(select 1 from public.letters where id=p_id and owner_token_hash=encode(digest(p_token,'sha256'),'hex')) then
  return false;
 end if;
 if p_delete then
  delete from public.letters where id=p_id;
  return true;
 end if;
 if p_recipient is null or char_length(btrim(p_recipient)) not between 1 and 80
   or p_theme is null or p_theme not in ('violet','literary','vintage','drive','nordic','journal','desi','finale','art')
   or p_encrypted_payload is null then return false; end if;
 update public.letters set recipient=btrim(p_recipient),theme=p_theme,encrypted_payload=p_encrypted_payload
 where id=p_id;
 return true;
end;
$$;

grant execute on function public.manage_letter(uuid,text,text,text,jsonb,boolean) to anon;
