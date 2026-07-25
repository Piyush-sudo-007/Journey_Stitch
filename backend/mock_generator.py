from datetime import datetime, timedelta

def generate_mock_events():
    return [
        {
            "event_id": "evt_001",
            "timestamp": "2026-07-23T10:00:00Z",
            "channel": "WEB",
            "event_type": "PAGE_VIEW",
            "identifiers": {
                "device_id": "dev_browser_99",
                "ip_address": "192.168.1.50",
                "email_hash": "a8f5f167f44f4964e6c998dee827110c"
            },
            "event_details": {"screen_name": "CreditCardApplication", "action": "PageView"}
        },
        {
            "event_id": "evt_002",
            "timestamp": "2026-07-23T10:04:00Z",
            "channel": "WEB",
            "event_type": "FORM_SUBMIT_ERROR",
            "identifiers": {
                "device_id": "dev_browser_99",
                "email_hash": "a8f5f167f44f4964e6c998dee827110c"
            },
            "event_details": {"screen_name": "CreditCardApplication", "action": "SubmitError", "error_code": "ERR_DOC_UPLOAD_TIMEOUT"}
        },
        {
            "event_id": "evt_003",
            "timestamp": "2026-07-23T10:12:00Z",
            "channel": "CALL_CENTER",
            "event_type": "IVR_INBOUND_CALL",
            "identifiers": {
                "phone_hash": "9c83c2718e001f37e4024f2b3e813f28",
                "email_hash": "a8f5f167f44f4964e6c998dee827110c"
            },
            "event_details": {"action": "AgentConnect", "call_duration_sec": 420, "sentiment_score": -0.85}
        },
        {
            "event_id": "evt_004",
            "timestamp": "2026-07-23T14:30:00Z",
            "channel": "IN_PERSON",
            "event_type": "BRANCH_CHECKIN",
            "identifiers": {
                "account_id": "acc_amex_77812",
                "phone_hash": "9c83c2718e001f37e4024f2b3e813f28"
            },
            "event_details": {"action": "DocumentVerification", "branch_id": "BR_CHENNAI_04"}
        }
    ]