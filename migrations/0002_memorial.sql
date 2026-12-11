CREATE TABLE memorial_actions (
  kind TEXT NOT NULL CHECK(kind IN ('candle','petition')),
  browser_id TEXT NOT NULL,
  region TEXT NOT NULL,
  PRIMARY KEY(kind,browser_id),
  CHECK((kind='candle' AND region='') OR
        (kind='petition' AND region IN ('AF','AS','EU','NA','OC','SA')))
) WITHOUT ROWID;
CREATE INDEX memorial_region ON memorial_actions(kind,region);
