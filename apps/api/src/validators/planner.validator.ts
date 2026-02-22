/**
 * Zod validation schemas for planner and task endpoints.
 */
import { z } from "zod";

// Validate YYYY-MM-DD date strings
export const dateParamSchema = z.object({
    date: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format.")
        .refine((d) => !isNaN(Date.parse(d)), "Invalid date value."),
});

export const updatePlannerSchema = z.object({
    goal: z.string().max(5000).optional(),
    reminder: z.string().max(5000).optional(),
    note: z.string().max(10000).optional(),
});

export const createTaskSchema = z.object({
    text: z
        .string()
        .min(1, "Task text cannot be empty.")
        .max(500, "Task text is too long.")
        .transform((t) => t.trim()),
    orderIndex: z.number().int().min(0).optional(),
});

export const updateTaskSchema = z.object({
    text: z
        .string()
        .min(1, "Task text cannot be empty.")
        .max(500)
        .transform((t) => t.trim())
        .optional(),
    completed: z.boolean().optional(),
    orderIndex: z.number().int().min(0).optional(),
});

export type UpdatePlannerInput = z.infer<typeof updatePlannerSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
