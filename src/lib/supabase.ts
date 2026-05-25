/**
 * Supabase client bootstrap.
 *
 * Two modes:
 *   - **Real**:  EXPO_PUBLIC_SUPABASE_URL is set to a real Supabase project URL.
 *                The client is created with AsyncStorage so sessions persist
 *                across app restarts.
 *   - **Mock**:  No URL set, or still the placeholder. The exported `supabase`
 *                is a stub whose methods throw — so any accidental call in
 *                mock mode fails loudly instead of silently no-op'ing.
 *
 * Why `require()` instead of `import`? Metro tries to statically resolve
 * @supabase/supabase-js's native-only deps even when we don't need it on
 * web/SSR. Hiding the import behind an IIFE makes it tree-shake-friendly
 * and avoids module-resolution errors in mock mode where the package may
 * not even be installed.
 */

import type { SupabaseClient } from '@supabase/supabase-js';

const PLACEHOLDER_URL = 'https://your-project.supabase.co';
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const IS_MOCK_MODE: boolean =
  !SUPABASE_URL || SUPABASE_URL === PLACEHOLDER_URL;

function createRealClient(): SupabaseClient {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { createClient } = require('@supabase/supabase-js');
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;

  return createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
}

function createMockClient(): SupabaseClient {
  const refuse = (method: string): never => {
    throw new Error(
      `[supabase mock] ${method} called while running in mock mode. ` +
        'Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in .env ' +
        'to enable the real client.',
    );
  };

  // Returning a Proxy means any property access yields a function that
  // throws with a useful message — catches typos and accidental calls
  // without us having to enumerate every Supabase method.
  return new Proxy({} as SupabaseClient, {
    get(_target, prop) {
      return () => refuse(String(prop));
    },
  });
}

export const supabase: SupabaseClient = IS_MOCK_MODE
  ? createMockClient()
  : createRealClient();
