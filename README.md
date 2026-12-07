# CampusStore Mobile (`campusstore-mobile`)

A progressive React Native + Expo Router campus essentials browsing app built strictly within Class 1 and Class 2 concepts.

## Current Milestone: Assignment 3 (`assignment-3`)
- **Navigation Architecture:** Root `src/app/_layout.tsx` uses Expo Router `Stack`, while `src/app/(tabs)/_layout.tsx` preserves the native tab navigator (`Home` and `Explore`).
- **Dynamic Category Route (`src/app/category/[id].tsx`):** Reads `id` via typed `useLocalSearchParams`, finds the matching `Category` using `categories.find`, sets `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`, and shows a `"Products coming next"` placeholder.
- **Invalid Category Handling:** Navigating to `/category/999` renders a safe `"Category not found"` view with a `"Back to Home"` button.

## Run Locally
```bash
npm install
npx expo start
```
