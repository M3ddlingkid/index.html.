CREATE TABLE IF NOT EXISTS image_usage (
  month TEXT PRIMARY KEY,
  reserved_cents INTEGER NOT NULL DEFAULT 0,
  requests INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

