-- =====================================================================
-- CampusStore - Assignment 7: SQL query exercises
-- Run after schema.sql and seed.sql. Everything here is read-only except
-- Q8, which is one targeted UPDATE of a single row (safe to re-run).
-- The actual results from my Supabase project are recorded in
-- docs/evidence/assignment-7/query-results.md.
-- =====================================================================

-- Q1. List all categories
SELECT id, name, image, created_at
FROM public.category
ORDER BY id;

-- Q2. List all products
SELECT id, name, category_id, quantity, price, stock, is_available
FROM public.products
ORDER BY id;

-- Q3. Products belonging to one selected category (looked up by name, not a guessed id)
SELECT p.id, p.name, p.quantity, p.price
FROM public.products AS p
WHERE p.category_id = (SELECT id FROM public.category WHERE name = 'Study Gear')
ORDER BY p.id;

-- Q4. Case-insensitive partial name search: 'BOTTLE' also matches 'Bottle' and 'bottle'
SELECT id, name, price
FROM public.products
WHERE name ILIKE '%BOTTLE%'
ORDER BY id;

-- Q5a. Products priced below ₹100, cheapest first
SELECT id, name, price
FROM public.products
WHERE price < 100
ORDER BY price ASC, id ASC;

-- Q5b. All products sorted by ascending price
SELECT id, name, price
FROM public.products
ORDER BY price ASC, id ASC;

-- Q6. JOIN: every product with its category name
SELECT p.id, p.name AS product_name, c.name AS category_name, p.price
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
ORDER BY c.name, p.name;

-- Q7. Count products per category, INCLUDING categories with zero products.
--     LEFT JOIN keeps a category even when no product matches; COUNT(p.id)
--     counts only real product rows, so an empty category shows 0.
SELECT c.id, c.name, COUNT(p.id) AS product_count
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- Q7b. Proof that an empty category is counted as 0: add a temporary empty
--      category inside a transaction, run the same query, then roll back.
BEGIN;
INSERT INTO public.category (name, image)
VALUES ('Temporary Empty Aisle', 'https://images.unsplash.com/photo-1559223669-e0065fa7f142?auto=format&fit=crop&w=600&q=80');

SELECT c.name, COUNT(p.id) AS product_count
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
ROLLBACK;

-- Q8. Targeted image update for ONE product.
--     Step 1: look at the row first.
SELECT p.id, p.name, p.image
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
WHERE p.name = 'Spiral Grid Lecture Notebook' AND c.name = 'Stationery & Notes';

--     Step 2: update by that row's id. The sub-query must return exactly one
--     id; if it ever matched two rows the UPDATE would fail instead of
--     changing several products. RETURNING shows the changed row.
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80'
WHERE id = (
  SELECT p.id
  FROM public.products AS p
  JOIN public.category AS c ON c.id = p.category_id
  WHERE p.name = 'Spiral Grid Lecture Notebook' AND c.name = 'Stationery & Notes'
)
RETURNING id, name, image;

--     Step 3: verify. Exactly one product uses the new image (expected: 1),
--     and the other two stationery products kept their own images.
SELECT count(*) AS rows_with_new_image
FROM public.products
WHERE image = 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80';

SELECT p.id, p.name, p.image
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
WHERE c.name = 'Stationery & Notes'
ORDER BY p.id;
