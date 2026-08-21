# Redis Architecture & Design

Redis plays a critical role in fulfilling the high-concurrency and low-latency requirements of the AI Interview Platform.

## 1. Why Redis?
During an active WebSocket interview, fetching candidate context (resume, difficulty, topics, previous questions) from PostgreSQL on every audio submission would introduce database locking and latency. Redis allows us to hold this "hot" ephemeral state in memory.

## 2. Key Structures

### 2.1 Interview Session State
**Key**: `interview:{interviewId}`
**Type**: Hash / JSON String
**TTL**: 2 hours (Interviews are short-lived)
**Schema**:
```json
{
  "id": "uuid-v4",
  "userId": "uuid-v4",
  "role": "Backend",
  "difficulty": "Hard",
  "topics": ["Redis", "Node"],
  "status": "IN_PROGRESS",
  "questionsAsked": 3
}
```
**Write Policy**: Written upon `POST /interviews`. Updated atomically upon each `ANSWER_EVALUATED` event.

### 2.2 Rate Limiting
**Key**: `ratelimit:{userId}:{endpoint}`
**Type**: Integer Counter
**TTL**: 60 seconds
**Usage**: Protects the expensive AI endpoints from abuse. Uses Redis `INCR` and `EXPIRE` commands to track requests.

### 2.3 Idempotency Locks
**Key**: `lock:answer:{interviewId}:{questionId}`
**Type**: String
**TTL**: 10 seconds
**Usage**: Prevents a candidate from submitting an answer to the same question twice if their network connection stutters and retries the WebSocket payload.

## 3. Data Consistency
Redis is used strictly as a **cache and ephemeral state store**. 
- It is NOT the source of truth.
- Every evaluated answer and transcript is written asynchronously to PostgreSQL to ensure no permanent data loss occurs if the Redis cluster restarts.
