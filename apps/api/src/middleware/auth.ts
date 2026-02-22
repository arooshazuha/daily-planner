/**
 * JWT authentication middleware.
 * Verifies the Bearer token in Authorization header.
 * Attaches { userId, email } to req.user on success.
 */
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Extend Express Request to include user info
declare global {
    namespace Express {
        interface Request {
            user?: { userId: string; email: string };
        }
    }
}

export function authenticate(req: Request, res: Response, next: NextFunction): void {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        res.status(401).json({ error: "Authentication required." });
        return;
    }

    const token = header.slice(7);

    try {
        const secret = process.env.JWT_SECRET!;
        const payload = jwt.verify(token, secret) as { userId: string; email: string };
        req.user = payload;
        next();
    } catch {
        res.status(401).json({ error: "Invalid or expired token." });
    }
}
