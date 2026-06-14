'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase';
import type { ChatMessage } from '@/lib/types';

// Booking draft mirrors lib/assistant.ts BookingDraft. We persist it between
// turns so the server-side state machine knows which step we're on.
interface BookingDraft {
  stage: 'idle' | 'service' | 'date' | 'time' | 'location' | 'ready';
  service?: string;
  date?: string;
  time?: string;
  location?: string;
}

const WELCOME: ChatMessage = {
  role: 'model',
  parts:
    "🔮 Welcome to Minaakshi Astrology, Numerology & Tarot. I'm here to answer your questions about astrology, numerology, or tarot — and I can help you book a personal reading session. How can I help you today?",
};

export default function ChatbotUI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [draft, setDraft] = useState<BookingDraft>({ stage: 'idle' });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  // Create the Supabase client once, not on every render.
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const newMessages: ChatMessage[] = [...messages, { role: 'user', parts: text }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      // Attach the logged-in user's info (if any) so the backend can
      // pre-fill name/phone and link any created ticket to this account.
      const { data: { session } } = await supabase.auth.getSession();
      const user = session?.user;

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          draft,
          user: user
            ? {
                id: user.id,
                name: (user.user_metadata?.full_name as string) || '',
                phone: (user.user_metadata?.phone as string) || '',
                email: user.email || '',
              }
            : null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      // Persist the updated booking draft for the next turn.
      if (data.draft) setDraft(data.draft);
      setMessages((prev) => [...prev, { role: 'model', parts: data.reply }]);
    } catch (err) {
      const detail = err instanceof Error ? err.message : String(err);
      console.error('[ChatbotUI] chat request failed:', detail);
      // In development, show the real error so you can debug without the
      // terminal. In production, show a friendly generic message.
      const isDev = process.env.NODE_ENV !== 'production';
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          parts: isDev
            ? `⚠️ [dev] ${detail}`
            : '✦ My apologies, the cosmic connection was interrupted. Please try again in a moment.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        className="chat-fab"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Open astrology chat'}
      >
        {open ? '✕' : '🔮'}
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-head">
            <div>
              <div className="tm-ti" style={{ fontSize: '15px', marginBottom: '2px' }}>
                Astro Assistant
              </div>
              <div className="tm-ey" style={{ marginBottom: 0 }}>Minaakshi · AI Guide</div>
            </div>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div className={`chat-bubble ${m.role === 'user' ? 'user' : 'model'}`} key={i}>
                {m.parts}
              </div>
            ))}
            {loading && (
              <div className="chat-bubble model">✦ Consulting the stars…</div>
            )}
          </div>

          <form className="chat-input-row" onSubmit={sendMessage}>
            <input
              className="chat-input"
              type="text"
              placeholder="Ask about astrology, tarot, or book a reading…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button className="chat-send" type="submit" disabled={loading || !input.trim()} aria-label="Send">
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}
