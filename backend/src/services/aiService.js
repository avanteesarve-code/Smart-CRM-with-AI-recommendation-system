import axios from "axios";
import { env } from "../config/env.js";
import { createHttpError } from "../utils/httpError.js";

const aiClient = axios.create({
  baseURL: env.aiServiceUrl,
  timeout: 5000
});

export async function getFinalRecommendation(payload) {
  try {
    const response = await aiClient.post("/final-recommendation", payload);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.detail ||
      error.message ||
      "Unable to reach recommendation engine.";

    throw createHttpError(502, "AI recommendation service error.", message);
  }
}
