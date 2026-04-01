---
title: ResearchMind
emoji: 🧠
colorFrom: blue
colorTo: purple
sdk: docker
pinned: false
app_port: 7860
---

# 🧠 ResearchMind — AI Research Agent

> An autonomous AI research assistant that searches the web, reads academic papers, and delivers structured research briefs with citations and confidence scores — in under a minute.

Built as a portfolio project to demonstrate production-ready Gen AI engineering skills including autonomous agent design, multi-tool orchestration, real-time streaming, and full-stack development.

---

## 🎯 Problem Statement

Researching any topic thoroughly requires searching multiple sources, reading articles, cross-referencing facts, and synthesizing findings into a coherent report. This takes hours.

**ResearchMind** automates the entire process — you type a topic, and an AI agent autonomously searches the web, reads academic papers, queries Wikipedia, and produces a structured report with key findings, supporting evidence, confidence scores, and full citations in under a minute.

---

## 🏗️ Architecture

```
User Input (Research Topic)
            │
            ▼
┌───────────────────────┐
│   React Frontend      │  ← Landing, Research, About pages
│   (Vite + Framer)     │    Real-time SSE progress display
└──────────┬────────────┘
           │  HTTP + SSE Streaming
           ▼
┌───────────────────────┐
│   FastAPI Backend     │  ← REST API + Server-Sent Events
│   (Python)            │
└──────────┬────────────┘
           │
           ▼
┌───────────────────────┐
│   ReAct Agent Engine  │  ← Think → Act → Observe loop
│                       │    Max 8 iterations per research
└──────────┬────────────┘
           │
     ┌─────┼──────┬──────────┐
     ▼     ▼      ▼          ▼
 Tavily  arXiv  Wikipedia  URL Reader
 Search  Papers  Facts     (BS4+httpx)
     │     │      │          │
     └─────┴──────┴──────────┘
                  │
                  ▼
        ┌──────────────────┐
        │  Groq LLM        │  ← LLaMA 3.3 70B
        │  Synthesis       │    Structured report generation
        └──────────────────┘
                  │
                  ▼
        Structured Report
        (Findings · Citations · Confidence Score)
```

**Agent Flow:**
1. **THINK** — Analyze the query and plan research steps
2. **ACT** — Select and execute the best tool (search, read, arXiv, Wikipedia)
3. **OBSERVE** — Process tool results and update knowledge
4. Repeat until sufficient information gathered (max 8 iterations)
5. **SYNTHESIZE** — Generate a structured report with all citations

---

## 🛠️ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Frontend | React 18 + Vite | Fast dev, component-based UI |
| Styling | Vanilla CSS | Full control for Apple-inspired design system |
| Animations | Framer Motion | Smooth page transitions and micro-interactions |
| Backend | FastAPI (Python) | Async, clean, SSE streaming support |
| LLM | Groq API (LLaMA 3.3 70B) | Free tier, fast inference, high quality output |
| Web Search | Tavily API | Purpose-built for AI agents, clean results |
| Academic Search | arXiv API | Free academic paper search, no key needed |
| Knowledge Grounding | Wikipedia API | Free, reliable factual grounding |
| Web Reading | httpx + BeautifulSoup | Extract content from any URL |
| Streaming | Server-Sent Events (SSE) | Real-time research progress to the UI |
| Containerisation | Docker + Docker Compose | One-command deployment |

---

## 📂 Project Structure

```
researchmind/
├── backend/                       # FastAPI application
│   ├── agent/
│   │   ├── engine.py              # ReAct agent loop
│   │   ├── prompts.py             # System + synthesis prompts
│   │   └── schemas.py             # Pydantic models
│   ├── tools/
│   │   ├── web_search.py          # Tavily API integration
│   │   ├── web_reader.py          # URL content extraction
│   │   ├── arxiv_search.py        # arXiv paper search
│   │   └── wikipedia.py           # Wikipedia grounding
│   ├── services/
│   │   ├── llm.py                 # Groq client wrapper
│   │   ├── report_generator.py    # Structured report builder
│   │   └── confidence.py          # Confidence scoring algorithm
│   ├── demo/
│   │   └── sample_research.json   # Pre-built demo data (no keys needed)
│   ├── main.py                    # FastAPI app + endpoints
│   ├── config.py                  # Settings (env + header keys)
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/                      # React + Vite application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx    # Hero + features + how it works
│   │   │   ├── ResearchPage.jsx   # Input → Progress → Report flow
│   │   │   └── AboutPage.jsx      # Architecture + tech explanation
│   │   ├── components/
│   │   │   ├── ResearchInput.jsx  # Topic input + depth selector
│   │   │   ├── ResearchProgress.jsx # Live SSE timeline
│   │   │   ├── ResearchReport.jsx # Full structured report
│   │   │   ├── TimelineStep.jsx   # Individual agent step card
│   │   │   ├── SourceCard.jsx     # Source preview card
│   │   │   ├── SourcePanel.jsx    # Source detail slide-in panel
│   │   │   ├── ConfidenceScore.jsx # Animated SVG gauge
│   │   │   └── SettingsModal.jsx  # API key configuration
│   │   ├── hooks/
│   │   │   ├── useResearch.js     # SSE lifecycle + state machine
│   │   │   └── useAnimations.js   # Shared Framer Motion variants
│   │   └── utils/
│   │       ├── api.js             # API client + SSE connection
│   │       └── constants.js       # Config, event types, examples
│   ├── nginx.conf                 # Nginx config for production serving
│   └── Dockerfile                 # Multi-stage: Node build → Nginx serve
├── docker-compose.yml             # Orchestrates backend + frontend
├── .env.example                   # Template for required API keys
└── README.md
```

---

## ⚡ Quickstart

### Prerequisites
- **Python** 3.10+
- **Node.js** 18+
- **Groq API Key** — [console.groq.com](https://console.groq.com) (free tier)
- **Tavily API Key** — [app.tavily.com](https://app.tavily.com) (free tier, 1000 searches/month)

---

### Option A — Run with Docker (recommended)

```bash
git clone https://github.com/Vishwak250703/Researchmind.git
cd Researchmind
```

Create a `.env` file at the project root:
```env
GROQ_API_KEY=your_groq_key_here
TAVILY_API_KEY=your_tavily_key_here
```

```bash
docker-compose up --build
```

- Frontend → **http://localhost:3000**
- Backend API → **http://localhost:8000**

---

### Option B — Run locally

**1. Clone the repository**
```bash
git clone https://github.com/Vishwak250703/Researchmind.git
cd Researchmind
```

**2. Backend setup**
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
```

Create `backend/.env`:
```env
GROQ_API_KEY=your_groq_key_here
TAVILY_API_KEY=your_tavily_key_here
```

```bash
uvicorn main:app --reload --port 8000
```

**3. Frontend setup**
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**

---

## 📸 Screenshots

### Landing Page — Hero section with features overview
![Landing Page](screenshots/01_landing_page.png)

### Research Input — Enter topic and select depth
![Research Input](screenshots/02_research_input.png)

### Agent in Progress — Live timeline of agent steps and sources
![Research Progress](screenshots/03_research_progress.png)

### Research Report — Structured findings with inline citations
![Research Report](screenshots/04_research_report.png)

### Confidence Score — Multi-factor assessment gauge
![Confidence Score](screenshots/05_confidence_score.png)

### Source Detail Panel — Full source content and trust score
![Source Panel](screenshots/06_source_panel.png)

### About Page — Architecture and how the agent works
![About Page](screenshots/07_about_page.png)

---

## 💬 Sample Topics to Try

```
Recent advances in multimodal LLMs
Impact of AI on drug discovery
Quantum computing progress in 2025
How RAG systems work in production
State of autonomous vehicles
Climate change mitigation technologies
```

---

## 🤖 How the ReAct Agent Works (Interview-Ready Explanation)

Standard LLMs answer from training data — they hallucinate and have no access to current information or private knowledge.

**ReAct solves this by combining Reasoning + Acting:**

1. **Reasoning** — The agent thinks through the problem: "What do I need to know? What should I search for first?"
2. **Acting** — It executes a tool call (web search, arXiv, Wikipedia, URL read)
3. **Observing** — It processes the result and decides the next step
4. This loop repeats until the agent has enough information
5. **Synthesis** — All gathered evidence is passed to the LLM to generate a structured, citation-backed report

This means every claim in the output is grounded in real sources retrieved at query time — not hallucinated from training data.

---

## ⚙️ Key Design Decisions

**Why Groq over OpenAI?**
Groq's free tier offers LLaMA 3.3 70B at very fast inference speeds. For a portfolio project, zero cost and high quality make it the right choice.

**Why Tavily over Google/Bing?**
Tavily is purpose-built for AI agents — it returns clean, pre-processed results without HTML noise. Standard search APIs return raw HTML that requires heavy post-processing.

**Why SSE over WebSockets?**
Research is a one-way stream of events (server → client). SSE is simpler than WebSockets, works over standard HTTP, and is natively supported by browsers — no extra library needed on the client.

**Why vanilla CSS over Tailwind?**
An Apple-inspired premium UI requires precise control over every animation, transition, and spacing value. A custom CSS design system gives full control; utility frameworks introduce constraints that fight against bespoke aesthetics.

**Why multi-stage Docker for the frontend?**
Stage 1 uses Node to build the React app into static files. Stage 2 uses a tiny Nginx image to serve them. Final image is ~25MB instead of ~1GB if Node were kept in the final image.

---

## ⚠️ Limitations

- Tavily free tier is limited to 1000 searches/month
- Research quality depends on Groq API availability and rate limits
- No conversation memory — each research session is independent
- Web reader may fail on JavaScript-heavy pages (SPA sites)
- No authentication — anyone with the URL can use the app

---

## 🔮 Future Work

- [ ] Add PDF export for generated reports
- [ ] Support follow-up questions on completed research
- [ ] Add research history with local storage persistence
- [ ] Deploy to cloud (Railway backend + Vercel frontend)
- [ ] Add evaluation metrics for report quality
- [ ] Support custom tool plugins

---

## 👨‍💻 Author

**Vishwak Narayana**
BTech Graduate | MSc Big Data & AI (SRH Berlin, incoming)
Building a Gen AI portfolio before starting my Masters in Germany.

- GitHub: [@Vishwak250703](https://github.com/Vishwak250703)

---

## 📄 License

MIT License — free to use and modify.
