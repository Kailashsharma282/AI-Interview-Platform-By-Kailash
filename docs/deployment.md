# Deployment Strategy

## Containerization
Every service is containerized using Docker. The `docker-compose.yml` orchestrates the local development and production environment.

## Production Target
- **Orchestration**: Kubernetes or AWS ECS is recommended.
- **Database**: Managed PostgreSQL (e.g., AWS RDS).
- **Cache**: Managed Redis (e.g., AWS ElastiCache).
- **Frontend**: Deploy the Vite static bundle to Vercel or AWS S3 + CloudFront.

## CI/CD
GitHub Actions automatically runs tests, linting, and Docker builds on every push to `main`.
