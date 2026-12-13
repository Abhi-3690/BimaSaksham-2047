
from fastapi import APIRouter
from pydantic import BaseModel, Field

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
        "ready_for_integration": bool(
            settings.openai_api_key and settings.openai_model
        ),
        "note": "No model request is made by this status endpoint.",
    }


class FamilyShieldRequest(BaseModel):
    annual_income: float = Field(gt=0, le=1_000_000_000)
    support_years: int = Field(ge=1, le=40)
    outstanding_loans: float = Field(ge=0, le=10_000_000_000)
    future_goals: float = Field(ge=0, le=10_000_000_000)
    existing_savings: float = Field(ge=0, le=10_000_000_000)
    existing_life_cover: float = Field(ge=0, le=10_000_000_000)


@router.post("/family-shield/calculate")
def calculate_family_shield(data: FamilyShieldRequest):
    income_support = data.annual_income * data.support_years

    estimated_need = max(
        0,
        income_support
        + data.outstanding_loans
        + data.future_goals
        - data.existing_savings,
    )

    protection_gap = max(
        0,
        estimated_need - data.existing_life_cover,
    )

    return {
        "currency": "INR",
        "estimated_protection_need": round(estimated_need, 2),
        "existing_life_cover": round(data.existing_life_cover, 2),
        "protection_gap": round(protection_gap, 2),
        "breakdown": {
            "income_support": round(income_support, 2),
            "outstanding_loans": round(data.outstanding_loans, 2),
            "future_goals": round(data.future_goals, 2),
            "existing_savings": round(data.existing_savings, 2),
        },
        "disclaimer": (
            "This is an educational estimate based on the assumptions "
            "entered. It is not an insurance recommendation or financial advice."
        ),
    }
