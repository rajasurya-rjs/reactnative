# Assignment 10 evidence: live category products

Captured on 2026-12-11. The app ran on Expo web at a 390x844 phone viewport, driven by a Playwright script, against my own Supabase project using the **publishable key**. The expected product lists were read from the database in the same run, so the comparison uses real data. `npx tsc --noEmit` exits with code 0.

## Results (31 checks, all passed)

| # | Scenario | Result |
| --- | --- | --- |
| 1 | Every category shows **only** its own products, in the same order as the database | Stationery & Notes 3, Campus Snacks 4, Study Gear 3, Bottles & Flasks 3, Room Essentials 3: rendered lists equal the DB lists |
| 2 | Header count is the real product count | "3 / 4 / 3 / 3 / 3 campus essentials available". The layout cell is never counted. |
| 3 | Odd counts keep equal card widths | Measured card widths in every odd category: `[171, 171, 171]` px. The last card does not stretch. |
| 4 | Server-side filtering | Requests used `products?select=id,name,image,category_id,quantity,price&category_id=eq.<id>` and `category?select=id,name,image&id=eq.<id>` (`maybeSingle`), started together with `Promise.all` |
| 5 | Unknown numeric id `/category/999999` | "Category not found" view |
| 6 | Non-numeric id `/category/abc` | "Category not found", with no request sent (the id can never match a bigint) |
| 7 | Loading | Spinner + "Loading campus aisle..." |
| 8 | Request failure (products request aborted) | "Could not load this aisle" + message. This is a different view from not-found and from empty. |
| 9 | Valid empty category | Temporary category `Temporary Empty Test Aisle` inserted in the DB. It appeared on Home without a source edit and opened the `ListEmptyComponent` ("0 campus essentials available"). **Deleted afterwards.** |
| 10 | New product appears after reopening | Inserted `Exam Week Highlighter Duo` (₹49.50) into Stationery & Notes. Reopening showed 4 products, with the price shown as `₹49.50`. |
| 11 | Edited price appears after reopening | Notebook price set to 159 in the DB, and `₹159` showed after reopening |
| 12 | Restore | Test product deleted and price set back to 149. Reopening shows 3 products and `₹149`. |
| 13 | Category switching + Back | Stationery -> Back -> Campus Snacks (new data, no old products) -> Back -> Room Essentials -> Back |
| 14 | Tabs and Home search | Explore tab opens. Home search preview "Searching for: hostel lamp" and Clear still work. |
| 15 | No runtime errors | No page errors in any run |

**ADD:** `Alert.alert` is a no-op on React Native Web, so the product-specific `ADD` alert ("<product name> — cart is coming soon!") has to be checked on a phone or emulator with Expo Go. The code path is unchanged from A4/A5 and writes nothing to the database.

## Screenshots

| Odd grid (3) | Even grid (4) | Valid empty category | Not found |
| :-: | :-: | :-: | :-: |
| ![](category-odd-grid.png) | ![](category-even-grid.png) | ![](category-empty.png) | ![](category-not-found.png) |

| Loading | Request error | After DB insert + price edit | Home search preview |
| :-: | :-: | :-: | :-: |
| ![](category-loading.png) | ![](category-request-error.png) | ![](category-after-db-changes.png) | ![](home-search-preview.png) |

Demo recording (Home -> categories -> Back -> Explore -> search): [demo-a10.webm](demo-a10.webm).

## Temporary test data, restored

| Change | Why | Restored |
| --- | --- | --- |
| Category `Temporary Empty Test Aisle` | Valid empty category test | Deleted right after the test |
| Product `Exam Week Highlighter Duo` | New-product test | Deleted right after the test |
| `Spiral Grid Lecture Notebook` price 149 -> 159 | Edit test | Set back to 149 |
| A9: `Study Gear` renamed to `Study Gear & Tech` | Remount test | Renamed back |
| A8: `Gel Ink Exam Pen Pack` `is_available = false` | Hidden-product test | Set back to `true` |

Final database state, checked with SQL after the tests: 5 categories, 16 products, all 16 available, and no test rows left.
