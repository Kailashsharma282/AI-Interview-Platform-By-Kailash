# Performance Engineering

## Bottlenecks & Optimizations
1. **Database Queries**: Prisma queries are indexed on `user_id` and `interview_id`.
2. **WebSocket Latency**: State is cached in Redis instead of Postgres to ensure fast event handling.
3. **AI Response Time**: LLM calls are the slowest part of the system. We use streaming where possible and decouple STT from LLM evaluation to process them in parallel.
4. **Frontend Rendering**: React components are memoized. Recharts only renders when the interview completes to save CPU cycles during the active session.
