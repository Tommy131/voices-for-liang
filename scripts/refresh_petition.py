"""Read the public counter on this petition. Keep the last snapshot on failure."""
import json
import re
import sys
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, urlopen

SOURCE = "https://www.change.org/p/justice-for-jacky-liang-demand-adult-prosecution-for-all-three-suspects-and-a-hate-crime"


class Counter(HTMLParser):
    def __init__(self):
        super().__init__()
        self.values = set()

    def handle_starttag(self, tag, attrs):
        if tag != "h2":
            return
        label = dict(attrs).get("aria-label") or ""
        match = re.fullmatch(r"(\d+|\d{1,3}(?:,\d{3})+) of verified signatures", label, re.I)
        if match:
            self.values.add(int(match[1].replace(",", "")))


def refresh(path):
    request = Request(SOURCE, headers={
        "User-Agent": "VoicesForLiang/1.0 (+https://github.com/Tommy131/voices-for-liang)",
        "Accept-Language": "en-US",
    })
    with urlopen(request, timeout=30) as response:
        if response.geturl().split("?")[0].rstrip("/") != SOURCE:
            raise ValueError("Unexpected petition URL")
        parser = Counter()
        parser.feed(response.read().decode("utf-8"))
    if len(parser.values) != 1:
        raise ValueError("No unambiguous verified-signature counter on the public page")
    snapshot = {"source": SOURCE, "count": parser.values.pop(),
                "checkedAt": datetime.now(timezone.utc).isoformat(timespec="seconds")}
    path.write_text(json.dumps(snapshot, indent=2) + "\n", encoding="utf-8")
    print(snapshot["count"], snapshot["checkedAt"])


if __name__ == "__main__":
    refresh(Path(sys.argv[1]))
