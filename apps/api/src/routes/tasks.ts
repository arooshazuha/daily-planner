/**
 * Task routes:
 * PATCH  /api/v1/tasks/:taskId — update task (text, completed, orderIndex)
 * DELETE /api/v1/tasks/:taskId — delete task
 */
import { Router, Request, Response, NextFunction } from "express";
import { authenticate } from "../middleware/auth";
import { updateTaskSchema } from "../validators/planner.validator";
import * as taskService from "../services/taskService";

const router = Router();

router.use(authenticate);

// PATCH /api/v1/tasks/:taskId
router.patch("/:taskId", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const body = updateTaskSchema.safeParse(req.body);
        if (!body.success) {
            res.status(400).json({ error: body.error.errors[0].message });
            return;
        }

        const task = await taskService.updateTask(req.user!.userId, req.params.taskId, body.data);
        res.json({ task });
    } catch (err) {
        next(err);
    }
});

// DELETE /api/v1/tasks/:taskId
router.delete("/:taskId", async (req: Request, res: Response, next: NextFunction) => {
    try {
        await taskService.deleteTask(req.user!.userId, req.params.taskId);
        res.status(204).send();
    } catch (err) {
        next(err);
    }
});

export default router;
