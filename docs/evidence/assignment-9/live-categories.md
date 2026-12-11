# Assignment 9 evidence: live Home categories

Captured on 2026-12-11. The app ran on Expo web (`npx expo start --web`) at a 390x844 phone viewport, driven by a Playwright script, against my own Supabase project using the **publishable key** from a git-ignored `.env`.

| # | Scenario | How it was tested | Result | Screenshot |
| --- | --- | --- | --- | --- |
| 1 | Home loads categories from Supabase | Open Home | 5 live categories in the CategoryCard grid; the request was `GET /rest/v1/category?select=id,name,image&order=id.asc` | [home-live-categories.png](home-live-categories.png) |
| 2 | Loading state | The category request was held for 4 s | Spinner + "Loading campus aisles..." | [home-loading.png](home-loading.png) |
| 3 | Request error (network) | The category request was aborted | "Could not load categories" card with the error message, no crash | [home-request-error.png](home-request-error.png) |
| 4 | Request error (server) | Controlled `401 permission denied` response | The Postgres message is shown in the error card | (same card) |
| 5 | Empty catalogue | Controlled empty response `[]` | "No campus aisles yet" card, no grid and no local fallback | [home-empty.png](home-empty.png) |
| 6 | Missing configuration | Web build exported with **no** `.env` | "Supabase is not configured: EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY missing..."; no request was sent and nothing crashed | [home-missing-config.png](home-missing-config.png) |
| 7 | Edit in DB, then remount | Owner renamed `Study Gear` to `Study Gear & Tech` in the database, then Home was reloaded | The new name appeared with no source edit. The name was then restored and the reload shows `Study Gear` again. | [home-after-db-edit.png](home-after-db-edit.png) |
| 8 | Navigation still works | Typed in search, cleared it, tapped *Study Gear* (live id `6`) | Search preview shown; `/category/6` opens the aligned local record with 3 products; Back returns Home | [category-6-local-checkpoint.png](category-6-local-checkpoint.png) |

Demo recording (Playwright video of run 1 and run 8): [demo-a9.webm](demo-a9.webm).

**Checkpoint limitation (by design for A9):** the category screen still reads the A5 local arrays, with ids realigned to the database ids 4 to 8. Products added or edited in Supabase (for example `Dark Chocolate Study Bites` or the new notebook image) do not show there yet. A category created only in the database would show "Category not found". Assignment 10 replaces this with live product queries.
