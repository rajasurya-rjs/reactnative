import type { Category } from '@/types/category';

import { supabase, supabaseConfigError } from '../../utils/supabase';

// Data access for the catalogue. Screens call these functions and only deal
// with clean app types; they never see raw database rows.

// Every fetch resolves to EITHER data OR a readable error message. It never throws,
// so a screen only has to check which one it got.
export type FetchResult<T> = { data: T; error: null } | { data: null; error: string };

// A category row exactly as the database sends it: the id is a number (bigint).
type CategoryRow = { id: number; name: string; image: string };

// Normalize: Expo Router params are strings, so the id becomes a string here.
function toCategory(row: CategoryRow): Category {
  return { id: String(row.id), name: row.name, image: row.image };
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
