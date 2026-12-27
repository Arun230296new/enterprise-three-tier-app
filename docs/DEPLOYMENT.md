# Deployment Notes

## Frontend container

The React application is built into static assets and served by Nginx.

Nginx listens on port 8080 and runs as a non-root user.

## Backend connection

Nginx forwards API requests to:

backend-service:5000

The Kubernetes Service must expose the backend on port 5000.

## Health checks

The backend exposes:

- GET /health/live - liveness check; confirms the backend process responds.
- GET /health/ready - readiness check; confirms the backend can reach MySQL.

Kubernetes should use /health/live for liveness and /health/ready for readiness.

The readiness endpoint returns HTTP 503 when the database is unavailable. The backend process can remain alive while the database is recovering.

## Production configuration

The production frontend uses:

VITE_API_BASE_URL=/api

The API is accessed through the same application origin.

## Container security

- Run Nginx as a non-root user.
- Do not copy environment secrets into the image.
- Use immutable image tags in deployment environments.
- Scan images before publishing them to ECR.

## Database configuration

Provide DB_HOST, DB_PORT, DB_NAME, DB_USER and DB_PASSWORD through the deployment environment or Secrets Manager.

Never commit database credentials.