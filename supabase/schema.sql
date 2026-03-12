-- ═══════════════════════════════════════════════════════════════════════════
-- CyberTrack — Supabase Database Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ═══════════════════════════════════════════════════════════════════════════

-- ─── Extensions ──────────────────────────────────────────────────────────────

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Enums ───────────────────────────────────────────────────────────────────

CREATE TYPE application_status AS ENUM (
  'wishlist',
  'to_apply',
  'applied',
  'followup',
  'hr_screen',
  'tech_interview',
  'manager_interview',
  'case_study',
  'offer',
  'rejected',
  'archived'
);

CREATE TYPE priority_level AS ENUM ('High', 'Medium', 'Low');

CREATE TYPE work_mode AS ENUM ('On-site', 'Hybrid', 'Remote');

CREATE TYPE opportunity_type AS ENUM (
  'Apprenticeship', 'Internship', 'Full-time', 'Other'
);

CREATE TYPE platform_source AS ENUM (
  'LinkedIn',
  'Indeed',
  'Welcome to the Jungle',
  'Company Website',
  'Referral',
  'Email Outreach',
  'Other'
);

CREATE TYPE field_type AS ENUM (
  'Cybersecurity', 'Networks', 'IT', 'Cloud',
  'Consulting', 'Development', 'Other'
);

-- ─── Applications table ───────────────────────────────────────────────────────

CREATE TABLE applications (
  -- Identity
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Core fields
  company       TEXT NOT NULL,
  title         TEXT NOT NULL,
  type          opportunity_type NOT NULL DEFAULT 'Apprenticeship',
  field         field_type NOT NULL DEFAULT 'Cybersecurity',
  platform      platform_source NOT NULL DEFAULT 'LinkedIn',
  status        application_status NOT NULL DEFAULT 'to_apply',
  priority      priority_level NOT NULL DEFAULT 'Medium',

  -- Dates
  date_applied  DATE,
  follow_up_date DATE,

  -- URLs
  app_url       TEXT,
  company_url   TEXT,

  -- Contact
  contact_name     TEXT,
  contact_role     TEXT,
  contact_email    TEXT,
  contact_linkedin TEXT,

  -- Location
  location      TEXT,
  work_mode     work_mode NOT NULL DEFAULT 'Hybrid',

  -- Extra
  salary        TEXT,
  notes         TEXT,
  next_action   TEXT,
  tags          TEXT,
  pinned        BOOLEAN NOT NULL DEFAULT FALSE,

  -- Timestamps
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Indexes ──────────────────────────────────────────────────────────────────

-- All queries are scoped by user_id
CREATE INDEX idx_applications_user_id ON applications(user_id);

-- Follow-up alerting
CREATE INDEX idx_applications_follow_up_date ON applications(user_id, follow_up_date);

-- Status filtering (kanban, filters)
CREATE INDEX idx_applications_status ON applications(user_id, status);

-- Pinned quick access
CREATE INDEX idx_applications_pinned ON applications(user_id, pinned) WHERE pinned = TRUE;

-- Full-text search (company + title + notes + tags) — 'simple' works for French/multilingual
CREATE INDEX idx_applications_fts ON applications USING gin(
  to_tsvector('simple', coalesce(company, '') || ' ' || coalesce(title, '') || ' ' || coalesce(notes, '') || ' ' || coalesce(tags, ''))
);

-- ─── Auto-update updated_at ───────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER applications_updated_at
  BEFORE UPDATE ON applications
  FOR EACH ROW
  EXECUTE PROCEDURE update_updated_at_column();

-- ─── Row Level Security ───────────────────────────────────────────────────────

ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Users can only see their own applications
CREATE POLICY "Users can view own applications"
  ON applications FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only insert their own applications
CREATE POLICY "Users can insert own applications"
  ON applications FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can only update their own applications
CREATE POLICY "Users can update own applications"
  ON applications FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can only delete their own applications
CREATE POLICY "Users can delete own applications"
  ON applications FOR DELETE
  USING (auth.uid() = user_id);

-- ─── Verify setup ─────────────────────────────────────────────────────────────

-- Run this to confirm everything is in place:
-- SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
-- SELECT policyname FROM pg_policies WHERE tablename = 'applications';
