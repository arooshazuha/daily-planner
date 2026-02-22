/**
 * Task service: CRUD operations for planner tasks.
 * Validates ownership before any mutation.
 */
import { PrismaClient } from "@prisma/client";
import { createError } from "../middleware/errorHandler";
import type { CreateTaskInput, UpdateTaskInput } from "../validators/planner.validator";
import { getOrCreateEntry } from "./plannerService";

const prisma = new PrismaClient();

export async function createTask(
    userId: string,
    date: string,
    input: CreateTaskInput
) {
    // Get or create the entry for this date
    const entry = await getOrCreateEntry(userId, date);

    // Determine the next order index
    const maxOrder = await prisma.task.aggregate({
        where: { entryId: entry.id },
        _max: { orderIndex: true },
    });
    const orderIndex = input.orderIndex ?? (maxOrder._max.orderIndex ?? -1) + 1;

    const task = await prisma.task.create({
        data: {
            entryId: entry.id,
            userId,
            text: input.text,
            orderIndex,
        },
    });

    return task;
}

export async function updateTask(
    userId: string,
    taskId: string,
    input: UpdateTaskInput
) {
    // Verify ownership
    const task = await prisma.task.findUnique({ where: { id: taskId } });
    if (!task) throw createError("Task not found.", 404);
    if (task.userId !== userId) throw createError("Forbidden.", 403);

    return prisma.task.update({
        where: { id: taskId },
        data: {
            ...(input.text !== undefined && { text: input.text }),
            ...(input.completed !== undefined && { completed: input.completed }),
            ...(input.orderIndex !== undefined && { orderIndex: input.orderIndex }),
        },
    });
}

export async function deleteTask(userId: string, taskId: string) {
    const task = await prisma.task.findUnique({ where: { id: taskId } });
    if (!task) throw createError("Task not found.", 404);
    if (task.userId !== userId) throw createError("Forbidden.", 403);

    await prisma.task.delete({ where: { id: taskId } });
}
