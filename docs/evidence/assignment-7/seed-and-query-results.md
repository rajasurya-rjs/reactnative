# Assignment 7 evidence: seed data and SQL query results

Output copied from `psql` connected to my own Supabase development project on 2026-12-11. These are the real results for the data in that project, not expected values. No credentials appear here.

## 1. Batch seed: `database/seed.sql`

First run:

```text
INSERT 0 5
INSERT 0 15
 id |        name        
----+--------------------
  4 | Stationery & Notes
  5 | Campus Snacks
  6 | Study Gear
  7 | Bottles & Flasks
  8 | Room Essentials
(5 rows)

 total_categories 
------------------
                5
(1 row)

 total_products 
----------------
             15
(1 row)

 orphan_products 
-----------------
               0
(1 row)

```

Second run of the same file (duplicate check): both inserts add `0` rows, and the counts stay at 5 categories and 15 products.

```text
INSERT 0 0
INSERT 0 0
```

- The category ids are **4 to 8**, not 1 to 5, because the A6 constraint tests had already used ids 1 to 3. The seed looks up each category by name (`JOIN public.category AS c ON c.name = v.category_name`), so it never depends on the id numbers.
- Product counts per category are 3 / 4 / 3 / 2 / 3. The odd-count categories (3 products each) are **Stationery & Notes**, **Study Gear** and **Room Essentials**. These are used later to test the two-column grid.
- `orphan_products = 0`: every product references a real category.

## 2. Query exercises: `database/queries.sql`

Results appear in file order:

| # | Question | Result in my project |
| --- | --- | --- |
| Q1 | All categories | 5 rows, ids 4 to 8 |
| Q2 | All products | 15 rows, ids 7 to 21 |
| Q3 | Products in one category (`Study Gear`, looked up by name) | 3 rows: Desk Study Lamp, Laptop Stand, Study Headphones |
| Q4 | `name ILIKE '%BOTTLE%'` (case-insensitive partial match) | 1 row: Insulated Matte Sipper Bottle |
| Q5a | `price < 100`, sorted ascending | 4 rows: ₹60, ₹85, ₹90, ₹95 |
| Q5b | All products sorted by price ascending | 15 rows, ₹60 up to ₹1299 |
| Q6 | `JOIN` products to category names | 15 rows, each with its category name |
| Q7 | Count per category (`LEFT JOIN` + `GROUP BY`) | 3, 4, 3, 2, 3 |
| Q7b | Same count with a temporary empty category (rolled back) | `Temporary Empty Aisle = 0`, which shows the LEFT JOIN keeps empty categories |
| Q8 | Targeted image update of one product | `UPDATE 1`, `rows_with_new_image = 1`, the other two stationery products are unchanged |

Full output:

```text
 id |        name        |                                               image                                                |          created_at           
----+--------------------+----------------------------------------------------------------------------------------------------+-------------------------------
  4 | Stationery & Notes | https://images.unsplash.com/photo-1559223669-e0065fa7f142?auto=format&fit=crop&w=600&q=80          | 2026-12-11 13:49:40.068014+00
  5 | Campus Snacks      | https://plus.unsplash.com/premium_photo-1677607237201-64668c2266ab?auto=format&fit=crop&w=600&q=80 | 2026-12-11 13:49:40.068014+00
  6 | Study Gear         | https://images.unsplash.com/photo-1755055592228-be6054d64b21?auto=format&fit=crop&w=600&q=80       | 2026-12-11 13:49:40.068014+00
  7 | Bottles & Flasks   | https://plus.unsplash.com/premium_photo-1664527305901-db3d4e724d15?auto=format&fit=crop&w=600&q=80 | 2026-12-11 13:49:40.068014+00
  8 | Room Essentials    | https://plus.unsplash.com/premium_photo-1664302088394-15181999f92e?auto=format&fit=crop&w=600&q=80 | 2026-12-11 13:49:40.068014+00
(5 rows)

 id |                name                | category_id |        quantity         |  price  | stock | is_available 
----+------------------------------------+-------------+-------------------------+---------+-------+--------------
  7 | Spiral Grid Lecture Notebook       |           4 | 200 pages · A4          |  149.00 |     0 | t
  8 | Gel Ink Exam Pen Pack              |           4 | Pack of 5 · 0.5mm       |   85.00 |     0 | t
  9 | Sticky Index Tabs & Highlighters   |           4 | 6 pastel markers        |  120.00 |     0 | t
 10 | Roasted Cold Brew & Oat Cookies    |           5 | 250ml + 4 cookies       |   95.00 |     0 | t
 11 | Choco Chip Late-Night Biscuits     |           5 | 150g family pack        |   60.00 |     0 | t
 12 | Campus Study Break Coffee Tray     |           5 | 2 cups + crackers       |  110.00 |     0 | t
 13 | Dark Chocolate Study Bites         |           5 | 12 pieces · 120g        |   90.00 |     0 | t
 14 | LED Clip-On Desk Study Lamp        |           6 | USB-C · 3 brightness    |  549.00 |     0 | t
 15 | Foldable Aluminum Laptop Stand     |           6 | 6 angle levels          |  699.00 |     0 | t
 16 | Acoustic Over-Ear Study Headphones |           6 | 30hr battery · Wired/BT | 1299.00 |     0 | t
 17 | Insulated Matte Sipper Bottle      |           7 | 750ml · Stainless       |  449.00 |     0 | t
 18 | Thermo Vacuum Lecture Flask        |           7 | 1000ml · 24hr cold      |  599.00 |     0 | t
 19 | Cozy Fleece Dorm Throw & Mug Set   |           8 | 150x200cm + 320ml       |  649.00 |     0 | t
 20 | Modular Hostel Desk Organizer      |           8 | 4 compartments          |  379.00 |     0 | t
 21 | Foldable Hostel Laundry Basket     |           8 | 40 L · Collapsible      |  249.00 |     0 | t
(15 rows)

 id |                name                |        quantity         |  price  
----+------------------------------------+-------------------------+---------
 14 | LED Clip-On Desk Study Lamp        | USB-C · 3 brightness    |  549.00
 15 | Foldable Aluminum Laptop Stand     | 6 angle levels          |  699.00
 16 | Acoustic Over-Ear Study Headphones | 30hr battery · Wired/BT | 1299.00
(3 rows)

 id |             name              | price  
----+-------------------------------+--------
 17 | Insulated Matte Sipper Bottle | 449.00
(1 row)

 id |              name               | price 
----+---------------------------------+-------
 11 | Choco Chip Late-Night Biscuits  | 60.00
  8 | Gel Ink Exam Pen Pack           | 85.00
 13 | Dark Chocolate Study Bites      | 90.00
 10 | Roasted Cold Brew & Oat Cookies | 95.00
(4 rows)

 id |                name                |  price  
----+------------------------------------+---------
 11 | Choco Chip Late-Night Biscuits     |   60.00
  8 | Gel Ink Exam Pen Pack              |   85.00
 13 | Dark Chocolate Study Bites         |   90.00
 10 | Roasted Cold Brew & Oat Cookies    |   95.00
 12 | Campus Study Break Coffee Tray     |  110.00
  9 | Sticky Index Tabs & Highlighters   |  120.00
  7 | Spiral Grid Lecture Notebook       |  149.00
 21 | Foldable Hostel Laundry Basket     |  249.00
 20 | Modular Hostel Desk Organizer      |  379.00
 17 | Insulated Matte Sipper Bottle      |  449.00
 14 | LED Clip-On Desk Study Lamp        |  549.00
 18 | Thermo Vacuum Lecture Flask        |  599.00
 19 | Cozy Fleece Dorm Throw & Mug Set   |  649.00
 15 | Foldable Aluminum Laptop Stand     |  699.00
 16 | Acoustic Over-Ear Study Headphones | 1299.00
(15 rows)

 id |            product_name            |   category_name    |  price  
----+------------------------------------+--------------------+---------
 17 | Insulated Matte Sipper Bottle      | Bottles & Flasks   |  449.00
 18 | Thermo Vacuum Lecture Flask        | Bottles & Flasks   |  599.00
 12 | Campus Study Break Coffee Tray     | Campus Snacks      |  110.00
 11 | Choco Chip Late-Night Biscuits     | Campus Snacks      |   60.00
 13 | Dark Chocolate Study Bites         | Campus Snacks      |   90.00
 10 | Roasted Cold Brew & Oat Cookies    | Campus Snacks      |   95.00
 19 | Cozy Fleece Dorm Throw & Mug Set   | Room Essentials    |  649.00
 21 | Foldable Hostel Laundry Basket     | Room Essentials    |  249.00
 20 | Modular Hostel Desk Organizer      | Room Essentials    |  379.00
  8 | Gel Ink Exam Pen Pack              | Stationery & Notes |   85.00
  7 | Spiral Grid Lecture Notebook       | Stationery & Notes |  149.00
  9 | Sticky Index Tabs & Highlighters   | Stationery & Notes |  120.00
 16 | Acoustic Over-Ear Study Headphones | Study Gear         | 1299.00
 15 | Foldable Aluminum Laptop Stand     | Study Gear         |  699.00
 14 | LED Clip-On Desk Study Lamp        | Study Gear         |  549.00
(15 rows)

 id |        name        | product_count 
----+--------------------+---------------
  4 | Stationery & Notes |             3
  5 | Campus Snacks      |             4
  6 | Study Gear         |             3
  7 | Bottles & Flasks   |             2
  8 | Room Essentials    |             3
(5 rows)

BEGIN
INSERT 0 1
         name          | product_count 
-----------------------+---------------
 Stationery & Notes    |             3
 Campus Snacks         |             4
 Study Gear            |             3
 Bottles & Flasks      |             2
 Room Essentials       |             3
 Temporary Empty Aisle |             0
(6 rows)

ROLLBACK
 id |             name             |                                           image                                           
----+------------------------------+-------------------------------------------------------------------------------------------
  7 | Spiral Grid Lecture Notebook | https://images.unsplash.com/photo-1559223669-e0065fa7f142?auto=format&fit=crop&w=600&q=80
(1 row)

 id |             name             |                                            image                                             
----+------------------------------+----------------------------------------------------------------------------------------------
  7 | Spiral Grid Lecture Notebook | https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80
(1 row)

UPDATE 1
 rows_with_new_image 
---------------------
                   1
(1 row)

 id |               name               |                                            image                                             
----+----------------------------------+----------------------------------------------------------------------------------------------
  7 | Spiral Grid Lecture Notebook     | https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80
  8 | Gel Ink Exam Pen Pack            | https://images.unsplash.com/photo-1511871893393-82e9c16b81e3?auto=format&fit=crop&w=600&q=80
  9 | Sticky Index Tabs & Highlighters | https://images.unsplash.com/photo-1676282824852-4c4d70f76cfe?auto=format&fit=crop&w=600&q=80
(3 rows)

```

### Q8: why only one row changed

The `UPDATE` uses `WHERE id = (sub-query)`. The sub-query finds the single product named `Spiral Grid Lecture Notebook` inside `Stationery & Notes`. If that ever matched two rows, Postgres would raise an error instead of updating both. The before and after `SELECT`s show only product id 7 changed: its old image was a generic table photo, and the new one is an actual notebook. Products 8 and 9 kept their images.

## 3. Single manual insertion (separate from the batch)

`Matte Steel Water Bottle` is deliberately **not** in `seed.sql`. I added it once, as its own single-row insert, after the batch seed and the query run above. The Supabase dashboard was not available in this environment, so instead of clicking Table Editor -> Insert row I typed the same values as one hand-written `INSERT`. Leaving the id and `created_at` empty let the defaults fill them, exactly as Table Editor would. Because the row is not in `seed.sql`, re-running the seed can never duplicate it.

```text
 id |           name           | category_id |      quantity      | price  | stock | is_available 
----+--------------------------+-------------+--------------------+--------+-------+--------------
 22 | Matte Steel Water Bottle |           7 | 500ml · Leak-proof | 349.00 |     0 | t
(1 row)

INSERT 0 1
```

Catalogue after the manual row: 16 products. `ILIKE '%BOTTLE%'` now finds both bottles, and Bottles & Flasks has 3 products:

```text
 total_products 
----------------
             16
(1 row)

 id |             name              | price  
----+-------------------------------+--------
 17 | Insulated Matte Sipper Bottle | 449.00
 22 | Matte Steel Water Bottle      | 349.00
(2 rows)

 id |        name        | product_count 
----+--------------------+---------------
  4 | Stationery & Notes |             3
  5 | Campus Snacks      |             4
  6 | Study Gear         |             3
  7 | Bottles & Flasks   |             3
  8 | Room Essentials    |             3
(5 rows)
```

The current catalogue is 5 categories and 16 products, with counts 3 / 4 / 3 / 3 / 3. Four categories have an odd count, and Campus Snacks has an even count for comparison.
