# REST API Specification

This document details the HTTP endpoints provided by the API Gateway. These endpoints are strictly for setup, configuration, and data retrieval. (For real-time interactions, see `websocket-events.md`).

## 1. Auth Service Routes

### `POST /auth/register`
Creates a new candidate account.
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "SecurePassword123!",
    "name": "Jane Doe",
    "target_role": "Backend Engineer",
    "experience_level": "Senior"
  }
  ```
- **Response** `201 Created`: Returns `access_token` and `refresh_token`.

### `POST /auth/login`
Authenticates a user.
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "SecurePassword123!"
  }
  ```
- **Response** `200 OK`: Returns JWT tokens.

## 2. Interview Service Routes

All routes require a valid `Bearer` token in the `Authorization` header.

### `POST /interviews`
Configures and initializes a new interview session.
- **Request Body**:
  ```json
  {
    "role": "Frontend Engineer",
    "difficulty": "Hard",
    "topics": ["React", "Performance", "CSS"],
    "duration": 30
  }
  ```
- **Response** `201 Created`:
  ```json
  {
    "id": "uuid-v4",
    "status": "CREATED",
    "ws_url": "ws://api.domain.com"
  }
  ```

### `GET /interviews`
Retrieves a paginated list of past interviews for the dashboard.
- **Response** `200 OK`: Array of interview metadata and aggregate scores.

### `GET /interviews/:id`
Retrieves the complete transcript, evaluation data, and metadata for a specific interview.
- **Response** `200 OK`: Used heavily by the `Results.tsx` page to render performance charts.

## 3. Error Handling Schema
All API failures follow a standardized format to ensure the frontend can parse them predictably:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Password must contain a special character."
  },
  "requestId": "req-uuid"
}
```