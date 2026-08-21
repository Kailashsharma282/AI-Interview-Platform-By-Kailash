# Testing Strategy

The platform enforces testing across all layers:

1. **Unit Testing**: Jest for NestJS (Auth/Interview services) and Pytest for Python (AI Service). Prisma and AI dependencies are heavily mocked.
2. **E2E Testing**: Playwright tests the full user journey from registration to interview completion.
3. **Load Testing**: k6 is used to simulate 100+ concurrent WebSocket connections to the Interview Service to monitor Redis and Socket.io performance.