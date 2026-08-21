# Security Implementation

The platform implements security at multiple layers:

## Authentication
- **JWT**: Short-lived access tokens used for all API and WebSocket requests.
- **Refresh Tokens**: Stored securely as bcrypt hashes in PostgreSQL.
- **Passwords**: Hashed with bcrypt (cost factor 10).

## API Protection
- **CORS**: Configured strictly in both NestJS and FastAPI.
- **Helmet**: Used in NestJS apps for secure HTTP headers.
- **Rate Limiting**: Redis-backed rate limiting on all public endpoints.

## LLM Safeguards
- **Prompt Injection**: System prompts strictly isolate \SYSTEM INSTRUCTIONS\ from \CANDIDATE DATA\.