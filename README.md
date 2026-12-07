# CampusStore Mobile (`campusstore-mobile`)

A progressive React Native + Expo Router campus essentials browsing app built strictly within Class 1 and Class 2 concepts.

## Current Milestone: Assignment 2 (`assignment-2`)
- **Controlled Search (`src/app/index.tsx`):** `useState` search query with conditional Clear button and `"Searching for: ..."` preview (no filtering yet).
- **Typed Category Data (`src/data/categories.ts`):** `Category` type (`id`, `name`, `image`) and 5 campus categories.
- **Reusable Component (`src/components/CategoryCard.tsx`):** Accessible `Pressable` card with image, fallback monogram on image error, and typed `onPress` callback.
- **Responsive Grid:** `categories.map` with stable `id` keys in a 2-column `flexWrap` grid; tapping a category displays a category-specific `Alert`.

## Run Locally
```bash
npm install
npx expo start
```
