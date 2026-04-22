import { Router } from "express";
import {
  addLead,
  deleteLead,
  getLeads,
  updateLead
} from "../controllers/leadController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = Router();

router.use(authenticateToken);
router.post("/add-lead", addLead);
router.get("/get-leads", getLeads);
router.put("/leads/:id", updateLead);
router.delete("/leads/:id", deleteLead);

export default router;
