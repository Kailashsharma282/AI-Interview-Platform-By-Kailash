# Load Testing Strategy

Load testing is performed using **k6** to ensure the platform can handle concurrent users.

## Scenarios
1. **Ramp up**: 0 to 100 concurrent WebSocket connections over 1 minute.
2. **Sustain**: Maintain 100 connections sending audio chunks every 5 seconds.
3. **Ramp down**: 100 to 0 connections over 30 seconds.

## Metrics Captured
- **RPS**: Requests per second.
- **P95 Latency**: Target < 500ms for WebSocket event roundtrips.
- **Error Rate**: Target < 1%.
