# System Design Document

## 1. Requirements

### 1.1 Functional Requirements
- **Account Management**: Register, login, profile management.
- **Interview Configuration**: Select role, difficulty, topics, duration, and optionally upload a resume.
- **Real-Time Interview**: WebRTC audio and WebSocket event communication.
- **AI Processing**: Speech-to-text, adaptive question generation, and answer evaluation.
- **Feedback & Analytics**: Detailed performance dashboard and post-interview feedback.

### 1.2 Non-Functional Requirements
- **Scalability**: Support hundreds of concurrent interview sessions.
- **Low Latency**: Real-time interaction requires <1s latency from speech to AI response (target).
- **Reliability**: Graceful fallback to text if audio fails.
- **Idempotency**: Prevent duplicate answer submissions on network retry.

## 2. Capacity Assumptions
*(Note: These are estimates for system design purposes)*
- **Concurrent Users (Peak)**: 500
- **Interview Duration**: ~30-45 minutes.
- **Audio Storage**: Audio is processed in memory/streams and not permanently stored (unless opted-in for review). Transcripts are stored permanently.
- **Database Size**: Assuming 10k users, ~50k interviews, text data (JSON transcripts/scores) will require ~5-10GB.

## 3. Architecture
Refer to `architecture.md` for a complete breakdown of services and communication flows.

## 4. API Design (High-Level)
- `POST /auth/register`, `POST /auth/login`
- `POST /interviews` (Create), `GET /interviews/:id`
- `POST /interviews/:id/start`, `POST /interviews/:id/answer`
- Detailed specifications in `api.md`.

## 5. Security & Observability
- Strict JWT validation across services.
- Prompt injection protection layers in AI service.
- Structured logging with `request_id`, `user_id`, and `session_id` tagging.
