import os
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import logging

from app.models.schemas import GenerateQuestionRequest, EvaluateAnswerRequest, EvaluationResponse
from app.services.llm_service import LLMService

load_dotenv()
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger("ai-service")

app = FastAPI(title="AI Interview Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

llm_service = LLMService()

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "ai-service"}

@app.post("/api/transcribe")
async def transcribe_audio(audio: UploadFile = File(...)):
    try:
        api_key = os.getenv("OPENAI_API_KEY") or os.getenv("LLM_API_KEY") or os.getenv("STT_API_KEY")
        if os.getenv("MOCK_AI") == "true" or not api_key:
            logger.info("Using mock transcription")
            return {"transcript": "This is a transcribed mock response from the candidate."}
            
        logger.info("Transcribing audio via OpenAI Whisper")
        # Ensure we have a file buffer to pass to openai
        audio_bytes = await audio.read()
        
        # We need a file-like object with a name attribute for OpenAI API
        import io
        audio_file = io.BytesIO(audio_bytes)
        audio_file.name = audio.filename or "audio.webm"
        
        transcript = await llm_service.client.audio.transcriptions.create(
            model="whisper-1", 
            file=audio_file
        )
        return {"transcript": transcript.text}
    except Exception as e:
        logger.error(f"Transcription failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-question")
async def generate_question(request: GenerateQuestionRequest):
    try:
        logger.info(f"Generating question for role: {request.context.role}")
        question = await llm_service.generate_next_question(request.context, request.previous_qa)
        return {"question": question}
    except Exception as e:
        logger.error(f"Question generation failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/evaluate-answer", response_model=EvaluationResponse)
async def evaluate_answer(request: EvaluateAnswerRequest):
    try:
        logger.info("Evaluating candidate answer")
        evaluation = await llm_service.evaluate_answer(
            request.context, 
            request.question, 
            request.answer
        )
        return evaluation
    except Exception as e:
        logger.error(f"Evaluation failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
