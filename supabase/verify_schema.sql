-- Read-only checks to run after applying the initial migration.
select table_name
from information_schema.tables
where table_schema = 'public' and table_name in ('profiles', 'reports', 'categories')
order by table_name;

select conrelid::regclass as source_table, confrelid::regclass as referenced_table,
       pg_get_constraintdef(oid) as relationship
from pg_constraint
where contype = 'f'
  and conrelid in ('public.profiles'::regclass, 'public.reports'::regclass)
order by 1, 3;

select relname as table_name, relrowsecurity as rls_enabled
from pg_class
where oid in ('public.profiles'::regclass, 'public.categories'::regclass, 'public.reports'::regclass)
order by relname;

select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public' and tablename in ('profiles', 'categories', 'reports')
order by tablename, cmd;

select id, name, theme from public.categories order by id;
