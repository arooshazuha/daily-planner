/**
 * Auth routes:
 * POST /api/v1/auth/signup
 * POST /api/v1/auth/login
 * POST /api/v1/auth/logout  (client-side token removal, route is symbolic)
 * GET  /api/v1/auth/me
 */
import { Router, Request, Response, NextFunction } from "express";
import { signupSchema, loginSchema } from "../validators/auth.validator";
import * as authService from "../services/authService";
import { authenticate } from "../middleware/auth";

const router = Router();

// POST /api/v1/auth/signup
router.post("/signup", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = signupSchema.safeParse(req.body);
        if (!result.success) {
            res.status(400).json({ error: result.error.errors[0].message });
            return;
        }

        const { user, token } = await authService.signup(result.data);
        res.status(201).json({ user, token });
    } catch (err) {
        next(err);
    }
});

// POST /api/v1/auth/login
router.post("/login", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = loginSchema.safeParse(req.body);
        if (!result.success) {
            res.status(400).json({ error: result.error.errors[0].message });
            return;
        }

        const { user, token } = await authService.login(result.data);
        res.json({ user, token });
    } catch (err) {
        next(err);
    }
});

// POST /api/v1/auth/logout — token cleared client-side; server just acknowledges
router.post("/logout", (_req: Request, res: Response) => {
    res.json({ message: "Logged out successfully." });
});

// GET /api/v1/auth/me — returns current user from token
router.get("/me", authenticate, async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await authService.getMe(req.user!.userId);
        res.json({ user });
    } catch (err) {
        next(err);
    }
});

export default router;
