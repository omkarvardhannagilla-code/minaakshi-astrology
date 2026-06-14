'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import BgCanvas from '../components/BgCanvas';
import Nav from '../components/Nav';
import LoginModal from '../components/LoginModal';
import ChatbotUI from '../components/ChatbotUI';
import { createClient } from '@/lib/supabase';
import type { Ticket } from '@/lib/types';
import type { User } from '@supabase/supabase-js';

export default function TicketsPage() {
  // Create the Supabase client ONCE for this component instance.
  // (Calling createClient() directly in the render body would make a brand
  // new client on every re-render, which breaks realtime channel teardown.)
  const supabase = useMemo(() => createClient(), []);
  const [user, setUser] = useState<User | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // Unique channel name per mount avoids the dev StrictMode double-mount
    // collision that caused: "cannot add postgres_changes callbacks ...
    // after subscribe()".
    const channelName = `tickets-realtime-${Math.random().toString(36).slice(2)}`;
    const channel = supabase.channel(channelName);

    async function fetchTickets(userId: string) {
      const { data, error } = await supabase
        .from('tickets')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (cancelled) return;
      if (error) {
        console.error('[tickets] Failed to fetch tickets:', error.message);
      } else if (data) {
        setTickets(data as Ticket[]);
      }
      setLoading(false);
    }

    async function init() {
      const { data: { session } } = await supabase.auth.getSession();
      const currentUser = session?.user ?? null;
      if (cancelled) return;

      setUser(currentUser);

      if (!currentUser) {
        setLoading(false);
        return;
      }

      await fetchTickets(currentUser.id);
      if (cancelled) return;

      // Attach the postgres_changes listener and THEN subscribe — never
      // call .on() after .subscribe() has already run on the same channel.
      channel
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'tickets',
            filter: `user_id=eq.${currentUser.id}`,
          },
          () => fetchTickets(currentUser.id)
        )
        .subscribe((status) => {
          if (process.env.NODE_ENV !== 'production') {
            console.log('[tickets] realtime channel status:', status);
          }
        });
    }

    init();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <BgCanvas />
      <Nav onAuthClick={() => setAuthOpen(true)} />

      <main style={{ paddingTop: 'calc(var(--nav-h) + 50px)', minHeight: '100vh' }}>
        <div className="container" style={{ paddingBottom: '100px' }}>
          <div className="sh" style={{ textAlign: 'left', marginBottom: '40px' }}>
            <div className="sh-ey">Your Portal</div>
            <h1 className="sh-t" style={{ textAlign: 'left' }}>
              My <span className="gold-grad">Reading Requests</span>
            </h1>
            <p className="sh-d" style={{ textAlign: 'left', margin: 0 }}>
              Track the real-time status of every session you&apos;ve requested
              through the Astro Assistant.
            </p>
          </div>

          {!user && !loading && (
            <div className="ticket-card" style={{ textAlign: 'center' }}>
              <p className="tm-me" style={{ marginBottom: '18px' }}>
                Please sign in to view your ticket history.
              </p>
              <button className="btn-p" onClick={() => setAuthOpen(true)}>
                Sign In
              </button>
            </div>
          )}

          {loading && <p className="tm-me">Loading your tickets…</p>}

          {user && !loading && tickets.length === 0 && (
            <div className="ticket-card" style={{ textAlign: 'center' }}>
              <p className="tm-me" style={{ marginBottom: '18px' }}>
                You don&apos;t have any reading requests yet. Open the chat
                assistant to book your first session!
              </p>
              <Link href="/" className="btn-g">Back to Home</Link>
            </div>
          )}

          {user && tickets.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {tickets.map((t) => (
                <div className="ticket-card" key={t.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
                    <div>
                      <div className="tm-ey" style={{ marginBottom: '4px' }}>Ticket #{t.ticket_id}</div>
                      <div className="tm-ti" style={{ marginBottom: 0, fontSize: '18px' }}>
                        {t.service || 'General Reading'}
                      </div>
                    </div>
                    <span className={`status-pill status-${t.status.toLowerCase()}`}>
                      {t.status}
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                    <InfoBlock label="Date" value={t.requested_date} />
                    <InfoBlock label="Time" value={t.requested_time} />
                    <InfoBlock label="Location" value={t.location} />
                    <InfoBlock label="Requested" value={new Date(t.created_at).toLocaleString()} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {authOpen && <LoginModal onClose={() => setAuthOpen(false)} />}
      <ChatbotUI />
    </>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="tm-st" style={{ marginTop: 0 }}>{label}</div>
      <div className="tm-me">{value}</div>
    </div>
  );
}
