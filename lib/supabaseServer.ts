// lib/supabaseServer.ts — server-side Supabase admin client (service role)
//
// Uses the same URL-sanitization logic as lib/supabase.ts so a malformed
// NEXT_PUBLIC_SUPABASE_URL (trailing slash, stray /rest/v1, quotes, etc.)
// can't silently break server-side requests either.

import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { getSupabaseUrl } from './supabase';

/**
 * Returns the sanitized Supabase service-role (secret) key.
 * NEVER expose this key to the browser.
 */
function getServiceRoleKey(): string {
  let key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!key) {
    const msg =
      '[lib/supabaseServer] SUPABASE_SERVICE_ROLE_KEY is missing. ' +
      'Check that it is set in .env.local (Supabase Dashboard → Project Settings → API → service_role) ' +
      'and that you restarted `npm run dev` after editing it.';
    console.error(msg);
    throw new Error(msg);
  }

  return key.trim().replace(/^["']|["']$/g, '');
}

// This client bypasses RLS — use ONLY in trusted server routes
export function createAdminClient() {
  const url = getSupabaseUrl();
  const serviceKey = getServiceRoleKey();

  if (process.env.NODE_ENV !== 'production') {
    console.log(`[lib/supabaseServer] Initializing admin client → ${url}`);
  }

  return createSupabaseClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
