import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_main():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "AI Service Running"}

def test_evaluate_answer():
    payload = {
        "candidate_role": "Backend Engineer",
        "difficulty": "hard",
        "topic": "Redis",
        "question": "How do you handle cache invalidation?",
        "answer_text": "I use cache-aside with TTLs."
    }
    # Since we have MOCK_AI=true in the test environment (or we should mock it),
    # the LLM service should return a mocked evaluation.
    # For this test, we expect a 200 OK and valid JSON structure based on EvaluationResponse.
    response = client.post("/api/evaluate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "score" in data
    assert "feedback" in data
    assert "follow_up_question" in data
    assert type(data["score"]) == int

def test_transcribe_audio():
    # Test file upload
    files = {'file': ('test.wav', b'fake audio data', 'audio/wav')}
    response = client.post("/api/transcribe", files=files)
    assert response.status_code == 200
    data = response.json()
    assert "text" in data
    # It should return mock response text if MOCK_AI is enabled
    assert data["text"] == "This is a mock transcription because MOCK_AI is enabled."
