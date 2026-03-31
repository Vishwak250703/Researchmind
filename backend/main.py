"""ResearchMind — FastAPI Backend Entry Point."""

import json
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from agent.schemas import ResearchRequest
from agent.engine import ResearchAgent
from config import Settings

app = FastAPI(
    title="ResearchMind API",
    description="Autonomous AI Research Agent Backend",
    version="1.0.0",
)

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "ResearchMind API"}


@app.post("/api/research")
async def start_research(request: Request):
    """
    Start an autonomous research session.
    
    Returns a Server-Sent Events stream with real-time research updates.
    API keys can be passed via headers or loaded from environment.
    """
    body = await request.json()

    # Get API keys from headers (frontend sends them) or env
    groq_key = request.headers.get("X-Groq-Key", "")
    tavily_key = request.headers.get("X-Tavily-Key", "")

    settings = Settings(groq_key=groq_key, tavily_key=tavily_key)

    if not settings.has_keys():
        raise HTTPException(
            status_code=400,
            detail="API keys required. Please configure Groq and Tavily API keys.",
        )

    research_request = ResearchRequest(**body)
    agent = ResearchAgent(settings=settings)

    async def event_stream():
        async for event_data in agent.run(research_request):
            yield f"data: {event_data}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(
        event_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@app.get("/api/demo")
async def get_demo_data():
    """Return pre-built demo research data for showcasing the UI without API keys."""
    import os
    demo_path = os.path.join(os.path.dirname(__file__), "demo", "sample_research.json")
    try:
        with open(demo_path, "r") as f:
            return json.load(f)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Demo data not found")
