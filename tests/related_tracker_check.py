"""Exercise both publication paths and rejection without touching the live archive."""
import sys
from pathlib import Path
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"scripts"))
import track_related as tracker

rows=[]
for step in range(2):
    quote=["The city confirmed the assault at Fictional Station on December 11.","The court later confirmed a guilty plea in the Fictional Station case."][step]
    report=dict(url="https://example.invalid/story",publisher="Test",published="2026-12-11T18:00:00Z",text=quote,fingerprint=str(step))
    event=dict(existing=rows[0]["id"] if rows else "new",incident_date="2026-12-11",alias="Fictional Station",quote=quote,title_en="Fixture",title_zh="测试",en=quote,zh=["测试事件","测试认罪记录"][step])
    with patch.object(tracker,"ask",side_effect=[event,{"verified":True}]):
        assert tracker.apply(rows,report)
    event["existing"]=rows[0]["id"]
    with patch.object(tracker,"ask",return_value=event):
        assert not tracker.apply(rows,report)
assert len(rows)==1 and len(rows[0]["updates"])==2
with patch.object(tracker,"ask",return_value={**event,"quote":"Invented evidence outside the article."}):
    assert not tracker.apply(rows,report)
print("Related case creation, update, duplicate and unsupported claim checks passed")
