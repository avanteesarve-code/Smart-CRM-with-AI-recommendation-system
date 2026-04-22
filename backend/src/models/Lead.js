import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    budget: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    interest: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    engagement: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    risk_level: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true
    },
    status: {
      type: String,
      enum: ["new", "contacted", "converted"],
      default: "new"
    }
  },
  {
    timestamps: true
  }
);

export const Lead = mongoose.model("Lead", leadSchema);
