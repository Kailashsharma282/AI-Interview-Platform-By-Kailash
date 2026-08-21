# WebRTC & Audio Processing

The AI Interview Platform relies heavily on capturing high-quality user audio with minimal latency.

## 1. Browser Permissions & Device Checking
Before entering the interview room, the application explicitly requests microphone access via the `navigator.mediaDevices.getUserMedia()` API.
This is implemented in `CreateInterview.tsx` to prevent users from joining an interview with broken hardware.

```mermaid
sequenceDiagram
    actor User
    participant Browser as Client Browser
    participant API as API Gateway
    
    User->>Browser: Clicks "Check Device"
    Browser->>Browser: navigator.mediaDevices.getUserMedia({ audio: true })
    
    alt Permission Granted
        Browser-->>User: Visual Volume Indicator (Green)
        User->>API: POST /interview/start
    else Permission Denied
        Browser-->>User: "Microphone access is required."
    end
```

## 2. Audio Capture Strategy
Once in the interview room, the platform uses the `MediaRecorder` API.

- **MimeType**: `audio/webm;codecs=opus` (Chrome/Firefox) or fallback to `audio/mp4` (Safari).
- **Chunking**: The recorder captures audio in discrete blobs.
- **Submission**: When the user stops speaking, the combined blob is sent over the WebSocket payload.

## 3. Fallback Mechanisms
If the WebRTC pipeline fails, or the user is in an overly noisy environment, the UI gracefully downgrades to a **Text-Only Interview Mode**. The WebSocket events support `submit_text` as an alternative to `submit_audio`.
