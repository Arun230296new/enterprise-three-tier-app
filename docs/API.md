# API Documentation

Base URL: /api

## Health checks

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /health | General backend health |
| GET | /health/live | Kubernetes liveness probe |
| GET | /health/ready | Kubernetes readiness probe; checks database connectivity |

The readiness endpoint returns HTTP 200 when the database is available and HTTP 503 when it is unavailable.

## API information

GET /api

Returns application API information.

## List tasks

GET /api/tasks

Returns all tasks ordered by creation date.

## Create task

POST /api/tasks

Request body:

{
  "title": "Prepare project documentation",
  "description": "Document the application",
  "status": "pending",
  "priority": "high"
}

Status defaults to pending and priority defaults to medium when omitted.

## Get task

GET /api/tasks/:id

Returns a task by its ID.

## Update task

PUT /api/tasks/:id

Request body:

{
  "title": "Prepare project documentation",
  "description": "Updated description",
  "status": "in_progress",
  "priority": "medium"
}

Title is required. Omitted description, status and priority retain their existing values.

## Delete task

DELETE /api/tasks/:id

Deletes a task by its ID.

## Valid task statuses

- pending
- in_progress
- completed

## Valid priorities

- low
- medium
- high

## Response format

Successful responses use:

{
  "success": true,
  "data": {}
}

Error responses use:

{
  "success": false,
  "message": "Error description"
}