from datetime import date, timedelta
import json
import unittest
from tools import content_metrics as metrics


class MetricsTest(unittest.TestCase):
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
