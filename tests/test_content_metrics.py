from datetime import date, datetime, timedelta, timezone
import json
import os
import re
import unittest
from unittest.mock import patch
from tools import content_metrics as metrics
from tools import team_analytics as team


class MetricsTest(unittest.TestCase):
    def test_only_reviewed_pages_and_hubs_are_attributed_to_each_topic(self):
        pattern = re.compile(metrics.focus_filter())
        self.assertLess(len(pattern.pattern), 4096)
        base = "https://www.m365.fm"
        for slug in metrics.load(metrics.GUIDES):
            self.assertTrue(pattern.fullmatch(base + "/community/u/mirko-p/blog/" + slug + "/"))
        first = next(iter(metrics.load(metrics.GUIDES)))
        rows = [dict(page=url, clicks=1, impressions=50) for url in [
            base + "/", base + "/de/", base + "/de/entity/entra-id/", base + "/entity/teams/",
            base + "/de/community/u/mirko-p/blog/" + first + "/", base + "/fr/entity/teams/",
            base + "/de/community/u/other/blog/" + first + "/", "https://www.m365.fm.example/de/",
            base + "/de/community/u/mirko-p/blog/other/"]]
        self.assertEqual(sum(r["clicks"] for r in metrics.focus(rows).values()), 5)
        self.assertEqual(metrics.focus(rows)["entra-id/de"], {"clicks": 2, "impressions": 100})
        self.assertEqual(metrics.focus(rows)["teams/en"], {"clicks": 1, "impressions": 50})

    def test_bing_uses_same_28_days_as_google_and_groups_page_queries(self):
        def date_code(day):
            ms = int(datetime(day.year, day.month, day.day, tzinfo=timezone.utc).timestamp() * 1000)
            return f"/Date({ms})/"
        rows = [dict(Date=date_code(day), Clicks=amount, Impressions=100, Query="https://www.m365.fm/de/entity/teams/")
                for day, amount in ((team.PREV_END, 2), (team.START, 3), (team.END, 4), (team.END + timedelta(1), 90))]
        with patch.dict(os.environ, BING_WEBMASTER_API_KEY="test"), patch.object(team, "get_json", return_value={"d": rows}):
            data = team.bing()
        self.assertEqual(data["totals"]["clicks"], 7)
        self.assertEqual(data["period"]["to"], team.END.isoformat())
        self.assertEqual(data["focus"]["previous"]["teams/de"]["clicks"], 2)
        self.assertEqual(data["pages"][0]["query"], data["pages"][0]["page"])
        report = metrics.report({}, data, {})
        self.assertIn("Bing | Teams | DE | 2 | 7 | +250,0 % | 200 | 3,50 %", report)

    def test_calendar_days_not_missing_rows(self):
        day = date(2026, 8, 1)
        series = [[(day + timedelta(i)).isoformat(), (5 if i >= 28 else 4), 624] for i in range(56)]
        finish = day + timedelta(55)
        self.assertEqual(metrics.windows(series, finish), (day, day + timedelta(28), 112, 140))
        self.assertIsNone(metrics.windows(series[1:], finish))
        self.assertIsNone(metrics.windows(series, finish, day + timedelta(29)))
        text = metrics.report({"daily": series}, {"daily": series}, {})
        self.assertIn("224 | 280 | +25,0 %", text)
        self.assertIn("kein Export", text)

    def test_compare_only_complete_calendar_weeks(self):
        monday = date(2026, 10, 5)
        series = [[(monday + timedelta(7*i)).isoformat(), n] for i, n in enumerate([1, 2, 3, 4, 5, 6, 7, 8, 1000])]
        self.assertEqual(metrics.windows(series, date(2026, 12, 2), weeks=True), (monday, date(2026, 11, 2), 10, 26))

    def test_keep_only_assistant_names_and_aggregate_latency(self):
        lines = [json.dumps({"message": json.dumps({"m": "r2page", "ai": ai, "st": status})})
                 for ai, status in (("chatgpt", 200), ("unsafe", 200), ("copilot", 301), ("copilot", 200))]
        self.assertEqual(metrics.ai_visits(lines + ["bad"]), {"chatgpt": 1, "copilot": 1})
        self.assertIsNone(metrics.p95([]))
        self.assertEqual(metrics.p95([None, -1, *range(1, 101)]), 95)
