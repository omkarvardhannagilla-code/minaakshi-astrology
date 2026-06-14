'use client';

// app/auth/callback/page.tsx
// Magic-link landing page (CLIENT component).
//
// Why client-side and not a server route? Supabase magic links can deliver
// the session in one of two ways depending on project config:
//   1. PKCE flow  → `?code=...` query param (readable by the server)
//   2. Implicit   → `#access_token=...` URL HASH fragment (NEVER sent to the
//                    server — only the browser can read it)
// The default email template often uses the hash style, which is why a
// server route silently failed to establish the session. The browser
// Supabase client automatically detects AND consumes BOTH styles on load
// (detectSessionInUrl), so doing this on the client is the reliable path.

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState('Completing your sign-in…');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    async function finishSignIn() {
      // 1. If a PKCE `?code=` is present, exchange it explicitly.
      const url = new URL(window.location.href);
      const code = url.searchParams.get('code');

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          console.error('[auth/callback] exchangeCodeForSession failed:', error.message);
        }
      }

      // 2. Give the client a beat to auto-parse any hash token (#access_token),
      //    then check whether we actually have a session.
      const { data: { session } } = await supabase.auth.getSession();

      if (session) {
        console.log('[auth/callback] ✓ Signed in as', session.user.email);
        setMessage('Signed in! Redirecting to your portal…');
        // Clean the token out of the URL and go to the portal.
        router.replace('/tickets');
      } else {
        console.error('[auth/callback] No session found after callback.');
        setIsError(true);
        setMessage(
          'We could not complete the sign-in. The link may have expired or already been used. Please request a new sign-in link.'
        );
      }
    }

    finishSignIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '24px',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ fontSize: '48px', marginBottom: '20px' }} className={isError ? '' : 'spin'}>
        ✦
      </div>
      <h1 className="tm-ti" style={{ marginBottom: '12px' }}>
        {isError ? 'Sign-In Incomplete' : 'Welcome Back'}
      </h1>
      <p className="tm-me" style={{ maxWidth: '420px', marginBottom: isError ? '24px' : 0 }}>
        {message}
      </p>
      {isError && (
        <a href="/" className="btn-p">
          Back to Home
        </a>
      )}
    </div>
  );
}
