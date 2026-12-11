-- =====================================================================
-- CampusStore - Assignment 6: controlled constraint tests
-- Every test runs inside ONE transaction that is rolled back at the end,
-- so nothing is left behind in the database.
-- Each DO block expects a specific error and prints PASS when it occurs;
-- if the bad write were accepted, the block raises 'FAIL ...' instead.
-- =====================================================================

BEGIN;

-- Scratch data used only inside this transaction
INSERT INTO public.category (name, image)
VALUES ('ZZ Constraint Test Aisle', 'https://example.com/test.png');

-- T1: a new category row receives a generated id
DO $$
DECLARE new_id bigint;
BEGIN
  SELECT id INTO new_id FROM public.category WHERE name = 'ZZ Constraint Test Aisle';
  IF new_id IS NULL THEN RAISE EXCEPTION 'FAIL T1: no generated id'; END IF;
  RAISE NOTICE 'PASS T1: generated category id = %', new_id;
END $$;

-- T2: negative price is rejected by CHECK (price >= 0)
DO $$
BEGIN
  INSERT INTO public.products (name, image, quantity, price, category_id)
  SELECT 'Negative Price Pen', 'https://example.com/p.png', '1 pc', -5, id
  FROM public.category WHERE name = 'ZZ Constraint Test Aisle';
  RAISE EXCEPTION 'FAIL T2: negative price was accepted';
EXCEPTION WHEN check_violation THEN
  RAISE NOTICE 'PASS T2: negative price rejected (%)', SQLERRM;
END $$;

-- T3: a product pointing at a category that does not exist is rejected (no orphans)
DO $$
BEGIN
  INSERT INTO public.products (name, image, quantity, price, category_id)
  VALUES ('Orphan Highlighter', 'https://example.com/p.png', '1 pc', 20, 999999999);
  RAISE EXCEPTION 'FAIL T3: orphan product was accepted';
EXCEPTION WHEN foreign_key_violation THEN
  RAISE NOTICE 'PASS T3: invalid category_id rejected (%)', SQLERRM;
END $$;

-- T4: required fields cannot be NULL (product name, category name/image, product category_id)
DO $$
BEGIN
  INSERT INTO public.products (name, image, quantity, price, category_id)
  SELECT NULL, 'https://example.com/p.png', '1 pc', 10, id
  FROM public.category WHERE name = 'ZZ Constraint Test Aisle';
  RAISE EXCEPTION 'FAIL T4a: NULL product name was accepted';
EXCEPTION WHEN not_null_violation THEN
  RAISE NOTICE 'PASS T4a: NULL product name rejected';
END $$;

DO $$
BEGIN
  INSERT INTO public.category (name, image) VALUES ('ZZ No Image Aisle', NULL);
  RAISE EXCEPTION 'FAIL T4b: NULL category image was accepted';
EXCEPTION WHEN not_null_violation THEN
  RAISE NOTICE 'PASS T4b: NULL category image rejected';
END $$;

DO $$
BEGIN
  INSERT INTO public.products (name, image, quantity, price, category_id)
  VALUES ('No Category Mug', 'https://example.com/p.png', '1 pc', 10, NULL);
  RAISE EXCEPTION 'FAIL T4c: NULL category_id was accepted';
EXCEPTION WHEN not_null_violation THEN
  RAISE NOTICE 'PASS T4c: NULL category_id rejected';
END $$;

-- T5: duplicate category name is rejected by UNIQUE
DO $$
BEGIN
  INSERT INTO public.category (name, image) VALUES ('ZZ Constraint Test Aisle', 'https://example.com/x.png');
  RAISE EXCEPTION 'FAIL T5: duplicate category name was accepted';
EXCEPTION WHEN unique_violation THEN
  RAISE NOTICE 'PASS T5: duplicate category name rejected';
END $$;

-- T6: negative stock is rejected by CHECK (stock >= 0)
DO $$
BEGIN
  INSERT INTO public.products (name, image, quantity, price, stock, category_id)
  SELECT 'Negative Stock Folder', 'https://example.com/p.png', '1 pc', 10, -1, id
  FROM public.category WHERE name = 'ZZ Constraint Test Aisle';
  RAISE EXCEPTION 'FAIL T6: negative stock was accepted';
EXCEPTION WHEN check_violation THEN
  RAISE NOTICE 'PASS T6: negative stock rejected';
END $$;

-- T7: deleting a category that still has products is blocked (ON DELETE RESTRICT)
INSERT INTO public.products (name, image, quantity, price, category_id)
SELECT 'Valid Test Eraser', 'https://example.com/p.png', '2 pcs', 15, id
FROM public.category WHERE name = 'ZZ Constraint Test Aisle';

DO $$
DECLARE p_stock int; p_available boolean; p_id bigint;
BEGIN
  SELECT id, stock, is_available INTO p_id, p_stock, p_available
  FROM public.products WHERE name = 'Valid Test Eraser';
  RAISE NOTICE 'PASS T7a: valid product inserted with generated id %, default stock %, default is_available %',
    p_id, p_stock, p_available;
  DELETE FROM public.category WHERE name = 'ZZ Constraint Test Aisle';
  RAISE EXCEPTION 'FAIL T7b: category with products was deleted';
EXCEPTION WHEN foreign_key_violation THEN
  RAISE NOTICE 'PASS T7b: delete of referenced category blocked (%)', SQLERRM;
END $$;

ROLLBACK;  -- undo the scratch category and product

-- Confirm nothing was left behind (expected: 0)
SELECT count(*) AS leftover_test_rows
FROM public.category WHERE name LIKE 'ZZ %';
