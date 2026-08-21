# AI Interview Platform

A production-ready, full-stack AI Mock Interview Platform built with NestJS, React (Vite), PostgreSQL, Redis, and a Python FastAPI AI orchestrator. 

## Features
- **Real-time WebRTC Audio Capture**: Directly in the browser.
- **Low-Latency WebSockets**: Event-driven interview engine.
- **Adaptive AI Questioning**: LLM generates follow-ups based on real-time transcript evaluations.
- **Performance Dashboards**: View historical scores and detailed feedback.
- **Scalable Architecture**: Dockerized microservices designed for high concurrency.

## Architecture & System Design
The platform is heavily documented. Please explore the `docs/` folder for comprehensive Mermaid flowcharts and system design specifications:
- [Codebase Overview & Full Workflow](docs/codebase-overview.md) *(Start Here)*
- [System Design](docs/system-design.md)
- [Architecture Flow](docs/architecture.md)
- [Database ERD](docs/database-design.md)
- [AI Integration](docs/ai-architecture.md)
- [WebSocket Events](docs/websocket-events.md)

## Tech Stack
- **Frontend**: React 19, Vite, TailwindCSS, Zustand, TanStack Query, Recharts.
- **Backend**: Node.js, NestJS (API Gateway, Auth, Interview services), Prisma.
- **AI Service**: Python 3.11, FastAPI, OpenAI Whisper (STT), OpenAI GPT-4 (LLM).
- **Infrastructure**: Docker, PostgreSQL, Redis, GitHub Actions (CI/CD).

## Local Development (Getting Started)

1. **Clone the Repository**
2. **Environment Setup**:
   Ensure you have populated `.env` files across the monorepo. (See `.env.example` at the root).
3. **Run with Docker Compose**:
   ```bash
   docker compose up --build
   ```
   This will spin up:
   - PostgreSQL (5432)
   - Redis (6379)
   - AI Service (8000)
   - Auth Service (3001)
   - Interview Service (3002)
   - API Gateway (3000)
   - Frontend Vite Server (5173)

4. **Run Tests**:
   ```bash
   pnpm install
   pnpm run test
   pnpm dlx playwright test
   ```

## Production Readiness
This application fulfills rigorous production requirements including E2E testing, k6 load testing, strict CORS/Helmet security headers, Redis rate limiting, and explicit AI prompt injection protection.
