# Minaakshi — Astrology, Numerology & Tarot

A full-stack Next.js (App Router) site featuring:

- 🌙 A fully responsive, animated landing page (Tailwind + custom CSS)
- 🔐 **Free** passwordless **email OTP** login/signup via Supabase Auth
- 🎟️ A real-time **Tickets Portal** (`/tickets`) for tracking reading requests
- 🔮 A booking chatbot that works **with zero AI API key** (a built-in
  rule-based assistant handles site Q&A + the booking flow). Optionally
  upgradeable to Google Gemini for richer answers.
- 📲 A **100% free Telegram-based approval system** — bookings appear in your
  personal Telegram chat with one-tap "Approve / Decline" buttons

> **Why email OTP instead of phone/SMS OTP?** Real SMS OTP requires a paid
> Twilio (or similar) account — there's no free SMS tier for production use.
> Supabase's built-in email sending is free out of the box, so this project
> uses a 6-digit code sent to the user's email instead. The phone number is
> still collected (for the booking ticket / Telegram message) — it's just no
> longer used for login.

---

## 1. Install dependencies

```bash
cd minaakshi-astrology
npm install
```

## 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Fill in:

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Project Settings → API → "Project URL" (must end in `.supabase.co`, no trailing slash or extra path) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Same page → "anon public" key |
| `SUPABASE_SERVICE_ROLE_KEY` | Same page → "service_role" key (keep secret!) |
| `GEMINI_API_KEY` | *(optional)* Only if you set `USE_GEMINI=true`. Free key at https://aistudio.google.com/apikey |
| `TELEGRAM_BOT_TOKEN` | Message **@BotFather** on Telegram → `/newbot` |
| `TELEGRAM_CHAT_ID` | Message **@userinfobot** on Telegram to get your numeric ID |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` for local dev, your real domain after deploying |

**Restart `npm run dev` every time you change `.env.local`** — Next.js only
reads it on startup.

## 3. Set up the Supabase database

1. Supabase Dashboard → **SQL Editor** → New query.
2. Paste the entire contents of `supabase_schema.sql` and click **Run**.
   This creates `profiles` and `tickets` tables, RLS policies, and a trigger
   that auto-syncs `full_name` / `phone` / `email` from the signup form into
   `profiles`.

## 4. Enable Email Magic-Link login (free, ~1 minute)

This project uses **magic links** — the user gets an email with a "sign in"
link they click, which logs them in. This works on Supabase's **free built-in
email sender with no SMTP and no template editing required.**

1. Dashboard → **Authentication → Providers → Email** → make sure **Email** is
   toggled **ON** (it's on by default). Leave "Confirm email" on or off —
   either works with magic links.
2. Dashboard → **Authentication → URL Configuration**:
   - **Site URL**: set to `http://localhost:3000` for local dev (change to your
     Vercel URL after deploying).
   - **Redirect URLs**: add BOTH of these (one per line):
     ```
     http://localhost:3000/auth/callback
     https://your-project.vercel.app/auth/callback
     ```
     (Add the Vercel one once you know your deployed URL. The magic link will
     refuse to redirect to any URL not in this allow-list.)
3. That's it — no SMTP, no Twilio, no editing the email template.

> **Note:** You do NOT need to edit the Magic Link email template. Supabase
> locks template editing behind custom SMTP, but the *default* template
> already contains a working sign-in link, which is all we use.

> **Rate limits**: Supabase's default free email sender allows a few emails
> per hour — fine for testing. For higher volume in production, set up a free
> SMTP provider (e.g. Brevo: 300/day) under Authentication → Settings → SMTP.

### Enable Realtime on the tickets table

Dashboard → **Database → Replication** → enable Realtime for the `tickets`
table, so `/tickets` updates live when you approve/decline via Telegram.

---

## 5. Run & test locally

```bash
npm run dev
```

Open **http://localhost:3000**.

**Test the login flow:**
1. Click "Sign In" → enter Full Name, Email, (optional) Phone → "Email Me a Sign-In Link".
2. Check your inbox for the email (check spam too) and click the sign-in link.
3. The link opens `/auth/callback`, establishes your session, and drops you on
   the `/tickets` portal, signed in.

**Test the chatbot:**
1. Click the 🔮 chat bubble (bottom-right).
2. Ask something like *"I'd like to book a tarot reading"*.
3. The assistant will ask for your location, date, and time. **Try a
   Saturday/Sunday date first** — it should refuse and ask for a weekday.
4. Give a valid weekday — the assistant should reply with a "Waiting for
   approval..." message and a Ticket ID.
5. Check your terminal for `[api/chat]` logs confirming the ticket was
   created and the Telegram message was sent.
6. Visit `/tickets` (while signed in) — you should see your new ticket with
   status **Pending**.

### 5a. Testing the Telegram Approve/Decline buttons locally

Telegram needs a **public HTTPS URL** to deliver button-click webhooks — it
can't reach `localhost` directly. Use a tunnel like **ngrok**:

```bash
# in a second terminal
npx ngrok http 3000
```

Copy the `https://xxxx.ngrok-free.app` URL it gives you, then register the
webhook:

```bash
curl -F "url=https://xxxx.ngrok-free.app/api/telegram-webhook" \
  https://api.telegram.org/bot<YOUR_TELEGRAM_BOT_TOKEN>/setWebhook
```

Now, when you tap **✅ Approve Slot** / **❌ Decline Slot** on the Telegram
message, it will hit your local dev server, update the ticket's status in
Supabase, and your `/tickets` page should update in real time.

You can verify the webhook is registered with:
```bash
curl https://api.telegram.org/bot<YOUR_TELEGRAM_BOT_TOKEN>/getWebhookInfo
```

---

## 6. Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to https://vercel.com → **New Project** → import your repo.
3. In **Project Settings → Environment Variables**, add every variable from
   your `.env.local` (same names/values), but set:
   ```
   NEXT_PUBLIC_SITE_URL=https://your-project.vercel.app
   ```
4. In Supabase → **Authentication → URL Configuration**, add your live callback
   URL to **Redirect URLs**:
   ```
   https://your-project.vercel.app/auth/callback
   ```
   and update **Site URL** to `https://your-project.vercel.app`.
5. Deploy.
6. **Re-register the Telegram webhook** to point at your production URL
   (you only need to do this once — it replaces the ngrok URL):
   ```bash
   curl -F "url=https://your-project.vercel.app/api/telegram-webhook" \
     https://api.telegram.org/bot<YOUR_TELEGRAM_BOT_TOKEN>/setWebhook
   ```
6. Visit your live site, sign in, and run through the same booking test as
   step 5 above.

---

## How the booking flow works

1. A user chats with the **Astro Assistant**.
2. Gemini gathers location, date, and time. **Saturdays and Sundays are
   automatically rejected** — the assistant asks for a weekday instead.
3. Once a valid weekday slot + location are gathered, the backend:
   - Inserts a new row into `tickets` with `status = 'Pending'` and a unique
     `ticket_id`.
   - Sends you a Telegram message with the booking details and
     **✅ Approve Slot** / **❌ Decline Slot** buttons.
   - Tells the user their request is pending and to check the **Tickets**
     portal.
4. Tapping a button in Telegram calls `/api/telegram-webhook`, which updates
   the ticket's status (`Approved` / `Declined`), edits the Telegram message
   to remove the buttons, and the user's `/tickets` page updates live.

---

## Project structure

```
minaakshi-astrology/
├── package.json
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── next.config.js
├── .env.local.example
├── supabase_schema.sql
├── lib/
│   ├── supabase.ts          # browser Supabase client (URL-sanitized)
│   ├── supabaseServer.ts     # admin (service-role) Supabase client
│   ├── telegram.ts           # Telegram Bot API helpers
│   ├── data.ts               # services, planets, tarot cards, certs
│   └── types.ts
└── app/
    ├── layout.tsx
    ├── globals.css
    ├── page.tsx
    ├── hooks/useReveal.ts
    ├── components/
    │   ├── BgCanvas.tsx
    │   ├── Nav.tsx
    │   ├── Hero.tsx
    │   ├── Services.tsx
    │   ├── Numerology.tsx
    │   ├── NumerologyModal.tsx
    │   ├── TarotHistory.tsx
    │   ├── TarotCards.tsx
    │   ├── TarotModal.tsx
    │   ├── Certificates.tsx
    │   ├── Footer.tsx
    │   ├── LoginModal.tsx        # email OTP login/signup
    │   └── ChatbotUI.tsx
    ├── tickets/
    │   └── page.tsx
    └── api/
        ├── chat/route.ts          # Gemini + booking + Telegram notify
        └── telegram-webhook/route.ts  # Approve/Decline callback handler
```

## Troubleshooting

- **Chatbot returns a 500**: check your terminal for `[api/chat]` log lines
  — the last one printed tells you exactly which step failed (missing
  `GEMINI_API_KEY`, invalid Gemini model, Supabase insert error, etc.).
- **No email arriving**: check spam, confirm the Email provider is enabled,
  and that you haven't hit the hourly rate limit (wait a few minutes).
- **Clicking the magic link shows an error / "redirect not allowed"**: add your
  exact URL + `/auth/callback` to Supabase → Authentication → URL Configuration
  → Redirect URLs (e.g. `http://localhost:3000/auth/callback`).
- **Telegram message never arrives**: double-check `TELEGRAM_BOT_TOKEN` and
  `TELEGRAM_CHAT_ID`, and that you've sent `/start` to your bot at least once
  (Telegram won't deliver messages to chats that haven't been initiated).
- **Approve/Decline buttons don't do anything**: the webhook needs a public
  HTTPS URL (see step 5a / step 6).
