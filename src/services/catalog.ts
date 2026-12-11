import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

import { supabase, supabaseConfigError } from '../../utils/supabase';

// Data access for the catalogue. Screens call these functions and only deal
// with clean app types; they never see raw database rows.

// Every fetch resolves to EITHER data OR a readable error message. It never throws,
// so a screen only has to check which one it got.
export type FetchResult<T> = { data: T; error: null } | { data: null; error: string };

// Rows exactly as the database sends them: ids are numbers (bigint) and
// price is a Postgres numeric.
type CategoryRow = { id: number; name: string; image: string };
type ProductRow = {
  id: number;
  name: string;
  image: string;
  category_id: number;
  quantity: string;
  price: number | string;
};

// Normalize: Expo Router params are strings, so ids become strings here.
function toCategory(row: CategoryRow): Category {
  return { id: String(row.id), name: row.name, image: row.image };
}

// Normalize: ids to strings, price to a real number.
function toProduct(row: ProductRow): Product {
  return {
    id: String(row.id),
    name: row.name,
    image: row.image,
    category_id: String(row.category_id),
    quantity: row.quantity,
    price: Number(row.price),
  };
}

// Database ids are positive whole numbers that fit in a bigint. Any other route
// value (for example "abc") can never match a category, so we skip the request.
function isDatabaseId(value: string): boolean {
  return /^[0-9]{1,18}$/.test(value);
}

function failure(message: string): { data: null; error: string } {
  return { data: null, error: message };
}

export async function fetchCategories(): Promise<FetchResult<Category[]>> {
  if (!supabase) {
    return failure(supabaseConfigError ?? 'Supabase is not configured.');
  }

  try {
    const { data, error } = await supabase
      .from('category')
      .select('id,name,image') // only the columns the UI needs
      .order('id', { ascending: true });

    if (error) {
      return failure(`Could not load categories: ${error.message}`);
    }
    return { data: (data ?? []).map(toCategory), error: null };
  } catch {
    return failure('Could not reach the CampusStore server. Check your internet connection.');
  }
}

// category === null means "no such category" (not found), which is different
// from a request error. products can be an empty array for a valid category.
export type CategoryDetails = { category: Category | null; products: Product[] };

export async function fetchCategoryWithProducts(
  id: string
): Promise<FetchResult<CategoryDetails>> {
  if (!supabase) {
    return failure(supabaseConfigError ?? 'Supabase is not configured.');
  }
  if (!isDatabaseId(id)) {
    return { data: { category: null, products: [] }, error: null };
  }

  try {
    // The two queries do not depend on each other, so run them at the same time.
    const [categoryResult, productsResult] = await Promise.all([
      supabase
        .from('category')
        .select('id,name,image')
        .eq('id', id)
        .maybeSingle(), // zero rows -> data is null (not an error)
      supabase
        .from('products')
        .select('id,name,image,category_id,quantity,price')
        .eq('category_id', id) // filtered on the server, not in the app
        .order('id', { ascending: true }),
    ]);

    if (categoryResult.error) {
      return failure(`Could not load this category: ${categoryResult.error.message}`);
    }
    if (productsResult.error) {
      return failure(`Could not load products: ${productsResult.error.message}`);
    }

    return {
      data: {
        category: categoryResult.data ? toCategory(categoryResult.data) : null,
        products: (productsResult.data ?? []).map(toProduct),
      },
      error: null,
    };
  } catch {
    return failure('Could not reach the CampusStore server. Check your internet connection.');
  }
}
