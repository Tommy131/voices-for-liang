"""Exercise the hosted inference path with isolated fixtures, never public data."""
import json
import sys
import tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import track_case as tracker

base = dict(name="Fixture", url="https://example.invalid/fixture", published="2026-12-11T16:00:00-05:00",
            modified="2026-12-11T16:00:00-05:00", title="Fixture for a judicial reporting test")
with tempfile.TemporaryDirectory() as directory:
    tracker.WATCH = Path(directory) / "articles.json"
    tracker.DATA = Path(directory) / "ledger.json"
    tracker.DATA.write_text("[]")
    for body, expected in [
        ("On December 11, 2026, Brooklyn Family Court was expected to decide whether to delay the 15-year-old girl's fact-finding hearing in the Jacky Liang case. The judge had not ruled.", 0),
        ("On December 11, 2026, the Brooklyn Family Court judge granted the city's motion to delay the 15-year-old girl's fact-finding hearing in the Jacky Liang case for two weeks.", 1),
    ]:
        tracker.WATCH.write_text(json.dumps([dict(base, body=body)]))
        tracker.refresh()
        assert len(json.loads(tracker.DATA.read_text())) == expected, f"Expected {expected} fixture events, got {tracker.DATA.read_text()}"
    tracker.refresh()
    assert len(json.loads(tracker.DATA.read_text())) == 1, "Duplicate judicial event"
