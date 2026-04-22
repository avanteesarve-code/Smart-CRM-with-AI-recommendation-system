from fastapi import FastAPI

from app.config import settings
from app.schemas import LeadScoreRequest, RecommendationRequest, StockScoreRequest
from app.services.scoring import (
    calculate_lead_score,
    calculate_stock_score,
    generate_recommendation,
)

app = FastAPI(title=settings.service_name, version=settings.version)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": settings.service_name}


@app.post("/lead-score")
def lead_score(payload: LeadScoreRequest):
    score = calculate_lead_score(
        budget=payload.budget,
        interest=payload.interest,
        engagement=payload.engagement,
    )
    return {"lead_score": score}


@app.post("/stock-score")
def stock_score(payload: StockScoreRequest):
    score = calculate_stock_score(
        trend=payload.trend,
        volume=payload.volume,
        risk=payload.risk,
    )
    return {"stock_score": score}


@app.post("/final-recommendation")
def final_recommendation(payload: RecommendationRequest):
    recommendation = generate_recommendation(
        budget=payload.lead.budget,
        interest=payload.lead.interest,
        engagement=payload.lead.engagement,
        trend=payload.stock.trend,
        volume=payload.stock.volume,
        risk=payload.stock.risk,
        risk_level=payload.lead.risk_level,
    )
    return {
        "lead_score": recommendation.lead_score,
        "stock_score": recommendation.stock_score,
        "total_score": recommendation.total_score,
        "confidence": recommendation.confidence,
        "decision": recommendation.decision,
        "explanation": recommendation.explanation,
    }
