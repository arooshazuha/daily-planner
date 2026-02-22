/**
 * Express app configuration.
 * Sets up middleware: helmet, cors, rate-limiting, body parsing, logging.
 * Mounts versioned API routes.
 */
import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pinoHttp = require("pino-http");

import authRoutes from "./routes/auth";
import plannerRoutes from "./routes/planner";
import taskRoutes from "./routes/tasks";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

// ─── Security ────────────────────────────────────────────────────────────────
app.use(helmet());

// ─── CORS ────────────────────────────────────────────────────────────────────
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
    })
);

// ─── Rate Limiting ───────────────────────────────────────────────────────────
// Strict limit on auth routes
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20,
    message: { error: "Too many auth attempts, please try again later." },
    standardHeaders: true,
    legacyHeaders: false,
});

// General limit for API routes
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 500,
    standardHeaders: true,
    legacyHeaders: false,
});

// ─── Body Parser + Logging ───────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(pinoHttp({ level: process.env.NODE_ENV === "production" ? "info" : "debug" }));

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/v1/auth", authLimiter, authRoutes);
app.use("/api/v1/planner", apiLimiter, plannerRoutes);
app.use("/api/v1/tasks", apiLimiter, taskRoutes);

// Health check
app.get("/health", (_req, res) => {
    res.json({ status: "ok", service: "daily-planner-api" });
});

// ─── Global Error Handler ────────────────────────────────────────────────────
app.use(errorHandler);

export default app;
