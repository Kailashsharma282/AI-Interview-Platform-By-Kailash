# Codebase Overview & Full Workflow

This document explains what every major file in the monorepo does and outlines the complete end-to-end workflow across the Frontend, Backend, and AI services.

## 1. Complete End-to-End Workflow

When a user interacts with the platform, data flows through all layers of the stack:

1. **Frontend (`apps/web`)**: The user logs in via `Login.tsx`. The JWT is stored in the Zustand store (`authStore.ts`). 
2. **Frontend -> API Gateway**: The user configures an interview on `CreateInterview.tsx` and clicks start. An HTTP POST request is sent to the `api-gateway` (`gateway.controller.ts`).
3. **API Gateway -> Interview Service**: The Gateway verifies the JWT via `auth-service`, then proxies the request to the `interview-service`, which creates a session in PostgreSQL (`interview.service.ts`).
4. **WebSocket Connection**: The frontend establishes a Socket.io connection to the `interview-service` (`interview.gateway.ts`).
5. **Real-Time Audio**: The user speaks. `MediaRecorder` in `InterviewRoom.tsx` captures the audio and sends a binary blob via `submit_audio` over the WebSocket.
6. **Backend -> AI Service**: The `interview.gateway.ts` receives the blob and forwards it via an internal HTTP POST to the Python FastAPI `ai-service` (`main.py` -> `POST /api/transcribe`).
7. **AI Service Processing**: The AI service uses Whisper (or mock) to transcribe the text. The backend relays this text to the frontend as `TRANSCRIPT_FINAL`.
8. **AI Evaluation**: The backend then calls `POST /api/evaluate` on the AI service, passing the transcript and context. The AI service evaluates it via OpenAI (`llm_service.py`), generating a score and the next question.
9. **Final Delivery**: The backend saves the score to PostgreSQL, updates Redis, and emits `ANSWER_EVALUATED` and `FOLLOWUP_GENERATED` to the frontend, which renders the new question and updates the chart.

---

## 2. File-by-File Breakdown

### 📂 `apps/web` (Frontend - React/Vite)
- **`src/App.tsx`**: The root router. Protects authenticated routes and renders the Navbar.
- **`src/store/authStore.ts`**: Zustand state management for the user's JWT and profile data.
- **`src/api/queries.ts`**: TanStack (React) Query hooks. Handles all HTTP data fetching (e.g., `useInterviews()`).
- **`src/pages/InterviewRoom.tsx`**: The core interview interface. Manages the WebRTC `MediaRecorder`, WebSocket listeners, and renders the AI's real-time transcriptions.
- **`src/pages/Results.tsx`**: Fetches the completed interview data and renders the score using Recharts.
- **`src/pages/Dashboard.tsx`**: Displays the user's past interviews and average performance metrics.

### 📂 `apps/api-gateway` (Backend - NestJS)
- **`src/main.ts`**: Bootstraps the gateway, sets up CORS, Helmet, and Redis rate limiting.
- **`src/app.controller.ts`**: The proxy router. intercepts `/api/auth/*` and routes it to the Auth Service, and `/api/interview/*` to the Interview Service using `@nestjs/axios`.

### 📂 `apps/auth-service` (Backend - NestJS)
- **`src/auth/auth.controller.ts`**: Exposes `/register`, `/login`, and `/verify` HTTP endpoints.
- **`src/auth/auth.service.ts`**: Contains the business logic for hashing passwords (bcrypt) and generating JWTs.
- **`src/auth/jwt.strategy.ts`**: Validates incoming JWT tokens from the gateway.

### 📂 `apps/interview-service` (Backend - NestJS)
- **`src/interview/interview.gateway.ts`**: The Socket.io WebSocket server. Listens for `join_interview` and `submit_audio` events.
- **`src/interview/interview.service.ts`**: The orchestrator. It manages the Redis session state, talks to the Python AI service, and persists transcripts/scores to Prisma.
- **`src/interview/interview.controller.ts`**: HTTP endpoints for creating interviews and fetching historical results.

### 📂 `apps/ai-service` (AI - Python FastAPI)
- **`main.py`**: The FastAPI server entry point. Exposes `/api/transcribe` and `/api/evaluate`.
- **`services/llm_service.py`**: Constructs the complex prompts based on candidate context and parses the strict JSON output from OpenAI/Mock providers.
- **`services/stt_service.py`**: Handles audio byte streams and interacts with Whisper to generate text.
- **`models/schemas.py`**: Pydantic models ensuring that the API input/output strictly conforms to the expected schemas.

### 📂 `packages/database` (Shared ORM)
- **`prisma/schema.prisma`**: The single source of truth for the database schema. Defines `User`, `Interview`, `Question`, `Answer`, and `Evaluation` tables.
- **`prisma/seed.ts`**: The script that populates the database with demo accounts and mock interviews upon initialization.

### 📂 `e2e` and `load-tests`
- **`e2e/user-journey.spec.ts`**: Playwright test that automates a headless browser to ensure the frontend flows work perfectly.
- **`load-tests/interview-websocket.js`**: k6 script that blasts the `interview.gateway.ts` with 100 concurrent WebSocket connections to verify Redis/Node.js performance under load.
