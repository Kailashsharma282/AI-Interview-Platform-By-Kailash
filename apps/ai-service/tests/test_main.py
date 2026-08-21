import os
import pytest
from fastapi.testclient import TestClient
from main import app

os.environ["MOCK_AI"] = "true"
client = TestClient(app)

def test_read_main():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy", "service": "ai-service"}

def test_evaluate_answer():
    payload = {
        "context": {
            "role": "Backend Engineer",
            "difficulty": "hard",
            "topics": ["Redis"]
        },
        "question": "How do you handle cache invalidation?",
        "answer": "I use cache-aside with TTLs."
    }
    response = client.post("/api/evaluate-answer", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "score" in data
    assert "feedback" in data
    assert "follow_up_question" in data
    assert type(data["score"]) == int

def test_transcribe_audio():
    files = {'audio': ('test.wav', b'fake audio data', 'audio/wav')}
    response = client.post("/api/transcribe", files=files)
    assert response.status_code == 200
    data = response.json()
    assert "transcript" in data
    assert data["transcript"] == "This is a transcribed mock response from the candidate."
