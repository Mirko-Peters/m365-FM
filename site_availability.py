"""Use a single publication cutoff for all media rendered in a generator run."""
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
import time


def timestamp(value):
    """Podpage ISO, RSS RFC 2822 and timestamps from the Spreaker API (UTC)."""
    text = str(value or "")
    for parse in (datetime.fromisoformat, parsedate_to_datetime, lambda s: datetime.strptime(s[:19], "%Y-%m-%d %H:%M:%S")):
        try:
            d = parse(text)
            return int((d if d.tzinfo else d.replace(tzinfo=timezone.utc)).timestamp())
        except (TypeError, ValueError, IndexError, OverflowError):
            pass
    return None


class Availability:
    def __init__(self):
        self.begin()

    def begin(self, now=None):
        self.cutoff = int(time.time()) if now is None else now
        self.next_due = None

    def due(self, stamp):
        if stamp is None or stamp <= self.cutoff:
            return True
        self.next_due = min(self.next_due or stamp, stamp)
        return False

    def recording(self, stream):
        # An announced stream may have a public event page before it starts.
        if stream.get("live_status") in ("is_upcoming", "is_live"):
            return True
        return self.due(timestamp(stream.get("start") or stream.get("published")))


media = Availability()
