# CampusStore Mobile (`campusstore-mobile`)

A progressive React Native + Expo Router campus essentials browsing app built strictly within Class 1 and Class 2 concepts.

## Current Milestone: Assignment 4 (`assignment-4`)
- **Typed Product Data (`src/data/products.ts`):** `Product` type (`id`, `categoryId`, `name`, `price`, `quantity`, `image`) with 13 distinct campus products across 5 categories (`>= 2` products per category).
- **Reusable Component (`src/components/ProductCard.tsx`):** Displays product image (with fallback), 2-line name, quantity/pack size, `₹` price, and `ADD` `Pressable` button calling `onAdd(product)`.
- **Category Filtering (`src/app/category/[id].tsx`):** Filters `products` by `categoryId`, renders `ProductCard`s with `ScrollView` + `map`, and triggers a product-specific `"Coming Soon"` `Alert` on `ADD` (no cart state or storage).

## Run Locally
```bash
npm install
npx expo start
```
