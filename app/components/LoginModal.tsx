'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase';

/**
 * Light validation/cleanup for the booking phone number. This number is
 * NOT used for authentication — it's stored on the user's profile so the AI
 * assistant can pre-fill it when creating a booking ticket.
 */
function normalizePhone(value: string): string {
  const digitsOnly = value.replace(/\D/g, '');
  if (!digitsOnly) return '';
  const trimmed = value.trim();
  if (trimmed.startsWith('+')) return `+${digitsOnly}`;
  return `+91${digitsOnly}`;
}

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const supabase = createClient();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorHint, setErrorHint] = useState<string | null>(null);

  function explainAuthError(message: string): string | null {
    const m = message.toLowerCase();
    if (m.includes('email provider') || (m.includes('email') && m.includes('disabled'))) {
      return 'The Email provider is disabled in Supabase. Go to Dashboard → Authentication → Providers → Email and toggle it ON, then save.';
    }
    if (m.includes('rate limit') || m.includes('too many') || m.includes('over_email_send_rate')) {
      return "You've hit Supabase's free email-sending rate limit (a few emails per hour on the default sender). Wait a few minutes and try again.";
    }
    if (m.includes('invalid') && m.includes('email')) {
      return 'Please double-check the email address — it needs to be a valid format like name@example.com.';
    }
    if (m.includes('redirect') || m.includes('url')) {
      return 'The magic-link redirect URL is not allowed. In Supabase → Authentication → URL Configuration, add your site URL (e.g. http://localhost:3000) to "Redirect URLs".';
    }
    return null;
  }

  async function sendMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setErrorHint(null);

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const formattedPhone = phone.trim() ? normalizePhone(phone) : '';

    setLoading(true);
    const redirectTo = `${window.location.origin}/auth/callback?next=/tickets`;
    console.log('[LoginModal] Sending magic link to:', email.trim(), 'redirectTo:', redirectTo);

    const { data, error: otpError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: redirectTo,
        data: { full_name: fullName.trim(), phone: formattedPhone },
        shouldCreateUser: true,
      },
    });

    setLoading(false);

    if (otpError) {
      console.error('[LoginModal] signInWithOtp error:', {
        message: otpError.message,
        name: (otpError as any).name,
        status: (otpError as any).status,
        full: otpError,
      });
      setError(otpError.message);
      setErrorHint(explainAuthError(otpError.message));
      return;
    }

    console.log('[LoginModal] Magic link sent:', data);
    setSent(true);
  }

  return (
    <div className="modal-ov" onClick={onClose}>
      <div className="auth-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-cl" onClick={onClose} aria-label="Close">✕</button>

        <div className="sh-ey" style={{ marginBottom: '10px' }}>Welcome</div>

        {!sent ? (
          <>
            <h3 className="tm-ti" style={{ marginBottom: '8px' }}>Sign In to Your Portal</h3>
            <p className="tm-me" style={{ marginBottom: '24px' }}>
              Enter your details and we&apos;ll email you a secure sign-in link —
              no password needed.
            </p>

            <form onSubmit={sendMagicLink} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label className="auth-label" htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  className="auth-input"
                  type="text"
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                />
              </div>
              <div>
                <label className="auth-label" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  className="auth-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
              <div>
                <label className="auth-label" htmlFor="phone">Mobile Number (for bookings)</label>
                <input
                  id="phone"
                  className="auth-input"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                />
              </div>

              {error && (
                <div
                  style={{
                    background: 'rgba(224,64,64,0.08)',
                    border: '1px solid rgba(224,64,64,0.3)',
                    borderRadius: 'var(--r)',
                    padding: '12px 14px',
                  }}
                >
                  <p style={{ color: '#e08080', fontSize: '12px', fontFamily: 'var(--font-inter), sans-serif', marginBottom: errorHint ? '6px' : 0 }}>
                    {error}
                  </p>
                  {errorHint && (
                    <p style={{ color: 'var(--text-m)', fontSize: '11px', fontFamily: 'var(--font-inter), sans-serif', lineHeight: 1.6 }}>
                      {errorHint}
                    </p>
                  )}
                </div>
              )}

              <button className="btn-p" type="submit" disabled={loading} style={{ width: '100%' }}>
                {loading ? 'Sending Link…' : 'Email Me a Sign-In Link'}
              </button>
            </form>
          </>
        ) : (
          <>
            <h3 className="tm-ti" style={{ marginBottom: '8px' }}>Check Your Email ✦</h3>
            <p className="tm-me" style={{ marginBottom: '20px', lineHeight: 1.7 }}>
              We sent a secure sign-in link to{' '}
              <strong style={{ color: 'var(--gold)' }}>{email}</strong>.
              Open the email and click the link to access your portal.
              You can close this window — the link opens in a new tab.
            </p>
            <p className="tm-me" style={{ fontSize: '12px', color: 'var(--text-m)', marginBottom: '20px' }}>
              Don&apos;t see it? Check your spam folder, or wait a minute and try again.
            </p>
            <button className="btn-g" onClick={() => setSent(false)} style={{ width: '100%' }}>
              Use a Different Email
            </button>
          </>
        )}
      </div>
    </div>
  );
}
