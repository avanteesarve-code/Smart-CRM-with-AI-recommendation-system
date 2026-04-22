import { Lead } from "../models/Lead.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createHttpError } from "../utils/httpError.js";

function validateLeadPayload(body) {
  const requiredFields = [
    "name",
    "email",
    "budget",
    "interest",
    "engagement",
    "risk_level"
  ];

  const missingFields = requiredFields.filter((field) => body[field] === undefined || body[field] === "");
  if (missingFields.length > 0) {
    throw createHttpError(400, `Missing required fields: ${missingFields.join(", ")}`);
  }
}

export const addLead = asyncHandler(async (req, res) => {
  validateLeadPayload(req.body);

  const lead = await Lead.create(req.body);
  return res.status(201).json({
    message: "Lead created successfully.",
    lead
  });
});

export const getLeads = asyncHandler(async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  return res.json(leads);
});

export const updateLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!lead) {
    throw createHttpError(404, "Lead not found.");
  }

  return res.json({
    message: "Lead updated successfully.",
    lead
  });
});

export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);

  if (!lead) {
    throw createHttpError(404, "Lead not found.");
  }

  return res.json({
    message: "Lead deleted successfully."
  });
});
