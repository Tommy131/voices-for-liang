CREATE TABLE submissions (
  seq INTEGER PRIMARY KEY,
  request_id TEXT UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('event','message','petition')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','published','hidden')),
  data TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX submissions_public ON submissions(status,type,seq);
CREATE INDEX submissions_review ON submissions(status,seq);
