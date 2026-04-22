import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/smartcrm",
  jwtSecret: process.env.JWT_SECRET || "change-me-in-production",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  aiServiceUrl: process.env.AI_SERVICE_URL || "http://127.0.0.1:8001",
  clientUrl: process.env.CLIENT_URL || "http://127.0.0.1:5173"
};
