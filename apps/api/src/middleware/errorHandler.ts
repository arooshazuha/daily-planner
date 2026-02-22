/**
 * Global error handler middleware.
 * Catches all errors passed via next(err) and returns a clean JSON response.
 */
import { Request, Response, NextFunction } from "express";

export interface AppError extends Error {
    statusCode?: number;
}

export function errorHandler(
    err: AppError,
    _req: Request,
    res: Response,
    _next: NextFunction
): void {
    const statusCode = err.statusCode || 500;
    const message =
        process.env.NODE_ENV === "production" && statusCode === 500
            ? "Internal server error."
            : err.message || "Something went wrong.";

    console.error("[Error]", err);

    res.status(statusCode).json({ error: message });
}

// Helper to create typed errors with status codes
export function createError(message: string, statusCode: number): AppError {
    const err = new Error(message) as AppError;
    err.statusCode = statusCode;
    return err;
}
