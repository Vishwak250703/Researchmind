# 🧠 ResearchMind — AI Research Agent

> An autonomous AI research assistant that searches the web, reads academic papers, and delivers structured research briefs with citations and confidence scores.

![ResearchMind](https://img.shields.io/badge/Status-Production--Ready-brightgreen) ![React](https://img.shields.io/badge/Frontend-React%2018-blue) ![FastAPI](https://img.shields.io/badge/Backend-FastAPI-green) ![Groq](https://img.shields.io/badge/LLM-Groq%20LLaMA%203.3-purple)

## ✨ Features

- **🔍 Multi-Source Research** — Searches web, arXiv, and Wikipedia simultaneously
- **🧠 ReAct Agent** — Intelligent reasoning + action loop for autonomous research
- **📊 Structured Reports** — Key findings, evidence, citations, and confidence scores
- **⚡ Real-Time Progress** — Watch the agent think and work via SSE streaming
- **🔗 Full Citations** — Every claim linked to its source with trust scoring
- **🎯 Confidence Scoring** — Multi-factor assessment (quality, consistency, coverage, recency)
- **💎 Premium UI** — Apple-inspired design with smooth animations

## 🏗️ Architecture

```
User → React Frontend → FastAPI Backend → ReAct Agent
                                              ↓
                                    ┌─────────┼─────────┐
                                    ↓         ↓         ↓
                              Web Search  arXiv API  Wikipedia
                              (Tavily)              
                                    ↓         ↓         ↓
                                    └─────────┼─────────┘
                                              ↓
                                    LLM Synthesis (Groq)
                                              ↓
                                    Structured Report + Citations
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+
- **Python** 3.9+
- **API Keys**:
  - [Groq API Key](https://console.groq.com/) (free tier)
  - [Tavily API Key](https://tavily.com/) (free tier — 1000 searches/month)

### 1. Clone & Setup

```bash
git clone <your-repo-url>
cd 02-project
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate       # Windows
# source venv/bin/activate  # macOS/Linux

pip install -r requirements.txt
```

Create a `.env` file in `/backend`:
```env
GROQ_API_KEY=your_groq_key_here
TAVILY_API_KEY=your_tavily_key_here
```

### 3. Start Backend

```bash
cd backend
uvicorn main:app --reload --port 8000
```

### 4. Frontend Setup & Start

```bash
cd frontend
npm install
npm run dev
```

Visit **http://localhost:5173** and start researching!

## 📂 Project Structure

```
02-project/
├── frontend/                  # React + Vite
│   └── src/
│       ├── components/        # UI components
│       ├── pages/             # Landing, Research, About
│       ├── hooks/             # useResearch hook
│       └── utils/             # API client, constants
├── backend/                   # FastAPI + Python
│   ├── agent/                 # ReAct engine, prompts, schemas
│   ├── tools/                 # Web search, arXiv, Wikipedia, URL reader
│   ├── services/              # LLM client, confidence scoring, report gen
│   └── demo/                  # Sample research data
└── README.md
```

## 🔧 Tech Stack

| Layer | Tech | Purpose |
|-------|------|---------|
| Frontend | React 18 + Vite | UI with smooth animations |
| Styling | Vanilla CSS | Apple-inspired design system |
| Animation | Framer Motion | Page transitions, micro-interactions |
| Backend | FastAPI | Async API with SSE streaming |
| LLM | Groq (LLaMA 3.3 70B) | Fast, free inference |
| Web Search | Tavily | AI-optimized web search |
| Academic | arXiv API | Paper search (no key needed) |
| Knowledge | Wikipedia API | Factual grounding |

## 📋 Sample Output

**Input**: "Recent advances in multimodal LLMs"

**Output**:
- 5 key findings with inline citations
- 4 supporting evidence points
- 82% confidence score
- 6 sources (web, academic, Wikipedia)
- Risk assessment and next steps
- Full research timeline

## 🎯 Agent Tools

| Tool | Source | Purpose |
|------|--------|---------|
| `web_search` | Tavily API | Current web information |
| `arxiv_search` | arXiv API | Academic papers |
| `wikipedia` | Wikipedia API | Factual grounding |
| `read_url` | httpx + BS4 | Deep URL content extraction |

## 💬 Interview Talking Points

- **ReAct vs Plan-and-Execute agents** — tradeoffs in reasoning strategies
- **Tool selection strategy** — how the agent decides which tool to use
- **Handling agent loops/failures** — retry logic and graceful degradation
- **Prompt design for structured output** — JSON-mode with validation
- **Cost vs latency tradeoffs** — Groq's free tier for fast inference
- **Confidence scoring** — multi-factor assessment methodology
- **SSE streaming** — real-time UX for long-running operations

## 📄 License

MIT
