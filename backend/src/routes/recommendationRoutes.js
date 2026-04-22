import { Router } from "express";
import {
  getRecommendation,
  getStocks
} from "../controllers/recommendationController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = Router();

router.use(authenticateToken);
router.get("/stocks", getStocks);
router.post("/get-recommendation", getRecommendation);

export default router;
