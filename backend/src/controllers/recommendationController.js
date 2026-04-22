import { Lead } from "../models/Lead.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createHttpError } from "../utils/httpError.js";
import { getStockBySymbol, listStocks } from "../services/stockService.js";
import { getFinalRecommendation } from "../services/aiService.js";

export const getStocks = asyncHandler(async (req, res) => {
  const stocks = await listStocks();
  return res.json(stocks);
});

export const getRecommendation = asyncHandler(async (req, res) => {
  const { leadId, symbol } = req.body;

  if (!leadId || !symbol) {
    throw createHttpError(400, "leadId and symbol are required.");
  }

  const lead = await Lead.findById(leadId);
  if (!lead) {
    throw createHttpError(404, "Lead not found.");
  }

  const stock = await getStockBySymbol(symbol);
  if (!stock) {
    throw createHttpError(404, "Stock symbol not found.");
  }

  const recommendation = await getFinalRecommendation({
    lead: {
      budget: lead.budget,
      interest: lead.interest,
      engagement: lead.engagement,
      risk_level: lead.risk_level
    },
    stock
  });

  return res.json({
    lead,
    stock,
    recommendation
  });
});
