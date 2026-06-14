// lib/supabase.ts — browser-side Supabase client (uses anon key)
//
// This file is intentionally defensive: a huge number of "weird" Supabase
// errors (400 Bad Request, "Invalid path specified in request URL", CORS
// failures, etc.) are actually caused by a malformed NEXT_PUBLIC_SUPABASE_URL
// — e.g. a trailing slash, a stray `/rest/v1` or `/auth/v1` suffix, quotes
// accidentally left in `.env.local`, or trailing whitespace/newlines.
//
// `getSupabaseUrl()` cleans all of that up. If the variable is genuinely
// missing it logs a loud, descriptive error — but during a server-side
// build/prerender pass (where these client components shouldn't really run
// anyway) it returns a harmless placeholder instead of throwing, so a
// missing env var produces a clear *runtime* message in the browser rather
// than a cryptic "prerender-error" that kills the whole `next build`.

import { createBrowserClient } from '@supabase/ssr';

const PLACEHOLDER_URL = 'https://placeholder.supabase.co';
const PLACEHOLDER_KEY = 'placeholder-anon-key';

const isBrowser = typeof window !== 'undefined';

/**
 * Returns a sanitized Supabase project URL, e.g. "https://xyz.supabase.co"
 * (no trailing slash, no extra path segments, no surrounding quotes/whitespace).
 */
export function getSupabaseUrl(): string {
  let url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!url) {
    const msg =
      '[lib/supabase] NEXT_PUBLIC_SUPABASE_URL is missing. ' +
      'Set it in .env.local (locally) or in your Vercel project Environment Variables, ' +
      'then restart the dev server / redeploy.';
    if (isBrowser) {
      console.error(msg);
    }
    // Don't throw during SSR/prerender — return a placeholder so the build
    // doesn't crash. Real requests in the browser will clearly fail with the
    // logged message above if the var is actually missing.
    return PLACEHOLDER_URL;
  }

  // Strip accidental surrounding quotes (e.g. NEXT_PUBLIC_SUPABASE_URL="https://...")
  url = url.trim().replace(/^["']|["']$/g, '');

  // Strip ANY trailing slashes and any accidental path suffix like
  // "/rest/v1", "/auth/v1", etc. — the Supabase SDK appends its own paths.
  url = url.replace(/\/+$/, '');
  const knownSuffixes = ['/rest/v1', '/auth/v1', '/storage/v1', '/realtime/v1'];
  for (const suffix of knownSuffixes) {
    if (url.endsWith(suffix)) {
      url = url.slice(0, -suffix.length);
    }
  }

  if (isBrowser && !/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)) {
    console.warn(
      `[lib/supabase] NEXT_PUBLIC_SUPABASE_URL ("${url}") doesn't look like a standard ` +
        'Supabase project URL (expected: https://<project-ref>.supabase.co). ' +
        'Double-check it in Supabase Dashboard → Project Settings → API → Project URL.'
    );
  }

  return url;
}

/**
 * Returns the sanitized Supabase anon (public) key.
 */
export function getSupabaseAnonKey(): string {
  let key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!key) {
    const msg =
      '[lib/supabase] NEXT_PUBLIC_SUPABASE_ANON_KEY is missing. ' +
      'Set it in .env.local (locally) or in your Vercel project Environment Variables, ' +
      'then restart the dev server / redeploy.';
    if (isBrowser) {
      console.error(msg);
    }
    return PLACEHOLDER_KEY;
  }

  return key.trim().replace(/^["']|["']$/g, '');
}

export function createClient() {
  const url = getSupabaseUrl();
  const anonKey = getSupabaseAnonKey();

  if (isBrowser && process.env.NODE_ENV !== 'production') {
    // Helpful one-time debug line — does NOT print the key itself.
    console.log(`[lib/supabase] Initializing browser client → ${url}`);
  }

  return createBrowserClient(url, anonKey, {
    auth: {
      // Persist the session across page loads and tabs.
      persistSession: true,
      // Keep the access token fresh automatically.
      autoRefreshToken: true,
      // Automatically detect & consume a session token present in the URL
      // (both PKCE `?code=` and implicit `#access_token=` styles). This is
      // what makes the magic-link callback work reliably in the browser.
      detectSessionInUrl: true,
    },
  });
}
