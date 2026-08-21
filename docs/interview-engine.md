# Interview Engine State Machine

The interview engine manages the complex real-time flow of the interview, utilizing Redis to maintain low-latency ephemeral state for thousands of concurrent sessions.

## 1. Interview State Machine

```mermaid
stateDiagram-v2
    [*] --> CREATED : User configures interview
    CREATED --> READY : AI generates first question
    READY --> IN_PROGRESS : User connects via WebSockets
    
    state IN_PROGRESS {
        [*] --> WaitingForAudio
        WaitingForAudio --> ProcessingAudio : submit_audio event
        ProcessingAudio --> EvaluatingAnswer : TRANSCRIPT_FINAL received
        EvaluatingAnswer --> WaitingForAudio : ANSWER_EVALUATED received
    }
    
    IN_PROGRESS --> PAUSED : User disconnects
    PAUSED --> IN_PROGRESS : User reconnects
    IN_PROGRESS --> COMPLETED : Max duration/questions reached
    COMPLETED --> [*] : Final score generated
```

## 2. Event Choreography

The Node.js `interview-service` orchestrates this flow without holding state in memory, allowing horizontal scaling.

```mermaid
sequenceDiagram
    actor Client
    participant Gateway as WebSocket Gateway
    participant Redis as Redis Cache
    participant Postgres as PostgreSQL
    participant AI as AI Service
    
    Client->>Gateway: join_interview (JWT)
    Gateway->>Redis: Get Session State
    Redis-->>Gateway: Session Context
    Gateway-->>Client: INTERVIEW_STARTED
    
    Client->>Gateway: submit_audio (Blob)
    Gateway->>AI: POST /transcribe (Audio)
    AI-->>Gateway: Transcript
    Gateway-->>Client: TRANSCRIPT_FINAL
    
    Gateway->>AI: POST /evaluate (Context + Transcript)
    AI-->>Gateway: Evaluation JSON (Score, Feedback, Next Question)
    
    Gateway->>Postgres: Save Answer & Evaluation
    Gateway->>Redis: Update Session State (Question Count++)
    
    Gateway-->>Client: ANSWER_EVALUATED
    Gateway-->>Client: FOLLOWUP_GENERATED
```

## 3. Concurrency Handling
- **Duplicate Submissions**: Redis uses idempotency keys (`answer:{interviewId}:{questionId}`) to drop duplicate WebSocket payloads if the client retries over an unstable connection.
- **Race Conditions**: State transitions (e.g., `PAUSED` -> `IN_PROGRESS`) use Redis atomic operations to ensure strict linearizability.