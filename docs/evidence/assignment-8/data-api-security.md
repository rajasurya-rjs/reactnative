# Assignment 8 evidence: read-only Data API

Captured on 2026-12-11 against my own Supabase development project. The project URL is shown as `{{SUPABASE_URL}}` / `<project-ref>`, and the publishable key as `<publishable key>`. No secret key, `service_role` key, JWT or database password was used for any HTTP request below.

## 1. Data API exposure

- The Data API is **enabled** and exposes the schemas `public, graphql_public` (from the project's Data API settings, read through the Supabase Management API by the Supabase CLI).
- `supabase config diff` against the linked project reports **no differences in the `api` scope**, so the remote Data API matches [`supabase/config.jsonc`](../../../supabase/config.jsonc): `"enabled": true`, `"schemas": ["public", "graphql_public"]`, `"max_rows": 1000`.
- `supabase issues --remote --type security` (the Security Advisor) reports **0 issues**: `{"issues":[],"checks":[{"type":"security","status":"complete"}]}`.
- The project automatically grants new public tables to `anon`/`authenticated` (see the Assignment 6 evidence). So exposure of `category` and `products` is controlled by explicit grants: A6 revoked everything, and `database/permissions.sql` grants back `SELECT` only.
- The publishable key cannot read the API's schema description: `GET {{SUPABASE_URL}}/rest/v1/` returns `{"message":"Secret API key required", ...}`.

Dashboard screenshots (Table Editor RLS badge, Data API settings) can be added later. Everything here was inspected with SQL, the CLI and HTTP instead.

## 2. Grants, RLS and policies: `database/permissions.sql` + `database/verify.sql`

`permissions.sql` output (it was run twice; the second run is identical and creates no duplicate policy):

```text
REVOKE
REVOKE
GRANT
GRANT
ALTER TABLE
ALTER TABLE
DO
```

`verify.sql` output:

```text
 tablename | rowsecurity 
-----------+-------------
 category  | t
 products  | t
(2 rows)

 tablename |                policyname                 | permissive |        roles         |  cmd   |         qual          | with_check 
-----------+-------------------------------------------+------------+----------------------+--------+-----------------------+------------
 category  | Public can read campus categories         | PERMISSIVE | {anon,authenticated} | SELECT | true                  | 
 products  | Public can read available campus products | PERMISSIVE | {anon,authenticated} | SELECT | (is_available = true) | 
(2 rows)

   role_name   |   table_name    | can_select | can_insert | can_update | can_delete | can_truncate 
---------------+-----------------+------------+------------+------------+------------+--------------
 anon          | public.category | t          | f          | f          | f          | f
 anon          | public.products | t          | f          | f          | f          | f
 authenticated | public.category | t          | f          | f          | f          | f
 authenticated | public.products | t          | f          | f          | f          | f
(4 rows)

    grantee    | table_name | privilege_type 
---------------+------------+----------------
 anon          | category   | SELECT
 anon          | products   | SELECT
 authenticated | category   | SELECT
 authenticated | products   | SELECT
(4 rows)

 grantee | table_name | column_name | privilege_type 
---------+------------+-------------+----------------
(0 rows)

BEGIN
SET
 anon_visible_categories 
-------------------------
                       5
(1 row)

 anon_visible_products 
-----------------------
                    16
(1 row)

DO
NOTICE:  PASS: anon UPDATE denied (permission denied for table products)
DO
NOTICE:  PASS: anon INSERT denied (permission denied for table products)
DO
NOTICE:  PASS: anon DELETE denied (permission denied for table category)
ROLLBACK
```

- RLS is on for both tables.
- There are exactly two policies, both `SELECT` only, for `{anon,authenticated}`. Categories use `USING (true)` and products use `USING (is_available = true)`. There are no insert, update or delete policies.
- Both client roles have `SELECT` and nothing else: no `INSERT`, `UPDATE`, `DELETE` or `TRUNCATE`, and no column-level write grants.
- As `anon`, inside a rolled-back transaction, reads work and `UPDATE`/`INSERT`/`DELETE` fail with `permission denied`.

## 3. Postman collection run (newman)

[`postman/CampusStore.postman_collection.json`](../../../postman/CampusStore.postman_collection.json) was run with `npx newman` using the publishable key in the `apikey` header. Result: **8 requests, 24 assertions, 0 failures.**

```text
newman

CampusStore Data API (Assignment 8)

Root 01 GET all categories
  GET {{SUPABASE_URL}}/rest/v1/category?select=id,name,image&order=id.asc [200 OK, 1.81kB, 775ms]
  Pass  status is 200
  Pass  returns a JSON array with at least 5 campus categories
  Pass  every row has a numeric id, a name and an https image
  Pass  Study Gear category exists (used by the filter request)

Root 02 GET all products
  GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,image,category_id,quantity,price&order=id.asc [200 OK, 4.65kB, 200ms]
  Pass  status is 200
  Pass  returns at least 15 visible products
  Pass  prices are non-negative numbers, quantity is text
  Pass  every product points at a real category

Root 03 GET products filtered by category_id
  GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,image,category_id,quantity,price&category_id=eq.6&order=id.asc [200 OK, 1.82kB, 221ms]
  Pass  status is 200
  Pass  returns the products of the selected category (at least 2)
  Pass  every row has category_id equal to the selected id

Root 04 GET products under 100 sorted by price
  GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,price&price=lt.100&order=price.asc [200 OK, 1.37kB, 180ms]
  Pass  status is 200
  Pass  at least one product under 100
  Pass  every price is below 100
  Pass  sorted by price ascending

Root 05 GET all products sorted by price
  GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,price&order=price.asc [200 OK, 2.16kB, 460ms]
  Pass  status is 200
  Pass  sorted by price ascending

Root 06 PATCH product price as guest (expect denied)
  PATCH {{SUPABASE_URL}}/rest/v1/products?id=eq.14 [401 Unauthorized, 1.22kB, 202ms]
  Pass  guest write is denied with 401 or 403
  Pass  Postgres reports insufficient_privilege (42501)

Root 07 POST new product as guest (expect denied)
  POST {{SUPABASE_URL}}/rest/v1/products [401 Unauthorized, 1.22kB, 190ms]
  Pass  guest write is denied with 401 or 403
  Pass  Postgres reports insufficient_privilege (42501)

Root 08 Re-GET the product (price unchanged)
  GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,price&id=eq.14 [200 OK, 1.14kB, 269ms]
  Pass  status is 200
  Pass  exactly one product returned
  Pass  price is unchanged after the denied PATCH

----------------------------------------------------------------------
|                         |            executed |             failed |
--------------------------+---------------------+---------------------
|              iterations |                   1 |                  0 |
--------------------------+---------------------+---------------------
|                requests |                   8 |                  0 |
--------------------------+---------------------+---------------------
|            test-scripts |                   8 |                  0 |
--------------------------+---------------------+---------------------
|      prerequest-scripts |                   0 |                  0 |
--------------------------+---------------------+---------------------
|              assertions |                  24 |                  0 |
----------------------------------------------------------------------
| total run duration: 2.6s                                           |
----------------------------------------------------------------------
| total data received: 6.65kB (approx)                               |
----------------------------------------------------------------------
| average response time: 312ms [min: 180ms, max: 775ms, s.d.: 194ms] |
----------------------------------------------------------------------
```

Request 03 uses the real id of *Study Gear* (`category_id=eq.6`), which request 01 read from the API. Requests 06 and 08 target product 14 (the first Study Gear product).

## 4. Raw request/response evidence (curl, same publishable key)

Part A is the denied guest write: a no-op `PATCH` that sends the same price back. Part B is the `is_available` demo. In B, the product was hidden and then restored by the project owner with SQL; only reads went through the API.

```text
## A. Guest PATCH denied, price unchanged
$ curl -X GET '{{SUPABASE_URL}}/rest/v1/products?select=id,name,price&name=eq.Gel%20Ink%20Exam%20Pen%20Pack' -H 'apikey: <publishable key>'
[{"id":8,"name":"Gel Ink Exam Pen Pack","price":85.00}]
HTTP 200

$ curl -X PATCH '{{SUPABASE_URL}}/rest/v1/products?name=eq.Gel%20Ink%20Exam%20Pen%20Pack' -H 'apikey: <publishable key>' -H 'Content-Type: application/json' -H 'Prefer: return=representation' -d '{"price": 85}'
{"code":"42501","details":null,"hint":"Grant the required privileges to the current role with: GRANT UPDATE ON public.products TO anon;","message":"permission denied for table products"}
HTTP 401

$ curl -X GET '{{SUPABASE_URL}}/rest/v1/products?select=id,name,price&name=eq.Gel%20Ink%20Exam%20Pen%20Pack' -H 'apikey: <publishable key>'
[{"id":8,"name":"Gel Ink Exam Pen Pack","price":85.00}]
HTTP 200

## B. is_available demo
$ curl -X GET '{{SUPABASE_URL}}/rest/v1/products?select=id,name&category_id=eq.4&order=id.asc' -H 'apikey: <publishable key>'
[{"id":7,"name":"Spiral Grid Lecture Notebook"}, 
 {"id":8,"name":"Gel Ink Exam Pen Pack"}, 
 {"id":9,"name":"Sticky Index Tabs & Highlighters"}]
HTTP 200

-- privileged SQL (owner, not the API): hide the product
 id |         name          | is_available 
----+-----------------------+--------------
  8 | Gel Ink Exam Pen Pack | f
(1 row)

UPDATE 1
$ curl -X GET '{{SUPABASE_URL}}/rest/v1/products?select=id,name&category_id=eq.4&order=id.asc' -H 'apikey: <publishable key>'
[{"id":7,"name":"Spiral Grid Lecture Notebook"}, 
 {"id":9,"name":"Sticky Index Tabs & Highlighters"}]
HTTP 200

$ curl -X GET '{{SUPABASE_URL}}/rest/v1/products?select=id,name&id=eq.8' -H 'apikey: <publishable key>'
[]
HTTP 200

-- privileged SQL (owner): restore the product
 id |         name          | is_available 
----+-----------------------+--------------
  8 | Gel Ink Exam Pen Pack | t
(1 row)

UPDATE 1
$ curl -X GET '{{SUPABASE_URL}}/rest/v1/products?select=id,name&category_id=eq.4&order=id.asc' -H 'apikey: <publishable key>'
[{"id":7,"name":"Spiral Grid Lecture Notebook"}, 
 {"id":8,"name":"Gel Ink Exam Pen Pack"}, 
 {"id":9,"name":"Sticky Index Tabs & Highlighters"}]
HTTP 200

```

- The guest `PATCH` returned **HTTP 401** with Postgres error `42501 permission denied for table products`, and the follow-up `GET` shows the price is still `85.00`.
- While `is_available = false`, *Gel Ink Exam Pen Pack* disappeared from public reads (2 of 3 stationery products, and `[]` for `id=eq.8`). After it was restored it appeared again. Final state: all 16 products available.
