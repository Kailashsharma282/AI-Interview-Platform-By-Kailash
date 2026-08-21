# Troubleshooting Guide

## Common Issues

### 1. PostgreSQL connection failure
**Symptoms**: API Gateway throws 500 errors on login.
**Fix**: Ensure `postgres` container is healthy. Run `docker compose restart postgres`.

### 2. Redis unavailable
**Symptoms**: WebSocket connections drop immediately.
**Fix**: Verify Redis is running and the `REDIS_URL` in `.env` is correct.

### 3. Microphone unavailable
**Symptoms**: Browser denies audio access.
**Fix**: Ensure the site is served over HTTPS (or localhost) and the user granted permissions in the browser settings.

### 4. Docker startup failure
**Symptoms**: Containers exit with code 1.
**Fix**: Check logs with `docker compose logs <service_name>`. Ensure ports 3000, 3001, 3002, 8000, 5432, and 6379 are not in use by other processes.
