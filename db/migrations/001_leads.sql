-- Migration 001: Tạo bảng lưu trữ leads & chỉ mục phục vụ rate limit theo ip_hash và phone
-- Idempotent: an toàn khi chạy lại nhiều lần qua `npm run db:migrate`.

CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '',
  product TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  source_url TEXT NOT NULL DEFAULT '',
  utm JSONB NOT NULL DEFAULT '{}'::jsonb,
  ip_hash TEXT NOT NULL,
  user_agent TEXT NOT NULL DEFAULT '',
  consent_at TIMESTAMPTZ NOT NULL,
  consent_version TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
);

CREATE INDEX IF NOT EXISTS idx_leads_ip_hash_created_at
  ON leads (ip_hash, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_leads_phone_created_at
  ON leads (phone, created_at DESC);
