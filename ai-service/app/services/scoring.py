from dataclasses import dataclass


@dataclass
class RecommendationResult:
    lead_score: float
    stock_score: float
    total_score: float
    confidence: float
    decision: str
    explanation: str


def calculate_lead_score(budget: float, interest: float, engagement: float) -> float:
    return round((budget * 0.4) + (interest * 0.3) + (engagement * 0.3), 2)


def calculate_stock_score(trend: float, volume: float, risk: float) -> float:
    return round((trend * 0.4) + (volume * 0.3) - (risk * 0.3), 2)


def determine_decision(total_score: float) -> str:
    if total_score >= 120:
        return "Buy"
    if total_score >= 90:
        return "Hold"
    return "Sell"


def calculate_confidence(lead_score: float, stock_score: float) -> float:
    normalized_total = max(0.0, min((lead_score + stock_score) / 160, 1.0))
    return round(normalized_total * 100, 2)


def build_explanation(lead_score: float, stock_score: float, decision: str, risk_level: str) -> str:
    lead_summary = "strong customer readiness" if lead_score >= 75 else "moderate customer readiness" if lead_score >= 55 else "weak customer readiness"
    stock_summary = "healthy stock momentum" if stock_score >= 45 else "balanced stock signal" if stock_score >= 20 else "elevated downside risk"
    risk_summary = {
        "low": "This lead prefers stable opportunities.",
        "medium": "This lead can consider moderate volatility.",
        "high": "This lead is open to aggressive growth plays."
    }[risk_level]
    return (
        f"The recommendation is {decision} because the lead shows {lead_summary} "
        f"and the stock indicates {stock_summary}. {risk_summary}"
    )


def generate_recommendation(
    budget: float,
    interest: float,
    engagement: float,
    trend: float,
    volume: float,
    risk: float,
    risk_level: str
) -> RecommendationResult:
    lead_score = calculate_lead_score(budget, interest, engagement)
    stock_score = calculate_stock_score(trend, volume, risk)
    total_score = round(lead_score + stock_score, 2)
    decision = determine_decision(total_score)
    confidence = calculate_confidence(lead_score, stock_score)
    explanation = build_explanation(lead_score, stock_score, decision, risk_level)

    return RecommendationResult(
        lead_score=lead_score,
        stock_score=stock_score,
        total_score=total_score,
        confidence=confidence,
        decision=decision,
        explanation=explanation
    )
