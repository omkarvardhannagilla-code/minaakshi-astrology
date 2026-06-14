// lib/assistant.ts
// A lightweight, ZERO-DEPENDENCY rule-based assistant + booking state machine.
// This powers the chatbot with NO external AI API, NO API key, NO quota — it
// works 100% free forever. (The /api/chat route can optionally try Gemini
// first and fall back to this if Gemini is unavailable.)
//
// It does two jobs:
//   1. Answers common questions about the site/services/hours.
//   2. Runs a step-by-step booking flow (service → date → time → location),
//      validating that the date is a weekday.

import { SERVICES } from './data';
import type { ChatMessage } from './types';

export interface BookingDraft {
  stage: 'idle' | 'service' | 'date' | 'time' | 'location' | 'ready';
  service?: string;
  date?: string;      // YYYY-MM-DD
  time?: string;
  location?: string;
}

export interface AssistantResult {
  reply: string;
  // When the flow has gathered everything for a valid weekday slot, this is
  // populated and the route should create the ticket + Telegram message.
  booking?: { service: string; date: string; time: string; location: string };
  // Updated draft to send back to the client to persist across turns.
  draft: BookingDraft;
}

const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

// ── Date parsing helpers ─────────────────────────────────────────────────
function pad(n: number) {
  return String(n).padStart(2, '0');
}
function toISO(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function isWeekendISO(iso: string): boolean {
  const d = new Date(`${iso}T00:00:00`);
  const day = d.getDay();
  return day === 0 || day === 6;
}

/**
 * Best-effort natural-language date parser. Handles:
 *   - "2026-06-20" (ISO)
 *   - "20/06/2026" or "20-06-2026" (DD/MM/YYYY)
 *   - "tomorrow", "today"
 *   - "next monday", "monday", "this friday", etc.
 * Returns an ISO date string or null if it can't parse.
 */
export function parseDate(input: string): string | null {
  const text = input.trim().toLowerCase();
  const today = new Date();

  // ISO YYYY-MM-DD
  const iso = text.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;

  // DD/MM/YYYY or DD-MM-YYYY
  const dmy = text.match(/(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})/);
  if (dmy) {
    let [, dd, mm, yy] = dmy;
    let year = yy.length === 2 ? `20${yy}` : yy;
    return `${year}-${pad(Number(mm))}-${pad(Number(dd))}`;
  }

  if (text.includes('today')) return toISO(today);
  if (text.includes('tomorrow')) {
    const t = new Date(today);
    t.setDate(t.getDate() + 1);
    return toISO(t);
  }

  // Day-of-week mentions ("monday", "next friday", etc.)
  for (let i = 0; i < WEEKDAYS.length; i++) {
    if (text.includes(WEEKDAYS[i])) {
      const target = i;
      const result = new Date(today);
      const cur = result.getDay();
      let diff = (target - cur + 7) % 7;
      // "next X" or same-day mention → push to next week if it's today/past
      if (diff === 0 || text.includes('next')) diff = diff === 0 ? 7 : diff + (text.includes('next') ? 7 : 0);
      result.setDate(result.getDate() + diff);
      return toISO(result);
    }
  }

  return null;
}

function prettyDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// ── Intent detection ─────────────────────────────────────────────────────
function wantsToBook(text: string): boolean {
  return /\b(book|booking|appointment|reading|session|schedule|reserve|consult|slot)\b/i.test(text);
}
function isGreeting(text: string): boolean {
  return /\b(hi|hello|hey|namaste|greetings|good (morning|afternoon|evening))\b/i.test(text);
}
function asksServices(text: string): boolean {
  return /\b(service|services|offer|do you|what can|provide|reading types|kinds)\b/i.test(text);
}
function asksHours(text: string): boolean {
  return /\b(hour|hours|open|timing|timings|when.*open|days|closed|weekend|saturday|sunday)\b/i.test(text);
}
function asksTarot(text: string): boolean {
  return /\btarot\b/i.test(text);
}
function asksNumerology(text: string): boolean {
  return /\b(numerology|number|life path)\b/i.test(text);
}
function asksPriceContact(text: string): boolean {
  return /\b(price|cost|fee|charge|contact|phone|email|reach|address)\b/i.test(text);
}

const SERVICE_LIST = SERVICES.map((s) => s.name).join(', ');

/**
 * Main entry point. Given the full message history and the current booking
 * draft, returns the assistant's reply and an updated draft.
 */
export function runAssistant(messages: ChatMessage[], draft: BookingDraft): AssistantResult {
  const last = messages[messages.length - 1]?.parts?.trim() || '';
  const text = last.toLowerCase();

  // ── If we're mid-booking, continue the flow ──────────────────────────
  if (draft.stage !== 'idle' && draft.stage !== 'ready') {
    return continueBooking(last, draft);
  }

  // ── Start booking ────────────────────────────────────────────────────
  if (wantsToBook(text)) {
    return {
      reply:
        "Wonderful! I'd be delighted to help you book a session. ✦\n\nWhich service would you like? For example: " +
        SERVICE_LIST.split(', ').slice(0, 6).join(', ') +
        ', and more. Just tell me what you\'re interested in.',
      draft: { ...draft, stage: 'service' },
    };
  }

  // ── Informational answers ────────────────────────────────────────────
  if (isGreeting(text) && last.length < 30) {
    return {
      reply:
        "Namaste! 🙏 Welcome to Minaakshi Astrology, Numerology & Tarot. I can tell you about our services, or help you book a reading session. What would you like to know?",
      draft,
    };
  }

  if (asksServices(text)) {
    return {
      reply: `We offer a wide range of sacred services, including: ${SERVICE_LIST}. ✦\n\nWould you like to book any of these? Just say "book a reading" to begin.`,
      draft,
    };
  }

  if (asksHours(text)) {
    return {
      reply:
        'Our studio is open Monday through Friday. We are closed on Saturdays and Sundays. ✦ You can book any weekday slot — would you like to schedule one?',
      draft,
    };
  }

  if (asksTarot(text)) {
    return {
      reply:
        'Tarot is a 78-card system used for reflection and insight — the 22 Major Arcana cards trace the soul\'s journey from The Fool to The World. Minaakshi is a certified tarot reader. You can explore all the cards in the Tarot section of this site, or book a personal tarot reading. Shall I help you book one?',
      draft,
    };
  }

  if (asksNumerology(text)) {
    return {
      reply:
        'Numerology reveals the vibration behind your numbers — in the Vedic system, each number 1–9 is ruled by a planet. Your Life Path number (from your birth date) reflects your soul\'s purpose. Explore the Numerology section on this site, or book a personal numerology reading. Would you like to book?',
      draft,
    };
  }

  if (asksPriceContact(text)) {
    return {
      reply:
        'For pricing and personal contact details, the best way is to book a session request — Minaakshi\'s team will personally reach out to confirm everything within about an hour. Would you like to request a booking now?',
      draft,
    };
  }

  // ── Fallback ─────────────────────────────────────────────────────────
  return {
    reply:
      "I can help you with information about our astrology, numerology, and tarot services — or help you book a reading session. ✦ Try asking about our services, or say \"I'd like to book a reading\" to get started.",
    draft,
  };
}

function continueBooking(input: string, draft: BookingDraft): AssistantResult {
  switch (draft.stage) {
    case 'service': {
      // Try to match a known service, else accept whatever they typed.
      const matched =
        SERVICES.find((s) => input.toLowerCase().includes(s.name.toLowerCase().split(' ')[0]))?.name ||
        input.trim();
      return {
        reply: `Lovely choice — ${matched}. 📅 What date would you like? (We're open Monday–Friday. You can say something like "next Tuesday" or "2026-06-23".)`,
        draft: { ...draft, service: matched, stage: 'date' },
      };
    }

    case 'date': {
      const iso = parseDate(input);
      if (!iso) {
        return {
          reply:
            "I couldn't quite understand that date. Could you give it as a weekday name (like \"Thursday\") or in YYYY-MM-DD format (like 2026-06-25)?",
          draft,
        };
      }
      if (isWeekendISO(iso)) {
        return {
          reply: `${prettyDate(iso)} falls on a weekend, and our studio is closed Saturdays and Sundays. 🌙 Could you please pick a weekday (Monday–Friday)?`,
          draft, // stay on 'date'
        };
      }
      return {
        reply: `${prettyDate(iso)} works! ⏰ What time would you prefer? (e.g. "11:00 AM" or "4 PM")`,
        draft: { ...draft, date: iso, stage: 'time' },
      };
    }

    case 'time': {
      const time = input.trim();
      if (time.length < 1) {
        return { reply: 'Please share a preferred time, like "10:30 AM" or "5 PM".', draft };
      }
      return {
        reply: `Got it — ${time}. 📍 Lastly, what's your location (city/area)? This helps us prepare for your session.`,
        draft: { ...draft, time, stage: 'location' },
      };
    }

    case 'location': {
      const location = input.trim();
      if (location.length < 2) {
        return { reply: 'Please share your city or area so we can finalize the request.', draft };
      }
      const finalDraft: BookingDraft = { ...draft, location, stage: 'ready' };
      return {
        reply: '', // the route fills in the confirmation message after creating the ticket
        booking: {
          service: finalDraft.service!,
          date: finalDraft.date!,
          time: finalDraft.time!,
          location: finalDraft.location!,
        },
        draft: finalDraft,
      };
    }

    default:
      return {
        reply: 'How can I help you today?',
        draft: { ...draft, stage: 'idle' },
      };
  }
}
