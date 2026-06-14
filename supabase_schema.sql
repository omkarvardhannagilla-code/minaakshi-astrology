-- ============================================================
-- Minaakshi Astrology — Supabase Schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- ── profiles table ───────────────────────────────────────────
-- Mirrors key auth.users fields (full name, email, phone) for easy
-- querying and so the Gemini chatbot / portal can read user info via RLS.
-- NOTE: `phone` here comes from user_metadata (collected in the signup
-- form), NOT from Supabase's built-in SMS-based phone auth — we use
-- free email OTP for login, and just store the phone number as profile data.
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID        REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name   TEXT,
  phone       TEXT,
  email       TEXT,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- ── Auto-create/sync profile on signup & metadata updates ─────
CREATE OR REPLACE FUNCTION public.handle_user_profile_sync()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone, email, updated_at)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    COALESCE(NEW.raw_user_meta_data->>'phone', NEW.phone),
    NEW.email,
    now()
  )
  ON CONFLICT (id) DO UPDATE
    SET full_name  = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
        phone      = COALESCE(EXCLUDED.phone, public.profiles.phone),
        email      = COALESCE(EXCLUDED.email, public.profiles.email),
        updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_profile_sync_insert ON auth.users;
CREATE TRIGGER trg_profile_sync_insert
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_user_profile_sync();

DROP TRIGGER IF EXISTS trg_profile_sync_update ON auth.users;
CREATE TRIGGER trg_profile_sync_update
  AFTER UPDATE ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_user_profile_sync();

-- ── tickets table ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.tickets (
  id                UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  ticket_id         TEXT        UNIQUE NOT NULL
                    DEFAULT ('TKT-' || upper(substr(gen_random_uuid()::text, 1, 8))),
  user_id           UUID        REFERENCES auth.users(id) ON DELETE CASCADE,
  user_name         TEXT        NOT NULL,
  phone             TEXT        NOT NULL,
  location          TEXT        NOT NULL,
  requested_date    DATE        NOT NULL,
  requested_time    TEXT        NOT NULL,
  service           TEXT,
  status            TEXT        NOT NULL DEFAULT 'Pending'
                    CHECK (status IN ('Pending','Approved','Declined')),
  telegram_msg_id   BIGINT,
  notes             TEXT,
  created_at        TIMESTAMPTZ DEFAULT now(),
  updated_at        TIMESTAMPTZ DEFAULT now()
);

-- ── updated_at trigger ───────────────────────────────────────
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_tickets_updated_at ON public.tickets;
CREATE TRIGGER trg_tickets_updated_at
  BEFORE UPDATE ON public.tickets
  FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at();

-- ── Row Level Security ────────────────────────────────────────
ALTER TABLE public.tickets ENABLE ROW LEVEL SECURITY;

-- Authenticated users can read their own tickets
CREATE POLICY "Users can view own tickets"
  ON public.tickets FOR SELECT
  USING (auth.uid() = user_id);

-- Authenticated users can insert their own tickets
CREATE POLICY "Users can insert own tickets"
  ON public.tickets FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Service-role key (used by Next.js API routes) can do everything
-- (service_role bypasses RLS automatically — no policy needed)

-- ── Indexes ──────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_tickets_user_id   ON public.tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_tickets_status    ON public.tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_ticket_id ON public.tickets(ticket_id);
