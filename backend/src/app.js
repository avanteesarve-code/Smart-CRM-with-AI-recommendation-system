import cors from "cors";
import express from "express";
import morgan from "morgan";
import { env } from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

export const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"]
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req, res) => {
  return res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api", leadRoutes);
app.use("/api", recommendationRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
