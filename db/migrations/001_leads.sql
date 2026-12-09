-- Migration 001: Tạo bảng lưu trữ leads & chỉ mục phục vụ rate limit theo ip_hash và phone
-- Thuần SQL chuẩn PostgreSQL/Neon: chạy nguyên văn trong Neon SQL Editor, idempotent (IF NOT EXISTS), không phụ thuộc biến.
-- Lưu ý thống kê: các bản ghi test (họ tên bắt đầu bằng "TEST") có status = 'test'; báo cáo thống kê loại trừ WHERE status <> 'test'.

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
