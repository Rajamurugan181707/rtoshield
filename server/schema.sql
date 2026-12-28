-- RTOShield Relational Database Schema (SQLite & PostgreSQL compatible)
-- Problem Statement 03: Vernacular Indian Address AI + Pre-Dispatch COD Risk Scorer

CREATE TABLE IF NOT EXISTS pincode_profiles (
  pincode TEXT PRIMARY KEY,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zone_tier TEXT NOT NULL CHECK (zone_tier IN ('METRO', 'TIER_2', 'TIER_3', 'RURAL')),
  historical_rto_rate REAL NOT NULL,
  avg_delivery_attempts REAL NOT NULL DEFAULT 1.4,
  landmark_density TEXT NOT NULL DEFAULT 'MEDIUM',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_ref TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone_masked TEXT NOT NULL,
  raw_address TEXT NOT NULL,
  normalized_address TEXT NOT NULL,
  detected_language TEXT NOT NULL,
  pincode TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  cod_amount INTEGER NOT NULL,
  address_quality_score INTEGER NOT NULL,
  risk_score INTEGER NOT NULL,
  risk_tier TEXT NOT NULL CHECK (risk_tier IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
  recommended_action TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'CLEARED' CHECK (status IN ('CLEARED', 'HOLD_VERIFY', 'PREPAID_NUDGE', 'BLOCKED')),
  estimated_savings_inr INTEGER NOT NULL DEFAULT 0,
  signals_json TEXT NOT NULL,
  ai_engine TEXT NOT NULL DEFAULT 'RTOShield-Vernacular-v2',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_orders_risk_tier ON orders(risk_tier);
CREATE INDEX IF NOT EXISTS idx_orders_pincode ON orders(pincode);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

CREATE TABLE IF NOT EXISTS api_keys (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  key_prefix TEXT NOT NULL,
  key_hash TEXT NOT NULL UNIQUE,
  scopes TEXT NOT NULL DEFAULT 'score:write,orders:read',
  rate_limit_rpm INTEGER NOT NULL DEFAULT 60,
  usage_count INTEGER NOT NULL DEFAULT 0,
  last_used_at TEXT,
  revoked INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS provider_secrets (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  provider TEXT NOT NULL CHECK (provider IN ('gemini', 'openai')),
  encrypted_key TEXT NOT NULL,
  masked_preview TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type TEXT NOT NULL,
  actor TEXT NOT NULL,
  details_json TEXT NOT NULL,
  ip_address TEXT NOT NULL DEFAULT '127.0.0.1',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);
