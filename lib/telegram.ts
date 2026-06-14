// lib/telegram.ts — helpers for sending messages via the Telegram Bot API
import type { Ticket } from './types';

const TELEGRAM_API = (token: string) => `https://api.telegram.org/bot${token}`;

/**
 * Sends a formatted booking-request message to the admin's Telegram chat,
 * with inline "Approve / Decline" buttons encoding the ticket ID.
 */
export async function sendBookingApprovalMessage(ticket: Ticket) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn('Telegram credentials are not configured — skipping notification.');
    return null;
  }

  const text = [
    '🔮 *New Booking Request*',
    '',
    `*Ticket ID:* \`${ticket.ticket_id}\``,
    `*Name:* ${escapeMarkdown(ticket.user_name)}`,
    `*Phone:* ${escapeMarkdown(ticket.phone)}`,
    `*Location:* ${escapeMarkdown(ticket.location)}`,
    `*Date:* ${ticket.requested_date}`,
    `*Time:* ${escapeMarkdown(ticket.requested_time)}`,
    ticket.service ? `*Service:* ${escapeMarkdown(ticket.service)}` : null,
    '',
    'Tap below to approve or decline this slot.',
  ]
    .filter(Boolean)
    .join('\n');

  const body = {
    chat_id: chatId,
    text,
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [
        [
          { text: '✅ Approve Slot', callback_data: `approve_${ticket.ticket_id}` },
          { text: '❌ Decline Slot', callback_data: `decline_${ticket.ticket_id}` },
        ],
      ],
    },
  };

  const res = await fetch(`${TELEGRAM_API(token)}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  if (!data.ok) {
    console.error('Telegram sendMessage failed:', data);
    return null;
  }
  return data.result?.message_id as number | undefined;
}

/**
 * Edits a previously-sent Telegram message to reflect the new ticket status
 * and remove the inline keyboard (since the action has been taken).
 */
export async function editBookingMessage(
  messageId: number,
  ticket: Ticket,
  newStatusLabel: string
) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const text = [
    `🔮 *Booking ${newStatusLabel}*`,
    '',
    `*Ticket ID:* \`${ticket.ticket_id}\``,
    `*Name:* ${escapeMarkdown(ticket.user_name)}`,
    `*Phone:* ${escapeMarkdown(ticket.phone)}`,
    `*Location:* ${escapeMarkdown(ticket.location)}`,
    `*Date:* ${ticket.requested_date}`,
    `*Time:* ${escapeMarkdown(ticket.requested_time)}`,
  ].join('\n');

  await fetch(`${TELEGRAM_API(token)}/editMessageText`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      message_id: messageId,
      text,
      parse_mode: 'Markdown',
    }),
  });
}

/**
 * Sends an acknowledgement back to the Telegram callback query so the
 * loading spinner on the inline button disappears.
 */
export async function answerCallbackQuery(callbackQueryId: string, text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return;

  await fetch(`${TELEGRAM_API(token)}/answerCallbackQuery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      callback_query_id: callbackQueryId,
      text,
      show_alert: false,
    }),
  });
}

function escapeMarkdown(text: string) {
  return text.replace(/([_*[\]()~`>#+\-=|{}.!])/g, '\\$1');
}
