/**
 * Planner routes:
 * GET /api/v1/planner/:date   — fetch (or create) entry + tasks
 * PUT /api/v1/planner/:date   — update goal/reminder/note
 * POST /api/v1/planner/:date/tasks — add a new task
 */
import { Router, Request, Response, NextFunction } from "express";
import { authenticate } from "../middleware/auth";
import { dateParamSchema, updatePlannerSchema, createTaskSchema } from "../validators/planner.validator";
import * as plannerService from "../services/plannerService";
import * as taskService from "../services/taskService";

const router = Router();

// All planner routes require authentication
router.use(authenticate);

// GET /api/v1/planner/:date
router.get("/:date", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const params = dateParamSchema.safeParse(req.params);
        if (!params.success) {
            res.status(400).json({ error: params.error.errors[0].message });
            return;
        }

        const entry = await plannerService.getOrCreateEntry(req.user!.userId, params.data.date);
        res.json({ entry });
    } catch (err) {
        next(err);
    }
});

// PUT /api/v1/planner/:date
router.put("/:date", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const params = dateParamSchema.safeParse(req.params);
        if (!params.success) {
            res.status(400).json({ error: params.error.errors[0].message });
            return;
        }

        const body = updatePlannerSchema.safeParse(req.body);
        if (!body.success) {
            res.status(400).json({ error: body.error.errors[0].message });
            return;
        }

        const entry = await plannerService.updateEntry(req.user!.userId, params.data.date, body.data);
        res.json({ entry });
    } catch (err) {
        next(err);
    }
});

// POST /api/v1/planner/:date/tasks
router.post("/:date/tasks", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const params = dateParamSchema.safeParse(req.params);
        if (!params.success) {
            res.status(400).json({ error: params.error.errors[0].message });
            return;
        }

        const body = createTaskSchema.safeParse(req.body);
        if (!body.success) {
            res.status(400).json({ error: body.error.errors[0].message });
            return;
        }

        const task = await taskService.createTask(req.user!.userId, params.data.date, body.data);
        res.status(201).json({ task });
    } catch (err) {
        next(err);
    }
});

export default router;
