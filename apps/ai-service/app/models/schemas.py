from pydantic import BaseModel
from typing import List, Optional

class CandidateContext(BaseModel):
    role: str
    difficulty: str
    topics: List[str]
    resume_text: Optional[str] = None

class GenerateQuestionRequest(BaseModel):
    context: CandidateContext
    previous_qa: List[dict] = []  # [{"q": "...", "a": "..."}]

class EvaluateAnswerRequest(BaseModel):
    context: CandidateContext
    question: str
    answer: str

class EvaluationResponse(BaseModel):
    score: int
    feedback: str
    follow_up_question: Optional[str] = None
