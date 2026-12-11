-- =====================================================================
-- CampusStore - Assignment 8: read-only Data API (grants + RLS policies)
-- Run in Supabase SQL Editor after schema.sql and seed.sql.
-- Safe to re-run: grants/revokes are idempotent and each policy is only
-- created if a policy with that name does not already exist.
--
-- Three separate layers:
--   1. Table exposure (Data API settings): can the API see the table at all?
--   2. Operation privileges (GRANT/REVOKE): which operations (SELECT,
--      INSERT, UPDATE, DELETE) may a role run on the table?
--   3. Row policies (RLS): for an allowed operation, which rows can it see?
-- A request needs all three. Here: anon + authenticated get SELECT only,
-- and RLS shows every category but only products where is_available = true.
-- =====================================================================

-- 1) Remove every table privilege from client roles first (including any
--    automatic grants a project may have given to new tables)...
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
  FROM PUBLIC, anon, authenticated;

--    ...and from the identity sequences (clients never insert, so they need none)
REVOKE ALL PRIVILEGES ON SEQUENCE public.category_id_seq, public.products_id_seq
  FROM PUBLIC, anon, authenticated;

-- 2) Grant back read-only access
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

-- 3) Keep RLS on (already enabled in schema.sql; repeating it is harmless)
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 4) SELECT-only policies, created once. No INSERT/UPDATE/DELETE policies exist.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'category'
      AND policyname = 'Public can read campus categories'
  ) THEN
    CREATE POLICY "Public can read campus categories"
      ON public.category
      FOR SELECT
      TO anon, authenticated
      USING (true);                  -- every category is intentionally public
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'products'
      AND policyname = 'Public can read available campus products'
  ) THEN
    CREATE POLICY "Public can read available campus products"
      ON public.products
      FOR SELECT
      TO anon, authenticated
      USING (is_available = true);   -- hidden products disappear from public reads
  END IF;
END $$;

-- 5) Verification queries are in database/verify.sql
