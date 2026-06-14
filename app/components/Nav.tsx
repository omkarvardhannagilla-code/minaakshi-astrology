'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';

const LINKS = [
  { href: '/#services', label: 'Services' },
  { href: '/#numerology', label: 'Numerology' },
  { href: '/#tarot', label: 'Tarot' },
  { href: '/#certificates', label: 'Credentials' },
  { href: '/#contact', label: 'Contact' },
];

export default function Nav({ onAuthClick }: { onAuthClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track auth state so the nav reflects login status live (and updates the
  // moment the magic-link callback establishes a session).
  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setOpen(false);
    window.location.href = '/';
  }

  const firstName =
    (user?.user_metadata?.full_name as string)?.split(' ')[0] ||
    user?.email?.split('@')[0] ||
    'Account';

  return (
    <>
      <nav className={scrolled ? 'sc' : ''}>
        <div className="nav-in">
          <Link href="/" className="n-logo">
            Minaakshi<br />Astrology · Numerology · Tarot
          </Link>
          <ul className="n-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {user ? (
              <>
                <Link href="/tickets" className="n-cta" style={{ textDecoration: 'none' }}>
                  My Portal
                </Link>
                <button
                  className="n-cta"
                  onClick={handleSignOut}
                  style={{ borderColor: 'rgba(224,64,64,0.4)', color: '#e08080' }}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button className="n-cta" onClick={onAuthClick}>
                Sign In
              </button>
            )}
            <button
              className="burger"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mob-nav ${open ? 'open' : ''}`}>
        <button className="mob-close" aria-label="Close menu" onClick={() => setOpen(false)}>
          ✕
        </button>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        {user ? (
          <>
            <Link href="/tickets" className="btn-g" onClick={() => setOpen(false)}>
              My Portal ({firstName})
            </Link>
            <button className="btn-p" onClick={handleSignOut}>
              Sign Out
            </button>
          </>
        ) : (
          <button
            className="btn-p"
            onClick={() => {
              setOpen(false);
              onAuthClick();
            }}
          >
            Sign In
          </button>
        )}
      </div>
    </>
  );
}
