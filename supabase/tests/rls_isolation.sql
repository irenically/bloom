-- Run in an isolated project with an administrator connection. All fixtures roll back.
begin;
insert into auth.users(id) values
  ('00000000-0000-4000-8000-0000000000a1'),
  ('00000000-0000-4000-8000-0000000000b2');
insert into storage.objects(id,bucket_id,name) values
  ('00000000-0000-4000-8000-0000000000f1','progress-photos','00000000-0000-4000-8000-0000000000a1/private.jpg');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-0000000000a1',true);
insert into public.programs(id,user_id,title) values
  ('00000000-0000-4000-8000-0000000000c1','00000000-0000-4000-8000-0000000000a1','Owner A program');
insert into public.goals(id,user_id,program_id,title) values
  ('00000000-0000-4000-8000-0000000000d1','00000000-0000-4000-8000-0000000000a1','00000000-0000-4000-8000-0000000000c1','Owner A goal');
do $$ begin
  if (select count(*) from public.programs) <> 1 then raise exception 'Owner A cannot read own program'; end if;
  if (select count(*) from public.audit_events where entity_type='programs') <> 1 then raise exception 'Owner A cannot read own audit'; end if;
  if (select count(*) from storage.objects where bucket_id='progress-photos') <> 1 then raise exception 'Owner A cannot read own photo'; end if;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-0000000000b2',true);
do $$ declare affected integer; begin
  if (select count(*) from public.programs) <> 0 then raise exception 'Cross-owner program read'; end if;
  if (select count(*) from public.goals) <> 0 then raise exception 'Cross-owner goal read'; end if;
  if (select count(*) from public.audit_events) <> 0 then raise exception 'Cross-owner audit read'; end if;
  if (select count(*) from storage.objects where bucket_id='progress-photos') <> 0 then raise exception 'Cross-owner photo read'; end if;
  update public.programs set title='tampered' where id='00000000-0000-4000-8000-0000000000c1';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'Cross-owner update'; end if;
  delete from public.programs where id='00000000-0000-4000-8000-0000000000c1';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'Cross-owner delete'; end if;
  begin
    insert into public.goals(user_id,program_id,title) values ('00000000-0000-4000-8000-0000000000b2','00000000-0000-4000-8000-0000000000c1','Invalid cross-owner goal');
    raise exception 'Cross-owner relationship accepted';
  exception when foreign_key_violation then null; end;
  begin
    insert into storage.objects(bucket_id,name) values ('progress-photos','00000000-0000-4000-8000-0000000000a1/forged.jpg');
    raise exception 'Cross-owner photo upload accepted';
  exception when insufficient_privilege then null; end;
end $$;
rollback;
