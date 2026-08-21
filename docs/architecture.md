# Architecture Document

## Overall Architecture

The AI Interview Platform is designed as a distributed system using a microservices architecture. It handles real-time audio communication, integrates with external AI providers for speech-to-text and language modeling, and leverages a scalable data layer for state management and persistence.

```mermaid
flowchart LR
    Client((Client App\nReact/Vite)) --> Gateway[API Gateway\nNestJS]
    Client -->|WebRTC| MediaServer[Media Server / WebRTC]
    Client -->|WebSockets| InterviewService[Interview Service\nNestJS]
    
    Gateway --> AuthService[Auth Service\nNestJS]
    Gateway --> InterviewService
    
    InterviewService --> AIService[AI Service\nFastAPI]
    InterviewService --> Redis[(Redis\nState/Cache)]
    InterviewService --> PostgreSQL[(PostgreSQL\nDB)]
    
    AIService --> LLM[LLM Provider\nOpenAI]
    AIService --> STT[STT Provider\nWhisper]
```

## Services & Responsibilities

### API Gateway (Node/NestJS)
- Route incoming HTTP traffic.
- Initial rate limiting and request validation.

### Auth Service (Node/NestJS)
- User registration, login, JWT token issuance.
- Role-based authorization.
- Managing user profiles.

### Interview Service (Node/NestJS)
- Core business logic for managing interview lifecycle (start, pause, end).
- WebSocket coordination for real-time events.
- Reading/writing to PostgreSQL.
- Coordinating with AI Service for next questions and evaluations.

### AI Service (Python/FastAPI)
- Question generation based on context.
- LLM abstraction and prompt management.
- Answer evaluation and scoring based on rubrics.
- Speech-to-text integration.

## Data Flow

1. User requests an interview via HTTP API Gateway.
2. Gateway routes to Auth Service for validation, then to Interview Service to create a session in PostgreSQL.
3. User connects via WebSocket to the Interview Service for real-time communication.
4. Interview Service signals AI Service to generate the first question based on user profile and resume data.
5. User provides audio via WebRTC, which is processed to text (via STT Provider).
6. Transcribed text is sent as a WebSocket event to the Interview Service.
7. Interview Service delegates to AI Service for answer evaluation and follow-up question generation.

## Security Boundaries
- All external HTTP endpoints are protected by the API Gateway.
- Internal service-to-service communication occurs in a trusted private network (Docker overlay network).
- Untrusted candidate input is strictly separated from system prompts during AI evaluation.

## Scaling Strategy
- Services are stateless (except for Redis-backed session state).
- API Gateway and microservices can be horizontally scaled using Docker Compose / Kubernetes.
- Redis handles high-throughput state updates for WebSockets and rate limiting.
