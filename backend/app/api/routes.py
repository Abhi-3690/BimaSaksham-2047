from fastapi import APIRouter

from app.core.config import settings

router = APIRouter(prefix="/api")


@router.get("/health")
def health():
    return {
        "status": "ok",
        "application": settings.app_name,
        "environment": settings.environment,
    }


@router.get("/ai/status")
def ai_status():
    return {
        "provider": "OpenAI",
        "api_key_configured": bool(settings.openai_api_key),
        "model_configured": bool(settings.openai_model),
        "ready_for_integration": bool(settings.openai_api_key and settings.openai_model),
        "note": "No model request is made by this status endpoint.",
    }
