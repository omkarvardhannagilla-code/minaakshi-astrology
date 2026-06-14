// app/api/chat/route.ts
// Chatbot backend + booking workflow.
//
// PRIMARY MODE: a built-in, rule-based assistant (lib/assistant.ts) that
// answers site questions and runs the booking flow. This requires NO AI API,
// NO key, NO quota — it works 100% free, always.
//
// OPTIONAL: if USE_GEMINI=true AND a working GEMINI_API_KEY is present, the
// route will try Gemini for richer free-text answers, but ONLY for general
// questions (not the booking flow). If Gemini fails for any reason (quota,
// bad key, etc.), it silently falls back to the rule-based reply — so the
// chatbot never breaks.
//
// When a booking is completed (valid weekday slot + location), the route:
//   1. Inserts a 'Pending' row into Supabase `tickets`.
//   2. Sends a Telegram message with Approve/Decline inline buttons.
//   3. Returns the friendly "waiting for approval" confirmation.

import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseServer';
import { sendBookingApprovalMessage } from '@/lib/telegram';
import { runAssistant, type BookingDraft } from '@/lib/assistant';
import type { ChatMessage } from '@/lib/types';

const USE_GEMINI = process.env.USE_GEMINI === 'true';
const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-2.0-flash';

const CONFIRMATION_MSG = (ticketId: string) =>
  `Waiting for the approval from the team, please wait or look back at the tickets session in the portal for knowing if your request accepted or not, usually you will get a reply with in 1hr! (Ticket ID: ${ticketId})`;

interface ChatRequestBody {
  messages: ChatMessage[];
  user: { id: string; name: string; phone: string; email?: string } | null;
  draft?: BookingDraft;
}

export async function POST(req: NextRequest) {
  console.log('\n[api/chat] ── New request ──────────────────────────────');

  try {
    let body: ChatRequestBody;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON in request body.' }, { status: 400 });
    }

    const { messages, user } = body;
    const draft: BookingDraft = body.draft ?? { stage: 'idle' };

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'messages array is required.' }, { status: 400 });
    }

    console.log('[api/chat] msgs:', messages.length, '| user:', user ? user.id : 'guest', '| stage:', draft.stage);

    // ── Run the rule-based assistant / booking state machine ────────────
    const result = runAssistant(messages, draft);

    // ── If a booking was completed, create the ticket + notify Telegram ──
    if (result.booking) {
      console.log('[api/chat] Booking complete — creating ticket:', result.booking);
      const ticket = await createTicketAndNotify(result.booking, user);
      return NextResponse.json({
        reply: CONFIRMATION_MSG(ticket.ticket_id),
        draft: { stage: 'idle' }, // reset for the next booking
      });
    }

    // ── Optionally enrich a general (non-booking) reply with Gemini ──────
    let reply = result.reply;
    if (USE_GEMINI && draft.stage === 'idle' && result.draft.stage === 'idle') {
      const geminiReply = await tryGemini(messages, user);
      if (geminiReply) reply = geminiReply;
    }

    return NextResponse.json({ reply, draft: result.draft });
  } catch (err: any) {
    console.error('[api/chat] ✗ UNHANDLED ERROR:', { message: err?.message, stack: err?.stack });
    return NextResponse.json({ error: err?.message || 'Internal server error.' }, { status: 500 });
  }
}

// ──────────────────────────────────────────────────────────────────────────
// Optional Gemini enrichment. Returns null on ANY failure so the caller can
// fall back to the rule-based reply.
// ──────────────────────────────────────────────────────────────────────────
async function tryGemini(
  messages: ChatMessage[],
  user: { id: string; name: string; phone: string; email?: string } | null
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim().replace(/^["']|["']$/g, '');
  if (!apiKey) return null;

  try {
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(apiKey);

    const systemInstruction =
      'You are the assistant for "Minaakshi Astrology, Numerology & Tarot". ' +
      'Answer ONLY questions about astrology, numerology, tarot, and this studio\'s services. ' +
      'Keep replies warm, concise (2-4 sentences). The studio is open Mon-Fri, closed weekends. ' +
      'If the user wants to book, tell them to say "book a reading" to start the booking flow.';

    // Gemini requires history to start with a 'user' turn — strip leading model turns.
    const raw = messages.slice(0, -1).map((m) => ({ role: m.role, parts: [{ text: m.parts }] }));
    let firstUser = raw.findIndex((h) => h.role === 'user');
    if (firstUser === -1) firstUser = raw.length;
    const history = raw.slice(firstUser);
    const lastMessage = messages[messages.length - 1];

    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL, systemInstruction });
    const chat = model.startChat({ history });
    const result = await chat.sendMessage(lastMessage.parts);
    const text = result.response.text();
    console.log('[api/chat] ✓ Gemini enrichment used.');
    return text;
  } catch (err: any) {
    // Quota, bad key, model 404, network — doesn't matter, just fall back.
    console.warn('[api/chat] Gemini enrichment unavailable, using rule-based reply. Reason:', err?.message);
    return null;
  }
}

// ──────────────────────────────────────────────────────────────────────────
// Ticket creation + Telegram notification
// ──────────────────────────────────────────────────────────────────────────
async function createTicketAndNotify(
  booking: { service: string; date: string; time: string; location: string },
  user: { id: string; name: string; phone: string; email?: string } | null
) {
  const ticketId = `TKT-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
  const row: any = {
    ticket_id: ticketId,
    user_id: user?.id ?? null,
    user_name: user?.name || 'Guest',
    phone: user?.phone || 'Not provided',
    location: booking.location,
    requested_date: booking.date,
    requested_time: booking.time,
    service: booking.service || null,
    status: 'Pending',
  };

  let supabase;
  try {
    supabase = createAdminClient();
  } catch (e: any) {
    console.error('[api/chat] ✗ Supabase admin client failed:', e?.message);
    await safeTelegram(row);
    return { ticket_id: ticketId };
  }

  const { data, error } = await supabase.from('tickets').insert(row).select().single();

  if (error) {
    console.error('[api/chat] ✗ Ticket insert failed:', {
      message: error.message, details: error.details, hint: error.hint, code: error.code,
    });
    await safeTelegram(row);
    return { ticket_id: ticketId };
  }

  console.log('[api/chat] ✓ Ticket inserted:', data.ticket_id);
  const messageId = await safeTelegram(data);
  if (messageId) {
    await supabase.from('tickets').update({ telegram_msg_id: messageId }).eq('id', data.id);
  }
  return data;
}

async function safeTelegram(row: any): Promise<number | undefined> {
  try {
    const id = await sendBookingApprovalMessage(row);
    if (id) console.log('[api/chat] ✓ Telegram sent (message_id =', id, ')');
    else console.warn('[api/chat] ⚠ Telegram not sent — check TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID.');
    return id ?? undefined;
  } catch (e: any) {
    console.error('[api/chat] ✗ Telegram failed:', e?.message);
    return undefined;
  }
}
