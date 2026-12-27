# API Documentation

Base URL: /api

## Health

GET /health

Returns backend health information.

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
