from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, Optional
import duckdb

try:
    from .identity_engine import IdentityResolutionGraph
    from .analytics_engine import JourneyAnalyticsEngine
    from .mock_generator import generate_mock_events
except ImportError:  # pragma: no cover - supports running the file directly
    from identity_engine import IdentityResolutionGraph
    from analytics_engine import JourneyAnalyticsEngine
    from mock_generator import generate_mock_events

app = FastAPI(title="AmEx-Stitch API", version="1.0.0")

# Enable CORS for React Frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global In-Memory Stores
identity_graph = IdentityResolutionGraph()
analytics_engine = JourneyAnalyticsEngine()
db_conn = duckdb.connect(database=':memory:')

# Initialize Database Schema
db_conn.execute("""
    CREATE TABLE events (
        event_id VARCHAR,
        canonical_id VARCHAR,
        timestamp TIMESTAMP,
        channel VARCHAR,
        event_type VARCHAR,
        payload VARCHAR
    );
""")

class EventPayload(BaseModel):
    event_id: str
    timestamp: str
    channel: str
    event_type: str
    identifiers: Dict[str, Optional[str]]
    event_details: Dict[str, Any]

@app.on_event("startup")
def startup_load_mock_data():
    """Seed data on initialization."""
    events = generate_mock_events()
    for evt in events:
        process_event_internal(evt)

def process_event_internal(evt: Dict[str, Any]):
    # 1. Resolve Identity
    identity_graph.add_event_identifiers(evt["identifiers"])
    
    # Pick first non-null identifier to retrieve canonical root
    first_id_type, first_id_val = next((k, v) for k, v in evt["identifiers"].items() if v is not None)
    canonical_id = identity_graph.get_canonical_id(first_id_type, first_id_val)

    # 2. Persist in DuckDB
    import json
    db_conn.execute(
        "INSERT INTO events VALUES (?, ?, ?, ?, ?, ?)",
        [evt["event_id"], canonical_id, evt["timestamp"], evt["channel"], evt["event_type"], json.dumps(evt)]
    )

@app.post("/api/events/ingest")
async def ingest_event(event: EventPayload):
    try:
        process_event_internal(event.model_dump())
        return {"status": "SUCCESS", "message": "Event processed and identity stitched."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/journey/{canonical_id}")
async def get_customer_journey(canonical_id: str):
    import json
    results = db_conn.execute(
        "SELECT payload FROM events WHERE canonical_id = ? ORDER BY timestamp ASC", [canonical_id]
    ).fetchall()

    if not results:
        # Fallback to fetching all if specific ID match missed in demo
        results = db_conn.execute("SELECT payload FROM events ORDER BY timestamp ASC").fetchall()

    events = [json.loads(r[0]) for r in results]
    analytics = analytics_engine.calculate_friction_index(events)

    return {
        "canonical_id": canonical_id,
        "total_events": len(events),
        "analytics": analytics,
        "timeline": events
    }

@app.get("/api/profiles")
async def list_profiles():
    results = db_conn.execute("SELECT DISTINCT canonical_id FROM events").fetchall()
    return {"profiles": [r[0] for r in results]}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)