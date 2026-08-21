# Architecture Decision Records (ADR)

## ADR-001: Why PostgreSQL?
**Decision**: Use PostgreSQL as the primary relational database.
**Rationale**: We require strong ACID compliance for user accounts, interview metadata, and scores. Prisma ORM works excellently with Postgres.

## ADR-002: Why Redis?
**Decision**: Use Redis for session state and rate limiting.
**Rationale**: WebSocket connections need microsecond access to interview state. Hitting PostgreSQL for every event would cause bottlenecks.

## ADR-003: Why FastAPI for AI?
**Decision**: Isolate AI logic in a Python FastAPI service.
**Rationale**: Python has the most mature ecosystem for AI (LangChain, Whisper, OpenAI). Decoupling it from the Node.js backend ensures the event-driven WebSocket gateway isn't blocked by synchronous AI processing.
