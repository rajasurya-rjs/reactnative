# CampusStore Mobile (`campusstore-mobile`)

**CampusStore** is a progressive React Native + Expo Router mobile app for browsing campus essentials — stationery, snacks, study gear, bottles & flasks, and room essentials. Built across progressive milestones: `assignment-1` to `assignment-5` use local data and only Class 1 and Class 2 React Native concepts. From `assignment-6` onwards (Week 3) the catalogue moves to my own Supabase (PostgreSQL) project. Both assignment briefs are in [`docs/assignments/`](docs/assignments/).

---

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
 ├── (tabs) [headerShown: false] (src/app/(tabs)/_layout.tsx)
 │    ├── Home (src/app/(tabs)/index.tsx)
 │    │    ├── Controlled Search (useState + Clear + "Searching for: ..." preview)
 │    │    ├── useEffect -> fetchCategories() -> Supabase `category` (A9)
 │    │    │    └── loading / request error / empty catalogue / grid
 │    │    └── Category Grid (CategoryCard -> router.push('/category/[id]'), id = DB id as string)
 │    └── Explore (src/app/(tabs)/explore.tsx)
 └── category/[id] (src/app/category/[id].tsx)
      ├── useEffect([routeId]) -> fetchCategoryWithProducts(id) (A10)
      │    └── Promise.all: category eq(id).maybeSingle() + products eq(category_id, id)
      ├── Loading -> spinner
      ├── Request error -> "Could not load this aisle" + Back to Home
      ├── No such category (maybeSingle -> null) -> "Category not found" + Back to Home
      └── Valid category -> FlatList (numColumns={2})
           ├── ListHeaderComponent (category name + real product count)
           ├── ProductCard items (₹ price + ADD -> Coming Soon Alert)
           │    └── + one empty layout cell when the count is odd (UI only)
           └── ListEmptyComponent (valid category with 0 products)
```

---

## Architecture (final, A10)

```text
React Native screens (Expo Router)          src/app/(tabs)/index.tsx, src/app/category/[id].tsx
   │  useState + useEffect, render loading / error / not-found / empty / data
   ▼
Data access (one place for queries)          src/services/catalog.ts
   │  explicit column selects, eq filters, maybeSingle, Promise.all,
   │  normalizes ids -> string and price -> number, returns { data } | { error }
   ▼
Supabase client (publishable key only)       utils/supabase.ts  <- .env (EXPO_PUBLIC_*)
   │  HTTPS Data API (PostgREST)
   ▼
PostgreSQL in my Supabase project            database/*.sql
      grants: anon/authenticated SELECT only · RLS SELECT policies · FK category -> products
```

- **Screens** only manage state and layout. **`catalog.ts`** is the only file that knows table and column names. **Components** (`CategoryCard`, `ProductCard`) are presentational and receive typed props plus a callback.
- No Context, Redux, custom backend, cart, persistence or auth. `ADD` is still only a product-specific alert and writes nothing.

---

## Folder Tree

```text
campusstore-mobile/
├── app.json
├── package.json
├── tsconfig.json
├── .env.example                # blank EXPO_PUBLIC_SUPABASE_URL / _KEY (A9)
├── utils/
│   └── supabase.ts             # createClient from EXPO_PUBLIC_* env vars (A9)
├── database/
│   ├── schema.sql              # A6 tables, constraints, RLS
│   ├── constraint_tests.sql    # A6 controlled tests (rolled back)
│   ├── seed.sql                # A7 batch seed (safe to re-run)
│   ├── queries.sql             # A7 SQL exercises
│   ├── permissions.sql         # A8 grants + SELECT policies
│   └── verify.sql              # A8 privilege/policy checks
├── postman/
│   ├── CampusStore.postman_collection.json
│   └── CampusStore.postman_environment.example.json   # blank values
├── supabase/                   # optional Supabase CLI config (no secrets)
├── docs/
│   ├── assignments/            # the two assignment briefs
│   ├── evidence/               # SQL/API test output per milestone
│   └── screenshots/
│       ├── home.png
│       ├── home-search.png
│       ├── category-products.png
│       ├── category-empty.png
│       └── category-not-found.png
└── src/
    ├── app/
    │   ├── _layout.tsx
    │   ├── (tabs)/
    │   │   ├── _layout.tsx
    │   │   ├── index.tsx
    │   │   └── explore.tsx
    │   └── category/
    │       └── [id].tsx
    ├── components/
    │   ├── CategoryCard.tsx
    │   ├── ProductCard.tsx
    │   ├── app-tabs.tsx
    │   └── app-tabs.web.tsx
    ├── constants/
    │   └── theme.ts
    ├── services/
    │   └── catalog.ts          # Supabase queries -> typed, normalized results (A9/A10)
    └── types/
        ├── category.ts         # Category type (A9)
        └── product.ts          # Product type with category_id (A10)
                                # src/data/ (local arrays) was deleted in A10
```

---

## TypeScript Models

### `Category` (`src/types/category.ts` since A9)
```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

### `Product` (`src/types/product.ts` since A10)
```ts
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // was categoryId in A4-A9; now matches the DB column
  quantity: string;    // pack size, e.g. "750ml · Stainless"
  price: number;       // numeric; the UI adds ₹
};
```

Database rows arrive with numeric `id`/`category_id` and a Postgres `numeric` price. `catalog.ts` converts them to these types (`String(row.id)`, `Number(row.price)`).

---

## Milestone Progression & Git Tags

| Tag | Milestone | Key Features |
| :--- | :--- | :--- |
| `assignment-1` | Foundation: CampusStore Home | Static Home shell with `SafeAreaView`, `ScrollView`, Flexbox header/location row, uncontrolled search `TextInput`, `"Shop by Category"` intro, `StyleSheet.create`. |
| `assignment-2` | Interactive Home + Data-Driven Categories | Controlled `searchQuery` via `useState`, conditional `Clear` button & `"Searching for: ..."` preview, `Category` data model (`categories.ts`), reusable `CategoryCard`, 2-column `flexWrap` grid, category tap `Alert`. |
| `assignment-3` | Category Navigation | Root `Stack` (`src/app/_layout.tsx`), `(tabs)` navigator preserving Home/Explore, dynamic `src/app/category/[id].tsx`, `useRouter().push`, `useLocalSearchParams`, `categories.find`, `"Category not found"` fallback. |
| `assignment-4` | Product Data and Reusable Cards | `Product` model (`products.ts` with 13 products across 5 categories), reusable `ProductCard` (`numberOfLines={2}`, `₹` price, quantity, `ADD` button), `products.filter` by `categoryId`, product-specific `"Coming Soon"` `Alert`. |
| `assignment-5` | Complete CampusStore Browsing Experience | Two-column `FlatList` (`numColumns={2}`, `keyExtractor`, `columnWrapperStyle`, `ListHeaderComponent`), distinct `ListEmptyComponent` vs `"Category not found"` view, safe-area edges, final docs & verification. |
| `assignment-6` | Supabase Relational Schema | `database/schema.sql`: `public.category` and `public.products` with identity primary keys, a `NOT NULL` foreign key (`ON DELETE RESTRICT`), `CHECK (price >= 0)` and `CHECK (stock >= 0)`, RLS on, client privileges revoked. Controlled constraint tests in `database/constraint_tests.sql`. The app still uses local arrays. |
| `assignment-7` | Seed and Query the Catalogue | `database/seed.sql`: 5 campus categories and 15 products (13 migrated from A5 plus 2 new), with category ids resolved by name and re-runs that never duplicate rows. One extra product inserted on its own as a single manual row, outside the seed file. `database/queries.sql`: listing, category filter, `ILIKE`, price filter and sort, `JOIN`, `LEFT JOIN` + `COUNT` + `GROUP BY`, and one targeted `UPDATE ... RETURNING`. |
| `assignment-8` | Secure and Test the Data API | `database/permissions.sql`: `anon` and `authenticated` get `SELECT` only (`INSERT`/`UPDATE`/`DELETE` explicitly revoked), RLS stays on, and there are two `SELECT` policies (all categories, only `is_available` products). `database/verify.sql` checks the result. Postman collection run with the publishable key: reads pass, and the guest `PATCH`/`POST` are denied with 401 / `42501`. |
| `assignment-9` | Expo SDK + Live Home Categories | `@supabase/supabase-js`; root `utils/supabase.ts` (publishable key from `EXPO_PUBLIC_*` env vars, readable error when missing); `.env.example`; `Category` moved to `src/types/category.ts`; `src/services/catalog.ts` selects `id,name,image` and turns ids into strings; Home uses `useState` + `useEffect` with a cancelled flag and shows loading / error / empty states. Category screen intentionally still local (checkpoint). |
| `assignment-10` | Live Product Catalogue | `Product` moved to `src/types/product.ts` with `category_id`; the category screen fetches the category (`eq('id', id).maybeSingle()`) and its products (`eq('category_id', id)`) together with `Promise.all`, fetches again when the route id changes (state reset + cancelled flag), and shows separate loading / request error / not found / empty states. Two-column `FlatList` with a layout-only spacer cell for odd counts. `src/data/` deleted, so all data now comes from Supabase. |

---

## Test Scenarios & Edge Cases

### A1–A5 (local data; re-checked at `assignment-5`)

| Scenario | Steps / Route | Expected Outcome | Result |
| :--- | :--- | :--- | :---: |
| **Home Shell & Tabs** | Open app on Home, switch to Explore and back | CampusStore header, tagline (`Ready for your next class`), location bar, search input, and 5 categories render; tabs switch cleanly. | Pass |
| **Controlled Search** | Type `"  notebook  "` into search bar; tap `Clear` | `Clear` button appears only when input is non-empty; `"Searching for: notebook"` preview renders only when `trim()` is non-empty; categories are not filtered; `Clear` resets input. | Pass |
| **Category Navigation** | Tap any category card (e.g., `Stationery & Notes`) | Navigates to `/category/stationery` (A3–A8; `/category/4` since A9), Stack header shows `Stationery & Notes`, and Back returns to Home. | Pass |
| **2-Column Product Grid** | Open `Stationery & Notes` (3 items) or `Bottles & Flasks` (2 items in A5) | Only items matching `categoryId` appear in a 2-column `FlatList` (`numColumns={2}`); prices show `₹`; tapping `ADD` triggers a product-specific `"Coming Soon"` alert with no cart state. | Pass |
| **Valid Empty Category** | Open a valid category with 0 matching products (verified by temporarily setting `categoryProducts = []` on `/category/stationery`) | Header shows the valid category name (`Stationery & Notes`) and `0 campus essentials available`; `ListEmptyComponent` renders `"Nothing in Stationery & Notes yet"` with a `"Browse Other Categories"` button. | Pass |
| **Invalid Category ID** | Open `/category/999` | Stack header falls back to `Category`; screen renders the distinct `"UNKNOWN AISLE / Category not found"` error view without crashing, with `"Back to Home"`. | Pass |
| **Image Fallback** | Simulate offline/failed image URI in `CategoryCard` or `ProductCard` | `onError` sets local `imageFailed` state to show a styled 2-letter monogram fallback box inside the card. | Pass |

### A9–A10 (live Supabase data; re-checked at `assignment-10`)

| Scenario | Steps | Expected | Result |
| :--- | :--- | :--- | :---: |
| Live categories | Open Home | 5 categories from Supabase in the CategoryCard grid | Pass |
| Home loading / error / empty / missing config | Slow request; aborted request; empty `[]` response; build without `.env` | Spinner; red error card; "No campus aisles yet"; "Supabase is not configured: ... missing" | Pass |
| DB edit, then remount | Rename a category in the DB, reopen Home | New name shown with no source change (then restored) | Pass |
| Products per category | Open each of the 5 categories | Only that category's DB products, real count 3 / 4 / 3 / 3 / 3 | Pass |
| Odd-count grid | Open any 3-product category | Last card the same width as the others (layout spacer cell, count still 3) | Pass |
| New / edited product | Insert a product and change a price in the DB, reopen the category | New card visible, new price visible (then restored) | Pass |
| Valid empty category | Temporary category with 0 products | "Nothing in ... yet" (`ListEmptyComponent`), count 0 (then deleted) | Pass |
| Unknown id | `/category/999999` and `/category/abc` | "Category not found", no crash | Pass |
| Request failure | Products request fails | "Could not load this aisle", which is different from not-found and empty | Pass |
| Switching + Back + tabs + search | Stationery -> Back -> Snacks -> Back -> Explore -> Home search | Correct data each time, tabs and search preview work | Pass |
| ADD | Tap ADD on a phone (Expo Go) | Product-specific "cart is coming soon" alert; nothing written to the DB | Code path unchanged since A5 (no-op on web) |
| Type check | `npx tsc --noEmit` | exit 0 | Pass |
| Guest writes | Postman / curl PATCH and POST with the publishable key | 401, `42501`, data unchanged | Pass |

---

## Screenshots

| Home Screen | Controlled Search Preview |
| :---: | :---: |
| ![Home Screen](docs/screenshots/home.png) | ![Home Search Preview](docs/screenshots/home-search.png) |

| Two-Column `FlatList` Catalog | Valid Empty Category (`ListEmptyComponent`) | Invalid Category (`/category/999`) |
| :---: | :---: | :---: |
| ![Category Products](docs/screenshots/category-products.png) | ![Empty Category](docs/screenshots/category-empty.png) | ![Category Not Found](docs/screenshots/category-not-found.png) |

**Live Supabase version (A9–A10):**

| Live Home | Odd grid with spacer cell | Valid empty category | Request error |
| :---: | :---: | :---: | :---: |
| ![](docs/evidence/assignment-9/home-live-categories.png) | ![](docs/evidence/assignment-10/category-odd-grid.png) | ![](docs/evidence/assignment-10/category-empty.png) | ![](docs/evidence/assignment-10/category-request-error.png) |

Dashboard screenshots (Table Editor, Data API settings) can be added. For A6–A8 the database was inspected with SQL, the Supabase CLI and HTTP, and that output is in `docs/evidence/`.

---

## How These Tests Were Run

- `npx tsc --noEmit` passes with no errors.
- The scenarios above were run on Expo web at a 390x844 phone viewport (`npx expo start --web`), driven by an automated browser script.
- Week 3 checks (A9/A10) were run the same way against my live Supabase project, using the publishable key. Temporary test rows were removed afterwards (see `docs/evidence/assignment-10/live-products.md`).
- `Alert.alert` does nothing on React Native Web, so the category-tap (A2) and `ADD` (A4/A5) alerts have to be checked on a phone or emulator with Expo Go.
- The empty-category screenshot was taken with `categoryProducts` temporarily set to `[]`. That change was undone and never committed.

---

## Known Limitations

- Images come from external hosts (Unsplash). If a host is down, blocked or changes a URL, the card shows its fallback box. The data model is still correct, and the fix is to update the `image` column, with no app change. Owned storage is a later topic.
- There is no pull-to-refresh: a category refetches when it is reopened, and Home refetches when it remounts.
- `Alert.alert` is a no-op on React Native Web, so `ADD` only shows its alert on iOS/Android.
- Edits made in the database appear the next time a screen mounts, not live (Realtime is out of scope).
- `ADD` only shows an alert. There is no cart, counter or saved state, because those are outside this two-class project.

---

## Viva Notes (A1–A5)

1. **Why `Text` instead of raw text inside `View`?** On native, a `View` is a layout box and cannot draw strings. Only `<Text>` can render text, so raw text inside a `View` throws an error.
2. **Why is the search `TextInput` "controlled"?** Its `value` comes from the `searchQuery` state and every keystroke goes through `onChangeText={setSearchQuery}`. React state is the single source of truth, so `Clear` can reset it with `setSearchQuery('')`.
3. **Why `Category[]` and `Product[]` instead of untyped objects?** TypeScript checks every record has the right fields and types, like a numeric `price`. A typo such as `categoryID` or a string price fails at compile time instead of showing up as a blank card.
4. **Why does `product.categoryId` refer to `category.id`?** It is the relationship: each product stores the ID of the one category it belongs to, so one category has many products.
5. **What happens with an unknown category ID?** `categories.find` returns `undefined`. The `if (!category)` branch then shows the "Category not found" view with a Back to Home button, and the header falls back to `category?.name ?? 'Category'`. Nothing crashes.
6. **Why is `router.push` called inside a press callback?** Navigation should only happen when the user taps. Calling it during render would navigate on every render. `CategoryCard` calls `onPress(category)`, and Home's `handleCategoryPress` pushes `/category/[id]` with that category's ID.
7. **Why `find` for the category but `filter` for products?** An ID matches exactly one category, so `find` returns one object or `undefined`. A category has many products, so `filter` returns an array, which can be empty.
8. **What does `renderItem` receive and what does `keyExtractor` return?** `renderItem` receives an object whose `item` is one `Product`, and returns the JSX for that cell. `keyExtractor` returns a unique, stable string (`item.id`) so React can track each row.
9. **When is `FlatList` better than `ScrollView` + `map`?** For long or growing lists. `FlatList` only renders what is near the screen and has built-in columns, header and empty-state support. `ScrollView` + `map` renders every item at once.
10. **Why is `ADD` only an Alert?** The project covers browsing only. A real cart needs shared state and persistence, which were not taught, so `ADD` just confirms which product was pressed.

---

## Database Schema (A6)

The catalogue now has a relational home in my own Supabase project. **Supabase** is the hosted platform (dashboard, Data API, auth and storage). **PostgreSQL** is the database engine inside it that stores the tables.

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCTS : "has many"
    CATEGORY {
        bigint id PK "identity"
        text name "NOT NULL, UNIQUE"
        text image "NOT NULL"
        timestamptz created_at "DEFAULT now()"
    }
    PRODUCTS {
        bigint id PK "identity"
        bigint category_id FK "NOT NULL -> category.id"
        text name "NOT NULL"
        text image "NOT NULL"
        text quantity "pack size, NOT NULL"
        numeric price "numeric(10,2), CHECK >= 0"
        integer stock "DEFAULT 0, CHECK >= 0"
        boolean is_available "DEFAULT true"
        timestamptz created_at "DEFAULT now()"
    }
```

**One-to-many relationship:** one category has many products, and each product belongs to exactly one category. `products.category_id` is a foreign key to `category.id`:

- `NOT NULL`: a product cannot exist without a category.
- `REFERENCES category(id)`: a product cannot point at a category that does not exist (no orphans).
- `ON DELETE RESTRICT`: a category cannot be deleted while products still reference it.
- `ON UPDATE CASCADE`: if a category id ever changed, its products would follow.

This is the same relationship as A4's `product.categoryId -> category.id`, now enforced by the database instead of by my code.

| Rule | How it is enforced |
| --- | --- |
| Unique row identity | `id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` |
| No blank or duplicate aisle names | `category.name text NOT NULL UNIQUE` |
| Valid prices | `price numeric(10,2) NOT NULL CHECK (price >= 0)`. Numeric, so ₹ is added by the UI. |
| Valid stock | `stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0)` (optional column) |
| Hide a product without deleting it | `is_available boolean NOT NULL DEFAULT true` (used by the A8 read policy) |
| Rows hidden from clients unless a policy allows them | `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` on both tables, with **no write policies** |

**How to reproduce:** open Supabase Dashboard -> SQL Editor and run [`database/schema.sql`](database/schema.sql). It uses `CREATE TABLE IF NOT EXISTS`, so running it again never creates duplicates. Then run [`database/constraint_tests.sql`](database/constraint_tests.sql). It tries a negative price, an orphan `category_id`, `NULL`s, a duplicate name and deleting a referenced category inside one transaction, and rolls everything back.

Evidence: [`docs/evidence/assignment-6/schema-and-constraints.md`](docs/evidence/assignment-6/schema-and-constraints.md).

The `supabase/` folder is optional Supabase CLI configuration (`supabase init`). It holds no secrets, and the required SQL lives in `database/`.

---

## Seed Data and SQL Exercises (A7)

| Category | Products | Count |
| --- | --- | ---: |
| Stationery & Notes | Spiral Grid Lecture Notebook, Gel Ink Exam Pen Pack, Sticky Index Tabs & Highlighters | 3 (odd) |
| Campus Snacks | Roasted Cold Brew & Oat Cookies, Choco Chip Late-Night Biscuits, Campus Study Break Coffee Tray, Dark Chocolate Study Bites | 4 |
| Study Gear | LED Clip-On Desk Study Lamp, Foldable Aluminum Laptop Stand, Acoustic Over-Ear Study Headphones | 3 (odd) |
| Bottles & Flasks | Insulated Matte Sipper Bottle, Thermo Vacuum Lecture Flask, Matte Steel Water Bottle (single manual row) | 3 (odd) |
| Room Essentials | Cozy Fleece Dorm Throw & Mug Set, Modular Hostel Desk Organizer, Foldable Hostel Laundry Basket | 3 (odd) |

- **No assumed ids:** products find their category with `JOIN public.category c ON c.name = v.category_name`. In my project the categories are ids 4 to 8, because the A6 tests had already used 1 to 3.
- **No duplicates:** categories use `ON CONFLICT (name) DO NOTHING`. Products are skipped when the same name already exists in the same category. Running `seed.sql` twice inserts `0` rows the second time.
- **Manual and batch insertion:** the batch SQL inserts 15 products. `Matte Steel Water Bottle` was added once as a single manual row (the Table Editor "Insert row" equivalent: one row, id and `created_at` left to their defaults). It is deliberately **not** in `seed.sql`, so it can never be inserted twice. The catalogue is now 16 products.
- **Data:** prices are numeric rupees (₹ is added by the UI), `quantity` is the pack size (for example `750ml · Stainless`), and every image is an HTTPS Unsplash photo. No temporary placeholders are needed.
- **Queries:** `database/queries.sql` answers every question in the brief. Q8 updates exactly one product's image using `WHERE id = (single-row sub-query)` and `RETURNING`, then checks that only that row changed.

Real results from my project: [`docs/evidence/assignment-7/seed-and-query-results.md`](docs/evidence/assignment-7/seed-and-query-results.md).

---

## Security Model and Data API Testing (A8)

The catalogue is publicly **readable**, but guests can never change it. Three separate layers decide what a request can do, and a request has to pass all three:

| Layer | Question it answers | CampusStore setting |
| --- | --- | --- |
| **Table exposure** (Data API) | Can the HTTP API reach this table at all? | Data API on, `public` schema exposed. The tables are reachable only because of the explicit grants below. |
| **Operation privileges** (`GRANT`/`REVOKE`) | Which operations may this role run on the table? | `anon` + `authenticated`: `SELECT` only. `INSERT`, `UPDATE`, `DELETE` and `TRUNCATE` are revoked. |
| **Row policies** (RLS) | For an allowed operation, which rows can the role see? | RLS on. `category`: `USING (true)`. `products`: `USING (is_available = true)`. No write policies. |

**Keys:**
- The **project URL** and **publishable key** (`sb_publishable_...`) are meant to be public. The key only tells Supabase which project is being called. Requests made with it run as the low-privilege `anon` role, so grants and RLS above decide what it can do. The key is not the security boundary.
- The **secret / service_role key** bypasses RLS. The **database password** (or connection string) logs in directly as a privileged Postgres user. Anything placed in a mobile app can be pulled out of the app bundle, so if either were shipped, anyone could edit prices or delete the catalogue. They stay only in the dashboard, or in a local `.env` that is never committed.
- I test with the **guest (publishable) key** because that is what real users have. A secret key would bypass RLS, so a successful request with it proves nothing about public access. For the same reason, a `SELECT` that works in the SQL Editor (which runs as a privileged role) does not prove the API can read.

**Reproduce:** run [`database/permissions.sql`](database/permissions.sql), which is safe to re-run and checks `pg_policies` before creating a policy, then [`database/verify.sql`](database/verify.sql). In Postman, import [`postman/CampusStore.postman_collection.json`](postman/CampusStore.postman_collection.json) and the environment template, then fill in `SUPABASE_URL` and the **publishable** key `SUPABASE_KEY` locally. Or run it from the command line:

```bash
npx newman run postman/CampusStore.postman_collection.json \
  -e postman/CampusStore.postman_environment.example.json \
  --env-var SUPABASE_URL=https://<project-ref>.supabase.co --env-var SUPABASE_KEY=<publishable key>
```

| Request | Result |
| --- | --- |
| GET all categories / all products | 200, 5 categories, 16 products |
| GET products `category_id=eq.<Study Gear id>` | 200, only that category's 3 products |
| GET products `price=lt.100&order=price.asc`, and all products `order=price.asc` | 200, filtered and sorted |
| PATCH a product price as guest (no-op, same price) | **401**, `42501 permission denied for table products` |
| POST a new product as guest | **401**, `42501` |
| Re-GET the product | price unchanged |
| `is_available = false` on one product (owner SQL), then GET | the product disappears from public reads. It was then restored. |

Evidence (redacted): [`docs/evidence/assignment-8/data-api-security.md`](docs/evidence/assignment-8/data-api-security.md).

---

## Live Categories in the App (A9)

**Setup**
1. `npm install` (installs `@supabase/supabase-js`).
2. `cp .env.example .env` and fill in `EXPO_PUBLIC_SUPABASE_URL` and the **publishable** key `EXPO_PUBLIC_SUPABASE_KEY`. `.env` is git-ignored.
3. `npx expo start -c`. Expo only reads `.env` when it starts, so restart (and clear the cache) after editing it.

**How Home loads categories**
- [`utils/supabase.ts`](utils/supabase.ts) creates **one** client from `process.env.EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_KEY`. If either is missing it exports `supabase = null` and a readable `supabaseConfigError`, so the app never crashes at startup. `EXPO_PUBLIC_*` values are copied into the app bundle, which is fine for the publishable key and is exactly why the secret key never goes there.
- [`src/services/catalog.ts`](src/services/catalog.ts) `fetchCategories()` runs `supabase.from('category').select('id,name,image').order('id')`. It turns each numeric `id` into a string (Expo Router params are strings) and always returns either `{ data }` or `{ error: 'readable message' }`.
- [`src/app/(tabs)/index.tsx`](src/app/(tabs)/index.tsx) keeps `categoryList`, `loading` and `errorMessage` in `useState`. A `useEffect` with an empty dependency array fetches once per mount. A local `cancelled` flag, set in the cleanup function, stops a late response from updating a screen that has already unmounted.
- The UI shows one of four outcomes: **loading** (spinner), **error** (red card with the message), **empty** ("No campus aisles yet"), or the **CategoryCard grid**. There is no hard-coded category and no silent fallback to local data.
- Search preview, Clear, tabs and `router.push('/category/[id]')` are unchanged.

Evidence (screenshots for every state, the DB edit followed by a remount, and a demo video): [`docs/evidence/assignment-9/live-categories.md`](docs/evidence/assignment-9/live-categories.md).

---

## Live Product Catalogue (A10)

- **Route id -> queries:** `category/[id].tsx` reads `id` with `useLocalSearchParams` and calls `fetchCategoryWithProducts(id)`, which runs **two independent queries at once** with `Promise.all`:
  - `from('category').select('id,name,image').eq('id', id).maybeSingle()`: zero rows gives `null`, which means *not found* and is not an error.
  - `from('products').select('id,name,image,category_id,quantity,price').eq('category_id', id).order('id')`: filtered by the server, unlike A4's local `filter`.
- **Fetch again on id change:** the effect depends on `[routeId]`. It first resets `category`, `categoryProducts`, `loading` and `errorMessage`, so old data never flashes. A `cancelled` flag in the cleanup drops any response that belongs to a previous id.
- **Four distinct outcomes:** loading (spinner) · request error ("Could not load this aisle" + message) · not found ("Category not found", also for non-numeric ids, which skip the request) · valid category, whose product list can still be empty (`ListEmptyComponent`).
- **Normalization:** ids become strings and `price` becomes a number (`Number(row.price)`). `ProductCard` shows `₹149` or `₹49.50`.
- **Grid:** `FlatList` with `numColumns={2}`, `keyExtractor={(item) => item.key}` (`product-<id>`), `columnWrapperStyle` with a gap, and equal `flex: 1, minWidth: 0` cells. With an odd count, one `{ key: 'layout-spacer', product: null }` cell is added to the **list data only**, so the last real card keeps its width. The header counts `categoryProducts.length`, never the spacer, and nothing is ever inserted into the database.
- **No local data:** `src/data/categories.ts` and `src/data/products.ts` are deleted and nothing imports them. Every category and product comes from Supabase.

Evidence (31 automated checks, screenshots of every state, DB insert/edit, then reopen, and a demo video): [`docs/evidence/assignment-10/live-products.md`](docs/evidence/assignment-10/live-products.md).

---

## Viva Notes (A6–A10)

1. **Why a hosted relational database instead of bundled arrays?** Bundled arrays ship inside the app, so every price or product change needs a new build and every user installing it. With a hosted database the store edits a row once and every app sees it on the next load. The database also enforces rules (no negative prices, no orphan products) that an array cannot.
2. **Supabase vs PostgreSQL?** PostgreSQL is the database engine: tables, SQL, constraints, roles, RLS. Supabase is a hosted platform built around a Postgres database. It adds the dashboard, the auto-generated Data API (PostgREST), API keys, auth and storage.
3. **How do primary and foreign keys protect products?** The primary key (`id`, identity) gives every row a unique, never-null identity. The foreign key `products.category_id -> category.id` makes every product point at a category that exists: an invalid id is rejected, and `ON DELETE RESTRICT` blocks deleting a category that still has products. `NOT NULL` means a product cannot skip having a category.
4. **Why numeric price and text quantity?** Price is used for maths, comparison and sorting (`price < 100`, `ORDER BY price`), so it must be a number. `numeric(10,2)` stores exact rupees and paise with no floating-point rounding, and the ₹ symbol is only presentation. Quantity is a description like `750ml · Stainless` or `Pack of 5`, not something we calculate with, so it is text. (Stock count is a separate integer column.)
5. **Grant vs RLS policy?** A grant decides **which operations** a role may run on a table (`SELECT`, `UPDATE`, ...). An RLS policy decides **which rows** that allowed operation can see or touch. Our guests have the `SELECT` grant, and the policy then hides products with `is_available = false`. Without an `UPDATE` grant, a write fails before any policy is even checked.
6. **Why is the publishable key allowed in the app?** It only identifies the project. Requests made with it run as the low-privilege `anon` role, which our grants and RLS limit to reading public rows. Anyone who extracts it from the bundle can do only what the app can already do. The secret key and the DB password bypass these limits, so they never go in the app.
7. **Why test with a guest key instead of a secret key?** Real users only have the guest key, so that is the permission set to prove. A secret key bypasses RLS and has full privileges, so a write that "works" with it proves nothing. Only a denied guest write shows the catalogue is safe.
8. **Why doesn't a SQL Editor query prove public API access?** The SQL Editor runs as a privileged owner role that ignores RLS and has every grant. Public access depends on exposure, the `anon` grants and the policies, and only a request made with the publishable key (Postman, curl or the app) shows that.
9. **What does `useEffect`'s dependency array control?** When the effect runs again. `[]` on Home means once per mount. `[routeId]` on the category screen means every time the route id changes. The cleanup runs before the next run and on unmount, which is where I set `cancelled = true`.
10. **`eq`/`maybeSingle` vs local `filter`/`find`?** `filter`/`find` ran in the app over arrays that were already in memory. `eq('category_id', id)` makes **the database** do the filtering, so only matching rows travel over the network. `maybeSingle()` is the server-side version of `find`: it returns one object, or `null` when nothing matches (which we show as "not found"), and an error if more than one row matched.
11. **Why normalize numeric ids before navigation?** Postgres sends ids as numbers, but Expo Router params are always strings (`/category/4` gives `id = '4'`). Converting to strings once in `catalog.ts` keeps `Category.id`, `router.push` params and comparisons the same type everywhere. Price is converted the other way, to a number, because Postgres `numeric` can arrive as a string.
12. **How does `Promise.all` help?** The category query and the products query do not depend on each other, so they run at the same time, and the screen waits for the slower one instead of the total of both. Both results arrive together, so the screen never shows a title with an unrelated product list.
13. **Why are loading, error, empty and not-found separate states?** Each one means something different and needs a different action from the user. Loading means wait. An error means the request failed (network, configuration or permissions) and might work on retry. Not-found means this id does not exist, so go back. Empty means the category is real but currently has no products. Merging them would, for example, call a network failure an empty shop.
14. **Why does the empty grid cell belong only to the UI?** It exists only to fix the layout: with an odd count, the last card would stretch to full width. It is a `{ product: null }` item in the FlatList data, renders nothing, and is not counted in the header. Inserting a fake product into the database would corrupt the catalogue for every other client and every query (counts, prices, Postman results).
15. **Does pressing ADD write anything to the database?** No. ADD only calls `Alert.alert` with the product name. There is no cart, no insert, and guests have no `INSERT`/`UPDATE` privilege anyway. Cart features come in a later milestone.

---

## Run Locally

```bash
npm install
cp .env.example .env   # then fill in your Supabase URL + publishable key
npx expo start -c      # press w for web, or scan the QR code with Expo Go
npx tsc --noEmit       # type check
```
