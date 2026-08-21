# WebSocket Events Specification

This document defines the real-time event schemas used by the platform to facilitate low-latency interview interactions.

## 1. Connection Lifecycle

Clients must authenticate on connection using a JWT token.

```javascript
const socket = io('ws://api.domain.com', {
  auth: { token: 'eyJhbGciOiJIUzI1NiIsInR5c...' }
});
```

## 2. Client-to-Server Events (Emitted by Client)

### `join_interview`
Initiates the active session.
```json
{
  "interviewId": "uuid-v4-string"
}
```

### `submit_audio`
Transmits the recorded answer. Emitted when the user stops speaking or clicks "Submit".
```json
{
  "interviewId": "uuid-v4-string",
  "questionId": "uuid-v4-string",
  "audioData": "<Buffer/Blob of webm/mp3 data>"
}
```

## 3. Server-to-Client Events (Emitted by Server)

### `INTERVIEW_STARTED`
Signals the client that the server is ready to receive audio.
```json
{
  "status": "success",
  "message": "Interview initialized",
  "currentQuestion": {
    "id": "uuid-v4",
    "content": "Tell me about your experience with Redis."
  }
}
```

### `TRANSCRIPT_FINAL`
Returns the STT parsed text of the candidate's audio. Used to show the user what the AI "heard".
```json
{
  "questionId": "uuid-v4",
  "transcript": "I have used Redis for session caching..."
}
```

### `ANSWER_EVALUATED`
Returns the AI's score and feedback for the immediate answer.
```json
{
  "questionId": "uuid-v4",
  "evaluation": {
    "score": 85,
    "feedback": "Good response. Try to mention cache invalidation strategies."
  }
}
```

### `FOLLOWUP_GENERATED`
Provides the next question to ask the candidate.
```json
{
  "nextQuestion": {
    "id": "uuid-v4",
    "content": "Speaking of invalidation, what strategies would you use?"
  },
  "questionsRemaining": 4
}
```

### `INTERVIEW_COMPLETED`
Fired when the max duration is reached or the AI concludes the interview.
```json
{
  "interviewId": "uuid-v4",
  "redirectUrl": "/results/uuid-v4"
}
```

### `ERROR`
Global error handler.
```json
{
  "code": "AUDIO_PROCESSING_FAILED",
  "message": "Failed to transcribe audio. Please try again."
}
```