// app/api/telegram-webhook/route.ts
// Public endpoint that receives inbound updates from Telegram.
// Handles the "✅ Approve Slot" / "❌ Decline Slot" inline-keyboard callbacks
// sent from /api/chat, updates the corresponding Supabase ticket, edits the
// Telegram message to remove the buttons, and answers the callback query.

import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabaseServer';
import { answerCallbackQuery, editBookingMessage } from '@/lib/telegram';

export async function POST(req: NextRequest) {
  try {
    const update = await req.json();

    const callback = update?.callback_query;
    if (!callback) {
      // Not a callback query (could be a regular message) — acknowledge and ignore.
      return NextResponse.json({ ok: true });
    }

    const data: string = callback.data || '';
    const callbackId: string = callback.id;
    const messageId: number | undefined = callback.message?.message_id;

    const [action, ticketId] = data.split('_');

    if (!ticketId || (action !== 'approve' && action !== 'decline')) {
      await answerCallbackQuery(callbackId, '⚠️ Unrecognized action.');
      return NextResponse.json({ ok: true });
    }

    const supabase = createAdminClient();

    const { data: ticket, error: fetchError } = await supabase
      .from('tickets')
      .select('*')
      .eq('ticket_id', ticketId)
      .single();

    if (fetchError || !ticket) {
      await answerCallbackQuery(callbackId, '⚠️ Ticket not found.');
      return NextResponse.json({ ok: true });
    }

    const newStatus = action === 'approve' ? 'Approved' : 'Declined';

    const { data: updated, error: updateError } = await supabase
      .from('tickets')
      .update({ status: newStatus })
      .eq('ticket_id', ticketId)
      .select()
      .single();

    if (updateError || !updated) {
      await answerCallbackQuery(callbackId, '⚠️ Failed to update ticket.');
      return NextResponse.json({ ok: true });
    }

    // Edit the original Telegram message to remove the inline keyboard
    // and reflect the new status.
    if (messageId) {
      await editBookingMessage(messageId, updated, newStatus);
    }

    await answerCallbackQuery(
      callbackId,
      action === 'approve'
        ? `✅ Slot approved for ${updated.user_name}.`
        : `❌ Slot declined for ${updated.user_name}.`
    );

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('Error in /api/telegram-webhook:', err);
    return NextResponse.json({ ok: false, error: err?.message }, { status: 500 });
  }
}

// Telegram may send a GET request to verify the webhook URL is reachable.
export async function GET() {
  return NextResponse.json({ ok: true, message: 'Telegram webhook is live.' });
}
