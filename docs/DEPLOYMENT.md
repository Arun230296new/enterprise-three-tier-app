# Deployment Notes

## Frontend container

The React application is built into static assets and served by Nginx.

Nginx listens on port 8080 and runs as a non-root user.

## Backend connection

Nginx forwards API requests to:

backend-service:5000

The Kubernetes Service must expose the backend on port 5000.

## Health endpoint

The frontend Nginx configuration forwards /health to the backend health endpoint.

## Production configuration

The production frontend uses:

VITE_API_BASE_URL=/api

The API is accessed through the same application origin.

## Container security

- Run Nginx as a non-root user.
- Do not copy environment secrets into the image.
- Use immutable image tags in deployment environments.
- Scan images before publishing them to ECR.
