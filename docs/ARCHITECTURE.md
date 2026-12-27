# Application Architecture

## Overview

The application follows a three-tier architecture.

## Presentation tier

React provides the user interface.

Nginx serves the production frontend and forwards API requests to the backend service.

## Application tier

Node.js and Express expose REST APIs.

The backend handles task operations, request validation and database access.

## Data tier

Amazon RDS MySQL stores application task data.

The database is designed to remain private and accessible only through the backend.

## Request flow

1. User accesses the frontend.
2. React sends an API request.
3. Nginx forwards the API request to the backend.
4. Express validates and processes the request.
5. Backend services execute database queries.
6. MySQL returns the result.
7. Backend returns JSON to React.

## Environment separation

The application supports DEV, QA and PROD configurations.

Environment-specific configuration and secrets must be managed separately.

## Security principles

- Never commit database credentials.
- Use environment variables for application configuration.
- Keep RDS private.
- Use HTTPS for external application traffic.
- Apply least-privilege access.
