-- =====================================================================
-- CampusStore - Assignment 7: seed the campus catalogue
-- Run AFTER database/schema.sql, in Supabase SQL Editor.
--
-- Safe to re-run, no duplicates:
--   * categories use ON CONFLICT (name) DO NOTHING (name is UNIQUE)
--   * products are only inserted when the same name does not already
--     exist in the same category (product names are not UNIQUE)
-- Category ids are never hard-coded: every product looks its category up
-- by name, so the script works whatever ids the database generated.
--
-- Manual single-row insertion (done once by hand, the Table Editor
-- "Insert row" equivalent; NOT in this file, so it is never inserted twice):
--   products: name 'Matte Steel Water Bottle', category 'Bottles & Flasks',
--   quantity '500ml · Leak-proof', price 349,
--   image https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80
--
-- Images: Unsplash photos (HTTPS, checked to return image/jpeg). No
-- temporary placeholders are used. External hosts can still change or fail;
-- the app then shows a two-letter fallback box.
-- =====================================================================

-- 1) Five campus categories (same names and images as the A5 local data)
INSERT INTO public.category (name, image)
VALUES
  ('Stationery & Notes', 'https://images.unsplash.com/photo-1559223669-e0065fa7f142?auto=format&fit=crop&w=600&q=80'),
  ('Campus Snacks',      'https://plus.unsplash.com/premium_photo-1677607237201-64668c2266ab?auto=format&fit=crop&w=600&q=80'),
  ('Study Gear',         'https://images.unsplash.com/photo-1755055592228-be6054d64b21?auto=format&fit=crop&w=600&q=80'),
  ('Bottles & Flasks',   'https://plus.unsplash.com/premium_photo-1664527305901-db3d4e724d15?auto=format&fit=crop&w=600&q=80'),
  ('Room Essentials',    'https://plus.unsplash.com/premium_photo-1664302088394-15181999f92e?auto=format&fit=crop&w=600&q=80')
ON CONFLICT (name) DO NOTHING;

-- 2) Fifteen campus products (13 migrated from A5 + 2 new), batch insert.
--    Planned counts: Stationery 3, Snacks 4, Study Gear 3, Bottles 2, Room 3.
--    Odd-count categories (3): Stationery & Notes, Study Gear, Room Essentials.
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT v.name, c.id, v.quantity, v.price, v.image
FROM (VALUES
  ( 1, 'Stationery & Notes', 'Spiral Grid Lecture Notebook',      '200 pages · A4',          149,  'https://images.unsplash.com/photo-1559223669-e0065fa7f142?auto=format&fit=crop&w=600&q=80'),
  ( 2, 'Stationery & Notes', 'Gel Ink Exam Pen Pack',             'Pack of 5 · 0.5mm',        85,  'https://images.unsplash.com/photo-1511871893393-82e9c16b81e3?auto=format&fit=crop&w=600&q=80'),
  ( 3, 'Stationery & Notes', 'Sticky Index Tabs & Highlighters',  '6 pastel markers',        120,  'https://images.unsplash.com/photo-1676282824852-4c4d70f76cfe?auto=format&fit=crop&w=600&q=80'),
  ( 4, 'Campus Snacks',      'Roasted Cold Brew & Oat Cookies',   '250ml + 4 cookies',        95,  'https://plus.unsplash.com/premium_photo-1677607237201-64668c2266ab?auto=format&fit=crop&w=600&q=80'),
  ( 5, 'Campus Snacks',      'Choco Chip Late-Night Biscuits',    '150g family pack',         60,  'https://plus.unsplash.com/premium_photo-1677607237294-b041e4b57391?auto=format&fit=crop&w=600&q=80'),
  ( 6, 'Campus Snacks',      'Campus Study Break Coffee Tray',    '2 cups + crackers',       110,  'https://plus.unsplash.com/premium_photo-1671379526961-1aebb82b317b?auto=format&fit=crop&w=600&q=80'),
  ( 7, 'Campus Snacks',      'Dark Chocolate Study Bites',        '12 pieces · 120g',         90,  'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80'),
  ( 8, 'Study Gear',         'LED Clip-On Desk Study Lamp',       'USB-C · 3 brightness',    549,  'https://images.unsplash.com/photo-1755055592228-be6054d64b21?auto=format&fit=crop&w=600&q=80'),
  ( 9, 'Study Gear',         'Foldable Aluminum Laptop Stand',    '6 angle levels',          699,  'https://plus.unsplash.com/premium_photo-1683736986821-e4662912a70d?auto=format&fit=crop&w=600&q=80'),
  (10, 'Study Gear',         'Acoustic Over-Ear Study Headphones','30hr battery · Wired/BT', 1299,  'https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?auto=format&fit=crop&w=600&q=80'),
  (11, 'Bottles & Flasks',   'Insulated Matte Sipper Bottle',     '750ml · Stainless',       449,  'https://plus.unsplash.com/premium_photo-1664527305901-db3d4e724d15?auto=format&fit=crop&w=600&q=80'),
  (12, 'Bottles & Flasks',   'Thermo Vacuum Lecture Flask',       '1000ml · 24hr cold',      599,  'https://plus.unsplash.com/premium_photo-1705969351341-f34f843d7a32?auto=format&fit=crop&w=600&q=80'),
  (13, 'Room Essentials',    'Cozy Fleece Dorm Throw & Mug Set',  '150x200cm + 320ml',       649,  'https://images.unsplash.com/photo-1786732205815-0b36ae3d0709?auto=format&fit=crop&w=600&q=80'),
  (14, 'Room Essentials',    'Modular Hostel Desk Organizer',     '4 compartments',          379,  'https://plus.unsplash.com/premium_photo-1683309565422-77818a287060?auto=format&fit=crop&w=600&q=80'),
  (15, 'Room Essentials',    'Foldable Hostel Laundry Basket',    '40 L · Collapsible',      249,  'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80')
) AS v(sort_order, category_name, name, quantity, price, image)
JOIN public.category AS c ON c.name = v.category_name
WHERE NOT EXISTS (
  SELECT 1 FROM public.products AS p
  WHERE p.name = v.name AND p.category_id = c.id
)
ORDER BY v.sort_order;  -- ids are generated in this listed order

-- 3) Verify (read-only)
SELECT id, name FROM public.category ORDER BY id;

SELECT count(*) AS total_categories FROM public.category;
SELECT count(*) AS total_products   FROM public.products;

-- every product must reference a real category (expected: 0 orphans)
SELECT count(*) AS orphan_products
FROM public.products AS p
LEFT JOIN public.category AS c ON c.id = p.category_id
WHERE c.id IS NULL;
