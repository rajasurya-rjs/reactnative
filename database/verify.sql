-- =====================================================================
-- CampusStore - Assignment 8: verify grants, RLS and policies (read-only)
-- Note: SQL Editor runs as a privileged role, so a SELECT working here does
-- NOT prove the public API can read. These queries inspect what the anon and
-- authenticated roles are allowed to do; Postman proves it over HTTP.
-- =====================================================================

-- V1. RLS is enabled on both tables (expected: rowsecurity = true twice)
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename;

-- V2. Existing policies (expected: exactly two, both cmd = SELECT, roles {anon,authenticated})
SELECT tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename, policyname;

-- V3. Effective privileges (expected: can_select true, every write false)
SELECT r.role_name, t.table_name,
  has_table_privilege(r.role_name, t.table_name, 'SELECT') AS can_select,
  has_table_privilege(r.role_name, t.table_name, 'INSERT') AS can_insert,
  has_table_privilege(r.role_name, t.table_name, 'UPDATE') AS can_update,
  has_table_privilege(r.role_name, t.table_name, 'DELETE') AS can_delete,
  has_table_privilege(r.role_name, t.table_name, 'TRUNCATE') AS can_truncate
FROM (VALUES ('anon'), ('authenticated')) AS r(role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t(table_name)
ORDER BY r.role_name, t.table_name;

-- V4. Raw grant rows for client roles (expected: only SELECT)
SELECT grantee, table_name, privilege_type
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND table_name IN ('category', 'products')
  AND grantee IN ('anon', 'authenticated', 'PUBLIC')
ORDER BY grantee, table_name, privilege_type;

-- V5. No column-level write grants sneaking around the table-level revoke (expected: 0 rows)
SELECT grantee, table_name, column_name, privilege_type
FROM information_schema.column_privileges
WHERE table_schema = 'public'
  AND table_name IN ('category', 'products')
  AND grantee IN ('anon', 'authenticated', 'PUBLIC')
  AND privilege_type <> 'SELECT';

-- V6. Behaviour test as the anon role, rolled back (no data changes).
--     Expected: reads work; UPDATE fails with "permission denied for table products".
BEGIN;
SET LOCAL ROLE anon;
SELECT count(*) AS anon_visible_categories FROM public.category;
SELECT count(*) AS anon_visible_products   FROM public.products;
DO $$
BEGIN
  UPDATE public.products SET price = price WHERE id = (SELECT min(id) FROM public.products);
  RAISE EXCEPTION 'FAIL: anon was allowed to UPDATE products';
EXCEPTION WHEN insufficient_privilege THEN
  RAISE NOTICE 'PASS: anon UPDATE denied (%)', SQLERRM;
END $$;
DO $$
BEGIN
  INSERT INTO public.products (name, image, quantity, price, category_id)
  VALUES ('Guest Inserted Item', 'https://example.com/x.png', '1 pc', 1, 1);
  RAISE EXCEPTION 'FAIL: anon was allowed to INSERT products';
EXCEPTION WHEN insufficient_privilege THEN
  RAISE NOTICE 'PASS: anon INSERT denied (%)', SQLERRM;
END $$;
DO $$
BEGIN
  DELETE FROM public.category WHERE id = -1;
  RAISE EXCEPTION 'FAIL: anon was allowed to DELETE categories';
EXCEPTION WHEN insufficient_privilege THEN
  RAISE NOTICE 'PASS: anon DELETE denied (%)', SQLERRM;
END $$;
ROLLBACK;
