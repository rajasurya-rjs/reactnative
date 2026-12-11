import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Expo copies EXPO_PUBLIC_* values from .env into the app bundle at build time.
// They must be written exactly like this (process.env.NAME) to be replaced.
// Only the PUBLISHABLE key belongs here; never the secret key or DB password.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

let client: SupabaseClient | null = null;
let configError: string | null = null;

if (!supabaseUrl || !supabaseKey) {
  const missing = [
    !supabaseUrl ? 'EXPO_PUBLIC_SUPABASE_URL' : null,
    !supabaseKey ? 'EXPO_PUBLIC_SUPABASE_KEY' : null,
  ].filter(Boolean);
  configError =
    `Supabase is not configured: ${missing.join(' and ')} missing. ` +
    'Copy .env.example to .env, fill in your project URL and publishable key, then restart with npx expo start -c.';
} else {
  try {
    client = createClient(supabaseUrl, supabaseKey, {
      // CampusStore has no login yet, so there is no session to store or refresh.
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
  } catch {
    configError = 'EXPO_PUBLIC_SUPABASE_URL is not a valid URL. Check your .env file.';
  }
}

// null when configuration is missing; screens then show supabaseConfigError instead of crashing.
export const supabase = client;
export const supabaseConfigError = configError;
