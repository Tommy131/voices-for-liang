"""Run against the local preview and Wrangler only."""
import os
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect

root = "http://127.0.0.1:4173/"
token = Path(".dev.vars").read_text().strip().split("=", 1)[1]
with sync_playwright() as browser_api:
    browser = browser_api.chromium.launch(channel=os.environ.get("TEST_BROWSER", "msedge"))
    reader = browser.new_page(locale="zh-CN",viewport={"width": 390, "height": 844})
    reviewer = browser.new_page(locale="zh-CN")
    reviewer.on("dialog", lambda dialog: dialog.accept())
    reviewer.goto(root + "review.html")
    reviewer.get_by_label("审核密钥").fill(token)
    reviewer.get_by_text("进入审核台").click()
    expect(reviewer.locator("#queue")).to_be_visible()
    for route, kind in [("events", "event"), ("petitions", "petition"), ("wall", "message")]:
        marker = "本地验收 " + str(uuid4())
        reader.goto(root + "#" + route)
        reader.locator(f'main [data-form="{kind}"]').click()
        for field in reader.locator("form input[required]").all():
            field.fill({"url": "https://example.org/", "date": "2026-12-11"}.get(field.get_attribute("type"), "本地验收"))
        reader.locator("textarea").fill(marker)
        reader.get_by_text("提交审核", exact=True).click()
        reader.get_by_text("完成", exact=True).click()
        reader.reload()
        expect(reader.get_by_text(marker)).to_have_count(0)
        reviewer.locator("select").select_option("pending")
        card = reviewer.locator("article").filter(has_text=marker)
        card.get_by_text("审核通过并公开").click()
        expect(card).to_have_count(0)
        reader.reload()
        expect(reader.get_by_text(marker)).to_be_visible()
        reader.locator("article").filter(has_text=marker).get_by_text("投稿详情与分享").click()
        expect(reader.get_by_role("heading", name="投稿详情")).to_be_visible()
        expect(reader.get_by_text(marker)).to_be_visible()
        reviewer.locator("select").select_option("published")
        card.get_by_text("隐藏此投稿").click()
        expect(card).to_have_count(0)
        reader.reload()
        expect(reader.get_by_text(marker)).to_have_count(0)
    reader.goto(root + "?lang=en#events")
    expect(reader.get_by_role("heading", name="Local action", exact=True)).to_be_visible()
    expect(reader.locator(".documentary img")).to_be_visible()
    reader.goto(root + "?lang=en#wall")
    reader.get_by_role("button", name="Light a candle").click()
    expect(reader.get_by_role("button", name="Your candle is lit")).to_be_disabled()
    reader.goto(root + "?lang=en#globe")
    reader.get_by_label("Explore a region").select_option("EU")
    reader.get_by_role("button", name="I signed the petition. Record this region.").click()
    expect(reader.get_by_role("button", name="Reported", exact=True)).to_be_disabled()
    reader.get_by_role("link", name="中文", exact=True).click()
    expect(reader.get_by_role("heading", name="声援地球")).to_be_visible()
    browser.close()
print("Three submission types passed the public and reviewer browser flows.")
