from typing import List, Dict, Any
from datetime import datetime

class JourneyAnalyticsEngine:
    @staticmethod
    def calculate_friction_index(events: List[Dict[str, Any]]) -> Dict[str, Any]:
        if not events:
            return {"friction_score": 0.0, "risk_level": "LOW", "breakdown_reason": "No events"}

        failed_attempts = 0
        channel_switches = 0
        negative_sentiment_count = 0
        prev_channel = None

        sorted_events = sorted(events, key= lambda x : x["timestamp"])

        for evt in sorted_events:
            if prev_channel and prev_channel != evt["channel"]:
                channel_switches += 1
            prev_channel = evt["channel"]

            details = evt.get("event_details", {})
            if details.get("action") in ["SubmitError", "TransactionFailed", "AuthenticationError"]:
                failed_attempts += 1

            sentiment = details.get("sentiment_score")
            if sentiment is not None and sentiment < -0.4:
                negative_sentiment_count += 1

        friction_score = (failed_attempts*25.0) + (channel_switches*15.0) + (negative_sentiment_count*30.0)
        friction_score = min(100.0, friction_score)

        risk_level = "LOW"
        if friction_score > 70.0:
            risk_level = "CRITICAL"
        elif friction_score > 35.0:
            risk_level = "MEDIUM"

        return{
            "friction_score": round(friction_score,2),
            "risk_level": risk_level,
            "failed_attempts": failed_attempts,
            "channel_switches": channel_switches,
            "negative_sentiment_count": negative_sentiment_count
        }