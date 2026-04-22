from pydantic import BaseModel, Field


class LeadScoreRequest(BaseModel):
    budget: float = Field(..., ge=0, le=100)
    interest: float = Field(..., ge=0, le=100)
    engagement: float = Field(..., ge=0, le=100)
    risk_level: str = Field(..., pattern="^(low|medium|high)$")


class StockScoreRequest(BaseModel):
    trend: float = Field(..., ge=0, le=100)
    volume: float = Field(..., ge=0, le=100)
    risk: float = Field(..., ge=0, le=100)
    symbol: str | None = None
    company: str | None = None
    sector: str | None = None


class RecommendationRequest(BaseModel):
    lead: LeadScoreRequest
    stock: StockScoreRequest
