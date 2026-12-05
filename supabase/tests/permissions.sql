-- Run on a disposable development database AFTER the initial migration.
-- All test fixtures and writes are rolled back, including Auth users.
begin;

insert into auth.users(id, email, raw_user_meta_data) values
  ('10000000-0000-4000-8000-000000000001', 'campus-admin-test@example.invalid', '{}'),
  ('10000000-0000-4000-8000-000000000002', 'campus-student-test@example.invalid', '{"role":"admin"}'),
  ('10000000-0000-4000-8000-000000000003', 'campus-other-test@example.invalid', '{}');

update public.profiles set role = 'admin' where id = '10000000-0000-4000-8000-000000000001';

insert into public.reports(id, owner_id, category_id, item_name, report_type, location, report_date, contact) values
  ('20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000003', 'electronics', 'Other student item', 'found', 'Library', current_date, 'test@example.invalid'),
  ('20000000-0000-4000-8000-000000000002', null, 'electronics', 'Ownerless item', 'lost', 'Library', current_date, 'test@example.invalid');

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000002', true);

do $$
declare
  affected integer;
  own_report uuid;
begin
  if (select role from public.profiles where id = auth.uid()) <> 'student' then
    raise exception 'Sign-up metadata granted an administrative role';
  end if;
  if (select count(*) from public.profiles) <> 1 then
    raise exception 'Student can read unrelated profiles';
  end if;
  if (select count(*) from public.reports where id in ('20000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000002')) <> 2 then
    raise exception 'Student cannot browse the general catalog';
  end if;
  if not exists (select 1 from public.categories where id = 'electronics') then
    raise exception 'Student cannot read categories';
  end if;

  insert into public.reports(category_id, item_name, report_type, location, report_date, contact)
    values ('electronics', 'Student item', 'lost', 'Library', current_date, 'test@example.invalid')
    returning id into own_report;
  if not exists (select 1 from public.reports where id = own_report and owner_id = auth.uid()) then
    raise exception 'Student report did not receive the authenticated owner';
  end if;

  update public.reports set item_name = 'Edited own item' where id = own_report;
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'Student could not edit own report'; end if;

  update public.reports set item_name = 'Forbidden edit' where id in ('20000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000002');
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'Student edited another or ownerless report'; end if;

  delete from public.reports where id = own_report;
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'Student deleted a report'; end if;

  begin
    update public.reports set status = 'claimed' where id = own_report;
    raise exception 'Student changed claim status';
  exception when insufficient_privilege then null;
  end;
  begin
    update public.reports set owner_id = '10000000-0000-4000-8000-000000000003' where id = own_report;
    raise exception 'Student transferred ownership';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.reports(owner_id, category_id, item_name, report_type, location, report_date, contact)
      values ('10000000-0000-4000-8000-000000000003', 'electronics', 'Forged owner', 'lost', 'Library', current_date, 'test@example.invalid');
    raise exception 'Student forged report ownership';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.reports(category_id, item_name, report_type, status, location, report_date, contact)
      values ('electronics', 'Forged claim', 'found', 'claimed', 'Library', current_date, 'test@example.invalid');
    raise exception 'Student created an already claimed report';
  exception when insufficient_privilege then null;
  end;
  begin
    update public.profiles set role = 'admin' where id = auth.uid();
    raise exception 'Student promoted their role';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.categories(id, name, description) values ('permission-test', 'Test', 'Test');
    raise exception 'Student created a category';
  exception when insufficient_privilege then null;
  end;
  update public.categories set name = 'Forbidden edit' where id = 'electronics';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'Student edited a category'; end if;
  delete from public.categories where id = 'electronics';
  get diagnostics affected = row_count;
  if affected <> 0 then raise exception 'Student deleted a category'; end if;
end;
$$;

select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);

do $$
declare
  affected integer;
begin
  if not private.is_admin() then raise exception 'Admin role was not recognized'; end if;

  update public.reports set status = 'claimed' where id = '20000000-0000-4000-8000-000000000001';
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'Admin could not manage claims'; end if;
  update public.reports set status = 'open' where id = '20000000-0000-4000-8000-000000000001';
  if not exists (select 1 from public.reports where id = '20000000-0000-4000-8000-000000000001' and report_type = 'found' and status = 'open') then
    raise exception 'Unclaim did not preserve original report type';
  end if;

  insert into public.categories(id, name, description) values ('permission-test', 'Test', 'Test');
  update public.categories set name = 'Updated Test' where id = 'permission-test';
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'Admin could not edit category'; end if;
  delete from public.categories where id = 'permission-test';
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'Admin could not delete unused category'; end if;

  begin
    delete from public.categories where id = 'electronics';
    raise exception 'Category deletion broke existing report relationships';
  exception when foreign_key_violation or sqlstate '23001' then null;
  end;

  delete from public.reports where id = '20000000-0000-4000-8000-000000000001';
  get diagnostics affected = row_count;
  if affected <> 1 then raise exception 'Admin could not delete report'; end if;
end;
$$;

reset role;
set local role anon;

do $$
begin
  begin
    perform 1 from public.reports;
    raise exception 'Anonymous user can access report contact information';
  exception when insufficient_privilege then null;
  end;
end;
$$;

reset role;
rollback;
